import { useEffect, useId, useState, type ComponentProps, type ReactNode } from "react";
import { Plus, Trash2, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface TextFieldProps extends Omit<ComponentProps<"input">, "onChange" | "value"> {
  label: ReactNode;
  value: string;
  onChange: (value: string) => void;
}

export const TextField = ({ label, value, onChange, className = "", ...props }: TextFieldProps) => {
  const id = useId();
  return (
    <div className={`space-y-1.5 ${className}`}>
      <Label htmlFor={id} className="flex items-center gap-1.5 text-sm">{label}</Label>
      <Input {...props} id={id} value={value} onChange={(e) => onChange(e.target.value)} className="rounded-xl bg-background" />
    </div>
  );
};

interface TextAreaFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  hint: string;
}

export const TextAreaField = ({ label, value, onChange, placeholder, hint }: TextAreaFieldProps) => {
  const id = useId();
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-sm">{label}</Label>
      <Textarea
        id={id}
        aria-describedby={`${id}-hint`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-h-[100px] rounded-xl bg-background"
      />
      <p id={`${id}-hint`} className="text-xs text-muted-foreground">{hint}</p>
    </div>
  );
};

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const THIS_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 70 }, (_, i) => String(THIS_YEAR + 8 - i));

const selectClass =
  "h-10 w-full min-w-0 rounded-xl border border-input bg-background px-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

interface DateFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

/** Month and year menus. The month is optional, so "2021" is a valid date. */
export const DateField = ({ label, value, onChange }: DateFieldProps) => {
  const [savedYear = "", savedMonth = ""] = value.split("-");
  // Keeps a month chosen before the year, which can't be saved on its own yet.
  const [pendingMonth, setPendingMonth] = useState("");
  const month = savedMonth || (savedYear ? "" : pendingMonth);
  const years = savedYear && !YEARS.includes(savedYear) ? [savedYear, ...YEARS] : YEARS;

  const update = (year: string, nextMonth: string) => {
    setPendingMonth(nextMonth);
    onChange(year ? (nextMonth ? `${year}-${nextMonth}` : year) : "");
  };

  return (
    <div role="group" aria-label={label} className="space-y-1.5">
      <p className="text-sm font-medium leading-none">{label}</p>
      <div className="grid grid-cols-[1.3fr_1fr] gap-2">
        <select aria-label={`${label} month`} value={month} onChange={(e) => update(savedYear, e.target.value)} className={selectClass}>
          <option value="">Month</option>
          {MONTH_NAMES.map((name, i) => (
            <option key={name} value={String(i + 1).padStart(2, "0")}>{name}</option>
          ))}
        </select>
        <select aria-label={`${label} year`} value={savedYear} onChange={(e) => update(e.target.value, month)} className={selectClass}>
          <option value="">Year</option>
          {years.map((year) => <option key={year} value={year}>{year}</option>)}
        </select>
      </div>
    </div>
  );
};

interface DateRangeFieldProps {
  start: string;
  end: string;
  ongoingLabel: string;
  onChange: (dates: { startDate?: string; endDate?: string }) => void;
}

/** Start and end dates, with a checkbox for something that hasn't ended. */
export const DateRangeField = ({ start, end, ongoingLabel, onChange }: DateRangeFieldProps) => {
  const id = useId();
  const [ongoing, setOngoing] = useState(Boolean(start) && !end);
  const isOngoing = ongoing && !end;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <DateField label="Start" value={start} onChange={(startDate) => onChange({ startDate })} />
        {!isOngoing && <DateField label="End" value={end} onChange={(endDate) => onChange({ endDate })} />}
      </div>
      <div className="flex items-center gap-2">
        <Checkbox
          id={id}
          className="rounded-[4px]"
          checked={isOngoing}
          onCheckedChange={(checked) => {
            setOngoing(checked === true);
            if (checked === true) onChange({ endDate: "" });
          }}
        />
        <Label htmlFor={id} className="py-1 text-sm font-normal">{ongoingLabel}</Label>
      </div>
    </div>
  );
};

interface EntryListProps<T extends { id: string }> {
  title: string;
  description: string;
  icon: LucideIcon;
  /** What one entry is called, such as "job". */
  noun: string;
  items: T[];
  getName: (item: T) => string;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  children: (item: T) => ReactNode;
}

/** A form step holding any number of entries, such as jobs or projects. */
export function EntryList<T extends { id: string }>({
  title, description, icon: Icon, noun, items, getName, onAdd, onRemove, children,
}: EntryListProps<T>) {
  const [addedId, setAddedId] = useState<string | null>(null);

  // Puts the cursor in the first box of a new entry.
  useEffect(() => {
    if (addedId) document.getElementById(`entry-${addedId}`)?.querySelector("input")?.focus();
  }, [addedId]);

  const add = () => {
    const id = crypto.randomUUID();
    onAdd(id);
    setAddedId(id);
  };

  return (
    <div className="space-y-5">
      <div>
        <h3 className="mb-1 text-lg font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      {items.map((item) => (
        <div key={item.id} id={`entry-${item.id}`} className="glass-card space-y-4 p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="flex min-w-0 items-center gap-2 text-sm font-medium">
              <Icon className="h-4 w-4 shrink-0 text-accent-foreground" />
              <span className="truncate">{getName(item) || `New ${noun}`}</span>
            </p>
            <Button
              variant="ghost"
              size="sm"
              aria-label={`Delete ${getName(item) || `new ${noun}`}`}
              onClick={() => onRemove(item.id)}
              className="text-muted-foreground hover:text-foreground"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          {children(item)}
        </div>
      ))}

      <Button
        variant="outline"
        onClick={add}
        className={`w-full gap-1.5 rounded-xl border-dashed bg-transparent ${items.length ? "h-11" : "h-24 text-base"}`}
      >
        <Plus className="h-4 w-4" /> {items.length ? `Add another ${noun}` : `Add a ${noun}`}
      </Button>
    </div>
  );
}
