import { useState } from "react";
import { SkillsInput } from "../SkillsInput";

export default function SkillsInputExample() {
  const [skills, setSkills] = useState(["react", "typescript", "figma"]);

  return (
    <div className="p-6 max-w-md">
      <SkillsInput skills={skills} onChange={setSkills} />
    </div>
  );
}
