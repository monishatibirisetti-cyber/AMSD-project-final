// src/components/SkillsEditor.js
import React from "react";

function SkillsEditor({ skills, setSkills }) {
  const addSkill = () => setSkills([...skills, ""]);
  const updateSkill = (i, value) => {
    const newSkills = [...skills];
    newSkills[i] = value;
    setSkills(newSkills);
  };
  const removeSkill = (i) => {
    const newSkills = skills.filter((_, idx) => idx !== i);
    setSkills(newSkills);
  };

  return (
    <div className="skills-editor">
      <h3>Skills</h3>
      {skills.map((skill, i) => (
        <div key={i} className="skill-item">
          <input
            type="text"
            value={skill}
            onChange={(e) => updateSkill(i, e.target.value)}
          />
          <button type="button" onClick={() => removeSkill(i)}>Remove</button>
        </div>
      ))}
      <button type="button" onClick={addSkill}>+ Add Skill</button>
    </div>
  );
}

export default SkillsEditor;