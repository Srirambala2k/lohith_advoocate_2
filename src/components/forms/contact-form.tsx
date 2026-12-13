"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PhoneInput } from "@/components/ui/phone-input";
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
import { contactFormSchema, type ContactFormValues } from "@/lib/validations/contact";
import { practiceAreas } from "@/lib/constants/practice-areas";
import { siteConfig } from "@/lib/constants/site-config";
import { submitContactForm } from "@/app/contact/actions";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      city: "",
      email: "",
      phone: "",
      practiceArea: "" as ContactFormValues["practiceArea"],
      message: "",
    },
  });

  function onSubmit(values: ContactFormValues) {
    setIsSubmitting(true);

    const practiceAreaLabel =
      practiceAreas.find((area) => area.slug === values.practiceArea)?.title ??
      values.practiceArea;
    const text = [
      "Hello, I would like to get in touch regarding a legal matter.",
      "",
      `*Full name:* ${values.name}`,
      `*Phone number:* +91 ${values.phone}`,
      `*Email address:* ${values.email}`,
      `*City:* ${values.city}`,
      `*Nature of matter:* ${practiceAreaLabel}`,
      `*Message:* ${values.message.trim()}`,
    ].join("\n");
    const whatsappUrl = `${siteConfig.whatsappHref}?text=${encodeURIComponent(text)}`;

    // Open WhatsApp synchronously (still inside the click's user activation)
    // so popup blockers don't stop it; fall back to same-tab navigation.
    const win = window.open(whatsappUrl, "_blank");
    if (win) win.opener = null;
    else window.location.assign(whatsappUrl);

    // Still record the enquiry (DB / email) when those are configured.
    submitContactForm(values).catch(() => {});

    toast.success("Opening WhatsApp — just tap send to share your message.");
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
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>How can we help?</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Briefly describe your situation..."
                  className="min-h-32"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" variant="gold" size="lg" className="h-11 w-full px-8 sm:w-auto" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="size-4 animate-spin" aria-hidden />}
          Send Message
        </Button>
      </form>
    </Form>
  );
}
