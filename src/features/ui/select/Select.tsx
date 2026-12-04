
import { useId } from "react";
import { Label } from "@/components/ui/label";
import {
  Select as ShadcnSelect,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SelectOption = {
  label: string;
  value: string;
};

type SelectProps = {
  label?: string;
  value: string;
  options: SelectOption[];
  placeholder?: string;
  disabled?:boolean;
  onChange: (value: string) => void;
};

export default function Select({
  label,
  value,
  options,
  placeholder = "Select an option",
  disabled,
  onChange,
}: SelectProps) {
  const id = useId();

  return (
    <div className="w-full space-y-2">
      {label && (
        <Label htmlFor={id} className="text-sm font-medium text-foreground">
          {label}
        </Label>
      )}

      <ShadcnSelect value={value} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger
          id={id}
          className="w-full border-border bg-background text-sm text-foreground focus:ring-primary/30"
        >
          <SelectValue placeholder={placeholder}>
            {options.find((option) => option.value === value)?.label}
          </SelectValue>
        </SelectTrigger>

        <SelectContent
          side="bottom"
          sideOffset={4}
          align="start"
          alignItemWithTrigger={false}
          className="border border-border bg-card text-card-foreground shadow-xl"
        >
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className="focus:bg-primary/10 focus:text-primary"
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </ShadcnSelect>
    </div>
  );
}
