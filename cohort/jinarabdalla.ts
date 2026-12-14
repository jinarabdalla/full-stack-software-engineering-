interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Jinar Abdalla Tilian",
  location: "Kakuma, Kenya",
  goals: [
    "Learn full-stack software engineering",
    "Build useful web applications",
    "Improve my problem-solving skills",
    "Develop solutions for my community"
  ],
  githubUrl: "https://github.com/jinarabdalla"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, from ${member.location}. My goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
