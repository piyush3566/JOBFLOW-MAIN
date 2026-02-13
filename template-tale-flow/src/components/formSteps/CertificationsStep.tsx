import { useResume } from "@/context/ResumeContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Award } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CertificationsStep = () => {
  const { data, addCertification, removeCertification } = useResume();

  const handleAdd = () => {
    addCertification({ id: crypto.randomUUID(), name: "", issuer: "", date: "" });
  };

  const updateField = (id: string, field: string, value: string) => {
    // We'll use a simple approach: remove and re-add isn't ideal,
    // so we store locally and update via the data flow
    const cert = data.certifications.find(c => c.id === id);
    if (!cert) return;
    removeCertification(id);
    addCertification({ ...cert, [field]: value });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold mb-1">Certifications</h3>
          <p className="text-sm text-muted-foreground">Add relevant certifications (optional)</p>
        </div>
        <Button onClick={handleAdd} variant="outline" size="sm" className="rounded-xl gap-1.5">
          <Plus className="w-4 h-4" /> Add
        </Button>
      </div>

      <AnimatePresence mode="popLayout">
        {data.certifications.map((cert) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-card p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" />
                <span className="font-medium text-sm">{cert.name || "New Certification"}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={() => removeCertification(cert.id)} className="text-destructive hover:text-destructive">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label className="text-sm">Name</Label>
                <Input defaultValue={cert.name} onBlur={e => updateField(cert.id, "name", e.target.value)} placeholder="AWS Solutions Architect" className="rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">Issuer</Label>
                <Input defaultValue={cert.issuer} onBlur={e => updateField(cert.id, "issuer", e.target.value)} placeholder="Amazon" className="rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">Date</Label>
                <Input type="month" defaultValue={cert.date} onBlur={e => updateField(cert.id, "date", e.target.value)} className="rounded-xl" />
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {data.certifications.length === 0 && (
        <div className="text-center py-10 text-muted-foreground">
          <Award className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">No certifications yet. This section is optional.</p>
        </div>
      )}
    </div>
  );
};

export default CertificationsStep;
