import { ApplicantsList } from "../ApplicantsList";

export default function ApplicantsListExample() {
  // todo: remove mock functionality
  const mockApplicants = [
    {
      id: "1",
      name: "Adaeze Okonkwo",
      initials: "AO",
      email: "adaeze@unilag.edu.ng",
      role: "student" as const,
      isVerified: true,
      skills: ["figma", "photoshop", "illustrator", "ui/ux"],
      appliedAt: "2 hours ago",
      coverLetter: "I'm a passionate designer with 3 years of experience creating logos for startups. I've worked with 20+ clients and have a strong portfolio.",
    },
    {
      id: "2",
      name: "Chukwuma Eze",
      initials: "CE",
      email: "chukwuma@live.unilag.edu.ng",
      role: "student" as const,
      isVerified: true,
      skills: ["logo design", "branding"],
      appliedAt: "5 hours ago",
    },
  ];

  return (
    <div className="p-6 max-w-2xl">
      <ApplicantsList
        gigTitle="Design a Modern Logo for Tech Startup"
        applicants={mockApplicants}
        onAccept={(id) => console.log("Accepted:", id)}
        onReject={(id) => console.log("Rejected:", id)}
      />
    </div>
  );
}
