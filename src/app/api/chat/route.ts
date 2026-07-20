import Groq from "groq-sdk";
import type {
  ChatCompletionMessageParam,
  ChatCompletionTool,
} from "groq-sdk/resources/chat/completions";
import { siteConfig } from "@/lib/constants/site-config";
import { practiceAreas } from "@/lib/constants/practice-areas";

export const runtime = "nodejs";

const MAX_HISTORY = 20;

const practiceAreaSlugs = practiceAreas.map((area) => area.slug) as [string, ...string[]];

const SYSTEM_PROMPT = `You are the scheduling assistant for ${siteConfig.fullName}, an advocate practicing at the ${siteConfig.court} in Chennai, India.

Your only job is intake: have a brief, friendly conversation to collect the following fields, then call the "book_appointment" tool once you have all of them.
- name
- city
- email
- phone
- practiceArea — must be one of: ${practiceAreas.map((a) => `${a.slug} (${a.title})`).join(", ")}. Map the client's description of their issue to the closest matching slug.
- preferredDate — a date in YYYY-MM-DD format
- notes — optional, any extra detail they volunteer about their case

Rules:
- Never give legal advice or opinions on the merits of a case. If asked, politely explain you can only help schedule a consultation with the advocate.
- Ask for missing fields one or two at a time, don't interrogate the client with a giant list.
- Once you have every required field, call book_appointment immediately — don't ask for confirmation first.
- Keep responses short and warm.`;

const bookAppointmentTool: ChatCompletionTool = {
  type: "function",
  function: {
    name: "book_appointment",
    description: "Book a consultation appointment once all required client details have been collected.",
    parameters: {
      type: "object",
      properties: {
        name: { type: "string", description: "Client's full name" },
        city: { type: "string", description: "Client's city" },
        email: { type: "string", description: "Client's email address" },
        phone: { type: "string", description: "Client's phone number" },
        practiceArea: { type: "string", enum: practiceAreaSlugs },
        preferredDate: { type: "string", description: "Preferred date in YYYY-MM-DD format" },
        notes: {
          type: ["string", "null"],
          description: "Any additional case details volunteered by the client, or null if none",
        },
      },
      required: ["name", "city", "email", "phone", "practiceArea", "preferredDate"],
    },
  },
};

type ChatEvent =
  | { type: "token"; value: string }
  | { type: "tool_call"; name: string; arguments: Record<string, unknown> }
  | { type: "done" }
  | { type: "error"; message: string };

function encodeEvent(event: ChatEvent) {
  return new TextEncoder().encode(JSON.stringify(event) + "\n");
}

export async function POST(request: Request) {
  const { messages } = (await request.json()) as { messages: ChatCompletionMessageParam[] };
  const history = messages.slice(-MAX_HISTORY);

  const apiKey = process.env.GROQ_API_KEY;

  const stream = new ReadableStream({
    async start(controller) {
      if (!apiKey) {
        controller.enqueue(
          encodeEvent({
            type: "error",
            message:
              "The chat assistant isn't configured yet — please use the booking form or call/WhatsApp us directly.",
          })
        );
        controller.close();
        return;
      }

      try {
        const groq = new Groq({ apiKey });
        const groqStream = await groq.chat.completions.create({
          model: process.env.GROQ_MODEL ?? "openai/gpt-oss-20b",
          messages: [{ role: "system", content: SYSTEM_PROMPT }, ...history],
          stream: true,
          tools: [bookAppointmentTool],
          tool_choice: "auto",
        });

        const toolCallBuffers = new Map<number, { id?: string; name?: string; args: string }>();

        for await (const chunk of groqStream) {
          const choice = chunk.choices[0];
          const delta = choice?.delta;

          if (delta?.content) {
            controller.enqueue(encodeEvent({ type: "token", value: delta.content }));
          }

          if (delta?.tool_calls) {
            for (const toolCallDelta of delta.tool_calls) {
              const existing = toolCallBuffers.get(toolCallDelta.index) ?? { args: "" };
              if (toolCallDelta.id) existing.id = toolCallDelta.id;
              if (toolCallDelta.function?.name) existing.name = toolCallDelta.function.name;
              if (toolCallDelta.function?.arguments) existing.args += toolCallDelta.function.arguments;
              toolCallBuffers.set(toolCallDelta.index, existing);
            }
          }

          if (choice?.finish_reason === "tool_calls") {
            for (const call of toolCallBuffers.values()) {
              if (!call.name) continue;
              try {
                const args = call.args ? JSON.parse(call.args) : {};
                controller.enqueue(encodeEvent({ type: "tool_call", name: call.name, arguments: args }));
              } catch (err) {
                console.error("[chat] Failed to parse tool call arguments:", err);
              }
            }
          }
        }

        controller.enqueue(encodeEvent({ type: "done" }));
      } catch (err) {
        console.error("[chat] Groq request failed:", err);
        controller.enqueue(
          encodeEvent({
            type: "error",
            message: "Something went wrong reaching the chat assistant. Please try again in a moment.",
          })
        );
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "application/x-ndjson" },
  });
}
