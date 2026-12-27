import { useResume } from "@/context/ResumeContext";
import { User, Mail, Phone, Linkedin, Github, Globe } from "lucide-react";
import { TextAreaField, TextField } from "./fields";

// "autoComplete" lets the browser offer details the user has filled in before.
const fields = [
  { key: "fullName", label: "Full name", icon: User, placeholder: "Alex Morgan", type: "text", autoComplete: "name" },
  { key: "email", label: "Email", icon: Mail, placeholder: "alex@example.com", type: "email", autoComplete: "email" },
  { key: "phone", label: "Phone", icon: Phone, placeholder: "+91 98765 43210", type: "tel", autoComplete: "tel" },
  { key: "linkedin", label: "LinkedIn (optional)", icon: Linkedin, placeholder: "linkedin.com/in/yourname", type: "text", autoComplete: "off" },
  { key: "github", label: "GitHub (optional)", icon: Github, placeholder: "github.com/yourname", type: "text", autoComplete: "off" },
  { key: "portfolio", label: "Website (optional)", icon: Globe, placeholder: "yourname.com", type: "text", autoComplete: "url" },
] as const;

const PersonalStep = () => {
  const { data, updatePersonal } = useResume();

  return (
    <div className="space-y-5">
      <div>
        <h3 className="mb-1 text-lg font-semibold">Personal details</h3>
        <p className="text-sm text-muted-foreground">Fill in what you have. Empty boxes are left off your resume.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {fields.map((f) => (
          <TextField
            key={f.key}
            label={<><f.icon className="h-3.5 w-3.5 text-muted-foreground" /> {f.label}</>}
            name={f.key}
            type={f.type}
            autoComplete={f.autoComplete}
            placeholder={f.placeholder}
            value={data.personal[f.key]}
            onChange={(value) => updatePersonal({ [f.key]: value })}
          />
        ))}
      </div>

      <TextAreaField
        label="Summary"
        value={data.personal.summary}
        onChange={(summary) => updatePersonal({ summary })}
        placeholder="e.g. computer science graduate, built 3 web apps, looking for a front-end job"
        hint="Two or three lines on who you are and what you're looking for. Rough notes are fine, AI can tidy them up."
      />
    </div>
  );
};

export default PersonalStep;
