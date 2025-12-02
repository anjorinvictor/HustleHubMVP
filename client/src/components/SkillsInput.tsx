import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { X, Plus } from "lucide-react";

interface SkillsInputProps {
  skills: string[];
  onChange: (skills: string[]) => void;
  placeholder?: string;
  maxSkills?: number;
}

export function SkillsInput({ skills, onChange, placeholder = "Add a skill...", maxSkills = 10 }: SkillsInputProps) {
  const [inputValue, setInputValue] = useState("");

  const handleAddSkill = () => {
    const skill = inputValue.trim().toLowerCase();
    if (skill && !skills.includes(skill) && skills.length < maxSkills) {
      onChange([...skills, skill]);
      setInputValue("");
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    onChange(skills.filter((s) => s !== skillToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSkill();
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={skills.length >= maxSkills}
          data-testid="input-skill"
        />
        <Button 
          type="button" 
          size="icon" 
          onClick={handleAddSkill}
          disabled={!inputValue.trim() || skills.length >= maxSkills}
          data-testid="button-add-skill"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      {skills.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <Badge 
              key={skill} 
              variant="secondary" 
              className="gap-1 pr-1"
              data-testid={`badge-skill-${skill}`}
            >
              {skill}
              <button
                type="button"
                onClick={() => handleRemoveSkill(skill)}
                className="ml-1 rounded-full p-0.5 hover:bg-muted-foreground/20"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
      <p className="text-xs text-muted-foreground">
        {skills.length}/{maxSkills} skills added
      </p>
    </div>
  );
}
