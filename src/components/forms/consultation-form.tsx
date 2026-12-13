"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarIcon, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PhoneInput } from "@/components/ui/phone-input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  consultationFormSchema,
  type ConsultationFormValues,
} from "@/lib/validations/consultation";
import { practiceAreas } from "@/lib/constants/practice-areas";
import { siteConfig } from "@/lib/constants/site-config";
import { submitConsultationRequest } from "@/app/book-consultation/actions";

export function ConsultationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ConsultationFormValues>({
    resolver: zodResolver(consultationFormSchema),
    defaultValues: {
      name: "",
      city: "",
      email: "",
      phone: "",
      practiceArea: "" as ConsultationFormValues["practiceArea"],
      preferredDate: undefined,
      notes: "",
    },
  });

  function onSubmit(values: ConsultationFormValues) {
    setIsSubmitting(true);

    const practiceAreaLabel =
      practiceAreas.find((area) => area.slug === values.practiceArea)?.title ??
      values.practiceArea;
    const message = [
      "Hello, I would like to book a consultation.",
      "",
      `*Full name:* ${values.name}`,
      `*Phone number:* +91 ${values.phone}`,
      `*Email address:* ${values.email}`,
      `*City:* ${values.city}`,
      `*Nature of matter:* ${practiceAreaLabel}`,
      `*Preferred date:* ${format(values.preferredDate, "PPP")}`,
      `*Additional notes:* ${values.notes?.trim() ? values.notes.trim() : "—"}`,
    ].join("\n");
    const whatsappUrl = `${siteConfig.whatsappHref}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp synchronously (still inside the click's user activation)
    // so popup blockers don't stop it; fall back to same-tab navigation.
    const win = window.open(whatsappUrl, "_blank");
    if (win) win.opener = null;
    else window.location.assign(whatsappUrl);

    // Still record the request (DB / email) when those are configured.
    submitConsultationRequest(values).catch(() => {});

    toast.success("Opening WhatsApp — just tap send to share your request.");
    form.reset();
    setIsSubmitting(false);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full name</FormLabel>
                <FormControl>
                  <Input placeholder="Your name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone number</FormLabel>
                <FormControl>
                  <PhoneInput {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email address</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="you@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel>City</FormLabel>
                <FormControl>
                  <Input placeholder="Chennai" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="practiceArea"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nature of your matter</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a practice area" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {practiceAreas.map((area) => (
                      <SelectItem key={area.slug} value={area.slug}>
                        {area.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="preferredDate"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Preferred date</FormLabel>
                <Popover>
                  <PopoverTrigger
                    render={
                      <Button
                        variant="outline"
                        className={cn(
                          "h-8 w-full justify-start font-normal",
                          !field.value && "text-muted-foreground"
                        )}
                      />
                    }
                  >
                    <CalendarIcon className="size-4" aria-hidden />
                    {field.value ? format(field.value, "PPP") : "Pick a date"}
                  </PopoverTrigger>
                  <PopoverContent align="start" className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) =>
                        date < new Date(new Date().setHours(0, 0, 0, 0))
                      }
                      autoFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Additional notes (optional)</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Anything else that would help us prepare..."
                  className="min-h-24"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" variant="gold" size="lg" className="h-11 w-full px-8 sm:w-auto" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="size-4 animate-spin" aria-hidden />}
          Request Consultation
        </Button>
      </form>
    </Form>
  );
}
