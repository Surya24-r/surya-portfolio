export type LucideKey = "brain" | "sparkles" | "bot" | "search" | "plug";

export type Tech = {
  id: string;
  label: string;
  color: string;
  icon?: string; // brand logo in /public/logos
  lucide?: LucideKey; // used when there is no brand logo
};

export type RingConfig = {
  id: string;
  radius: number;
  tilt: number;
  speed: number;
  items: Tech[];
};

export const languageTech: Tech[] = [
  { id: "js", label: "JavaScript", color: "#F7DF1E", icon: "/logos/javascript.svg" },
  { id: "py", label: "Python", color: "#4B8BBE", icon: "/logos/python.svg" },
  { id: "java", label: "Java", color: "#F89820", icon: "/logos/openjdk.svg" },
  { id: "ts", label: "TypeScript", color: "#3178C6", icon: "/logos/typescript.svg" },
];

export const frameworkTech: Tech[] = [
  { id: "react", label: "React.js", color: "#61DAFB", icon: "/logos/react.svg" },
  { id: "next", label: "Next.js", color: "#FFFFFF", icon: "/logos/nextdotjs.svg" },
  { id: "node", label: "Node.js", color: "#68A063", icon: "/logos/nodedotjs.svg" },
  { id: "fastapi", label: "FastAPI", color: "#05998B", icon: "/logos/fastapi.svg" },
  { id: "html", label: "HTML5", color: "#E34F26", icon: "/logos/html5.svg" },
  { id: "css", label: "CSS3", color: "#3B9BD9", icon: "/logos/css3.svg" },
];

export const aiTech: Tech[] = [
  { id: "ai", label: "AI", color: "#A78BFA", lucide: "brain" },
  { id: "genai", label: "Generative AI", color: "#22D3EE", lucide: "sparkles" },
  { id: "llm", label: "LLM", color: "#8B5CF6", lucide: "bot" },
  { id: "rag", label: "RAG", color: "#60A5FA", lucide: "search" },
  { id: "langchain", label: "LangChain", color: "#FFFFFF", icon: "/logos/langchain.svg" },
  { id: "ml", label: "Machine Learning", color: "#F7931E", icon: "/logos/scikitlearn.svg" },
  { id: "nn", label: "Neural Networks", color: "#EE4C2C", icon: "/logos/pytorch.svg" },
  { id: "transformers", label: "Transformers", color: "#FFD21E", icon: "/logos/huggingface.svg" },
];

export const toolTech: Tech[] = [
  { id: "pg", label: "PostgreSQL", color: "#4169E1", icon: "/logos/postgresql.svg" },
  { id: "mongo", label: "MongoDB", color: "#47A248", icon: "/logos/mongodb.svg" },
  { id: "github", label: "GitHub", color: "#FFFFFF", icon: "/logos/github.svg" },
  { id: "docker", label: "Docker", color: "#2496ED", icon: "/logos/docker.svg" },
  { id: "rest", label: "REST API", color: "#34D399", lucide: "plug" },
  { id: "supabase", label: "Supabase", color: "#3ECF8E", icon: "/logos/supabase.svg" },
];

// Hero: three tilted orbits
export const ecosystemRings: RingConfig[] = [
  { id: "ai", radius: 7, tilt: 0.2, speed: 0.06, items: aiTech },
  { id: "stack", radius: 4.6, tilt: -0.35, speed: -0.09, items: [...languageTech, ...frameworkTech] },
  { id: "tools", radius: 5.8, tilt: 0.9, speed: 0.12, items: toolTech },
];

// Smaller single orbits for other sections
export const languageRings: RingConfig[] = [
  { id: "lang", radius: 3.4, tilt: 0.3, speed: 0.1, items: languageTech },
];
export const frameworkRings: RingConfig[] = [
  { id: "fw", radius: 4.2, tilt: -0.2, speed: -0.08, items: frameworkTech },
];
export const toolRings: RingConfig[] = [
  { id: "tools", radius: 3.2, tilt: 0.5, speed: 0.12, items: toolTech },
];
export const aiRings: RingConfig[] = [
  { id: "ai", radius: 3.8, tilt: 0.15, speed: 0.07, items: aiTech },
];