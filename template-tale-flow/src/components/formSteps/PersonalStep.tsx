import { useResume } from "@/context/ResumeContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { User, Mail, Phone, Linkedin, Github, Globe } from "lucide-react";

const PersonalStep = () => {
  const { data, updatePersonal } = useResume();
  const p = data.personal;

  const fields = [
    { key: "fullName", label: "Full Name", icon: User, placeholder: "John Doe" },
    { key: "email", label: "Email", icon: Mail, placeholder: "john@example.com", type: "email" },
    { key: "phone", label: "Phone", icon: Phone, placeholder: "+1 234 567 8900" },
    { key: "linkedin", label: "LinkedIn", icon: Linkedin, placeholder: "linkedin.com/in/johndoe" },
    { key: "github", label: "GitHub", icon: Github, placeholder: "github.com/johndoe" },
    { key: "portfolio", label: "Portfolio", icon: Globe, placeholder: "johndoe.com" },
  ] as const;

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-semibold mb-1">Personal Details</h3>
        <p className="text-sm text-muted-foreground">Tell us about yourself</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fields.map(f => (
          <div key={f.key} className="space-y-1.5">
            <Label className="text-sm font-medium flex items-center gap-1.5">
              <f.icon className="w-3.5 h-3.5 text-muted-foreground" /> {f.label}
            </Label>
            <Input
              type={("type" in f ? f.type : "text") as string}
              placeholder={f.placeholder}
              value={p[f.key as keyof typeof p]}
              onChange={e => updatePersonal({ [f.key]: e.target.value })}
              className="rounded-xl border-border/60 bg-background"
            />
          </div>
        ))}
      </div>

      <div className="space-y-1.5">
        <Label className="text-sm font-medium">Professional Summary</Label>
        <Textarea
          placeholder="Brief professional summary..."
          value={p.summary}
          onChange={e => updatePersonal({ summary: e.target.value })}
          className="rounded-xl border-border/60 bg-background min-h-[100px]"
        />
      </div>
    </div>
  );
};

export default PersonalStep;
