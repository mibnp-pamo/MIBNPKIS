import React from "react";

import { cn } from "@/lib/utils";

const SelectContext = React.createContext(null);

export function Select({ value, onValueChange, children }) {
  return <SelectContext.Provider value={{ value, onValueChange }}>{children}</SelectContext.Provider>;
}

export function SelectTrigger({ className, children }) {
  return (
    <div className={cn("flex items-center rounded-md border px-3 py-2 text-sm", className)}>
      {children}
    </div>
  );
}

export function SelectValue({ placeholder }) {
  const context = React.useContext(SelectContext);
  return <span>{context?.value || placeholder}</span>;
}

export function SelectContent({ className, children }) {
  const context = React.useContext(SelectContext);

  return (
    <select
      className={cn("w-full rounded-md border px-3 py-3 text-sm", className)}
      value={context?.value}
      onChange={(event) => context?.onValueChange?.(event.target.value)}
    >
      {children}
    </select>
  );
}

export function SelectItem({ value, children }) {
  return <option value={value}>{children}</option>;
}
