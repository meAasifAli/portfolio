export interface Education {
  degree: string;
  institution: string;
  year: string;
  location: string;
  description?: string;
  achievements?: string[];
}

export const education: Education[] = [
  {
    degree: "Master of Computer Science",
    institution: "University of Technology",
    year: "2020 - 2022",
    description:
      "Specialized in Artificial Intelligence and Machine Learning. Graduated with honors.",
    location: "New York, USA",
    achievements: [
      "Published research paper on Machine Learning applications",
      "Led the AI research team",
      "Graduated with distinction",
    ],
  },
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "State University",
    year: "2016 - 2020",
    description:
      "Focused on Software Engineering and Web Development. Active member of the Computer Science Club.",
    location: "Boston, USA",
    achievements: [
      "Dean's List for academic excellence",
      "Senior Project: Developed a full-stack web application",
      "Computer Science Club President",
    ],
  },
  {
    degree: "High School Diploma",
    institution: "Tech High School",
    year: "2012 - 2016",
    description: "Advanced Placement in Computer Science and Mathematics.",
    location: "Chicago, USA",
    achievements: [
      "AP Computer Science A: Score 5",
      "National Merit Scholar",
      "Science Club Vice President",
    ],
  },
];
