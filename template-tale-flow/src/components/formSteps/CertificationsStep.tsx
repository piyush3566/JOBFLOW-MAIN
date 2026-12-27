import { useResume } from "@/context/ResumeContext";
import { Award } from "lucide-react";
import { DateField, EntryList, TextField } from "./fields";

const CertificationsStep = () => {
  const { data, addCertification, removeCertification, updateCertification } = useResume();

  return (
    <EntryList
      title="Certifications"
      description="Optional. Add any that fit the job you want."
      icon={Award}
      noun="certification"
      items={data.certifications}
      getName={(cert) => cert.name}
      onAdd={(id) => addCertification({ id, name: "", issuer: "", date: "" })}
      onRemove={removeCertification}
    >
      {(cert) => (
        <>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <TextField label="Name" value={cert.name} onChange={(name) => updateCertification(cert.id, { name })} placeholder="Cloud Practitioner" />
            <TextField label="Issued by" value={cert.issuer} onChange={(issuer) => updateCertification(cert.id, { issuer })} placeholder="Amazon Web Services" />
          </div>
          <DateField label="Date" value={cert.date} onChange={(date) => updateCertification(cert.id, { date })} />
        </>
      )}
    </EntryList>
  );
};

export default CertificationsStep;
