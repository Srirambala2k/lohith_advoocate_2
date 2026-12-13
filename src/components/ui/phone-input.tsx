import * as React from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/** Indian mobile number input: fixed "+91" prefix, user types 10 digits only. */
function PhoneInput({
  className,
  onChange,
  ...props
}: Omit<React.ComponentProps<"input">, "type">) {
  return (
    <div className="relative w-full">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 flex items-center border-r border-input pr-2 pl-2.5 text-base text-muted-foreground md:text-sm"
      >
        +91
      </span>
      <Input
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        maxLength={10}
        placeholder="98765 43210"
        aria-label="Mobile number (+91)"
        className={cn("pl-12", className)}
        onChange={(e) => {
          e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
          onChange?.(e);
        }}
        {...props}
      />
    </div>
  );
}

export { PhoneInput };
