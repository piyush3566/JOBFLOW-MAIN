import { useResume } from "@/context/ResumeContext";
import { GraduationCap } from "lucide-react";
import { DateRangeField, EntryList, TextAreaField, TextField } from "./fields";

const EducationStep = () => {
  const { data, addEducation, removeEducation, updateEducation } = useResume();

  return (
    <EntryList
      title="Education"
      description="Start with your most recent course."
      icon={GraduationCap}
      noun="course"
      items={data.education}
      getName={(edu) => edu.degree || edu.institution}
      onAdd={(id) => addEducation({ id, degree: "", institution: "", startDate: "", endDate: "", description: "" })}
      onRemove={removeEducation}
    >
      {(edu) => (
        <>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <TextField label="Degree or course" value={edu.degree} onChange={(degree) => updateEducation(edu.id, { degree })} placeholder="BSc Computer Science" />
            <TextField label="School or university" value={edu.institution} onChange={(institution) => updateEducation(edu.id, { institution })} placeholder="Lakeside University" />
          </div>
          <DateRangeField start={edu.startDate} end={edu.endDate} ongoingLabel="I'm still studying here" onChange={(dates) => updateEducation(edu.id, dates)} />
          <TextAreaField
            label="Details (optional)"
            value={edu.description}
            onChange={(description) => updateEducation(edu.id, { description })}
            placeholder="e.g. final project on web apps, member of the coding club"
            hint="Grades, projects, awards or subjects that fit the job."
          />
        </>
      )}
    </EntryList>
  );
};

export default EducationStep;
