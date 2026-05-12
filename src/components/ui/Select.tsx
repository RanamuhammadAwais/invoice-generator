"use client";
import { SelectHTMLAttributes, forwardRef } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, className = "", ...props }, ref) => (
    <div className="w-full">
      {label && <label className="input-label">{label}</label>}
      <select
        ref={ref}
        {...props}
        className={`input-field appearance-none cursor-pointer ${className}`}
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23ffffff40' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center" }}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} style={{ background: "#1a1d35" }}>{o.label}</option>
        ))}
      </select>
    </div>
  )
);
Select.displayName = "Select";
export default Select;
