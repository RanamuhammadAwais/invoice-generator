"use client";
import { TextareaHTMLAttributes, forwardRef } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, className = "", ...props }, ref) => (
    <div className="w-full">
      {label && <label className="input-label">{label}</label>}
      <textarea
        ref={ref}
        {...props}
        className={`input-field resize-none ${className}`}
      />
    </div>
  )
);
Textarea.displayName = "Textarea";
export default Textarea;
