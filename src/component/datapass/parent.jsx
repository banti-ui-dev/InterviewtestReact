import React from "react";
import Child from "./child";

export default function Parent() {
  const user = {
    id: 1,
    name: "Banti Kumar",
    role: "Frontend Developer",
    skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind"],
    isActive: true,
  };
  return (
    <div>
      <Child props={user} />
    </div>
  );
}
