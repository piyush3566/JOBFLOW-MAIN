import type { ResumeData } from "@/context/ResumeContext";

/** A made-up person, used only to show the templates on the homepage. */
export const sampleResume: ResumeData = {
  personal: {
    fullName: "Alex Morgan",
    email: "alex@example.com",
    phone: "",
    linkedin: "linkedin.com/in/example",
    github: "",
    portfolio: "alex.example.com",
    summary: "Front-end developer who builds clear, accessible web apps and enjoys working closely with designers.",
  },
  experience: [
    { id: "x1", company: "Northwind Studio", role: "Front-end Developer", startDate: "2023-03", endDate: "", description: "Build and maintain client websites in React.\nWork with designers to turn mockups into reusable components." },
    { id: "x2", company: "Harbor Labs", role: "Junior Developer", startDate: "2021-06", endDate: "2023-02", description: "Developed 12 client web pages.\nFixed accessibility issues across the company site." },
  ],
  education: [
    { id: "e1", degree: "BSc Computer Science", institution: "Lakeside University", startDate: "2018-09", endDate: "2021-05", description: "Final project on web application development." },
  ],
  skills: [
    { id: "s1", name: "React", level: "Expert" },
    { id: "s2", name: "TypeScript", level: "Intermediate" },
    { id: "s3", name: "CSS", level: "Expert" },
    { id: "s4", name: "Figma", level: "Intermediate" },
    { id: "s5", name: "Node.js", level: "Beginner" },
  ],
  projects: [
    { id: "p1", name: "Trail Notes", techStack: "React, TypeScript", description: "A hiking journal that works offline.", githubLink: "" },
  ],
  certifications: [],
  selectedTemplate: "modern",
};
