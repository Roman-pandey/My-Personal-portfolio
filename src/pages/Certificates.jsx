import { motion } from "framer-motion";
import { Award, Calendar, ExternalLink } from "lucide-react";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import computationalTheoryPdf from "@/assets/files/certificates_pdf/computational_theory.pdf";
import genAiNoCodePdf from "@/assets/files/certificates_pdf/genai_nocode.pdf";
import promptEngineeringPdf from "@/assets/files/certificates_pdf/prompt_engineering.pdf";
import masterGenAiPdf from "@/assets/files/certificates_pdf/master_genai.pdf";
import javaBasicPdf from "@/assets/files/certificates_pdf/java_basic.pdf";
import problemSolvingPdf from "@/assets/files/certificates_pdf/problem_solving.pdf";
import introJavascriptPdf from "@/assets/files/certificates_pdf/Roman pandey javascript.pdf";

const certificates = [
  {
    title: "Java (Basic)",
    issuer: "HackerRank",
    date: "26 Feb 2026",
    link: javaBasicPdf,
    description:
      "Demonstrates proficiency in Java fundamentals including syntax, OOP concepts, and problem-solving using Java.",
    skills: ["Java", "Object-Oriented Programming", "Problem Solving"],
  },
  {
    title: "Problem Solving (Basic)",
    issuer: "HackerRank",
    date: "26 Feb 2026",
    link: problemSolvingPdf,
    description:
      "Validates fundamental problem-solving skills including algorithms, data structures, and logical reasoning.",
    skills: ["Algorithms", "Data Structures", "Logical Thinking"],
  },
  {
  title: "Computational Theory: Language Principle & Finite Automata",
  issuer: "Infosys Springboard",
  date: "19 Aug 2025",
  link: computationalTheoryPdf,
  description:
    "Covers theoretical computer science concepts including formal languages, automata, and computational models.",
  skills: ["Automata Theory", "Formal Languages", "Computation Theory"],
},
{
  title: "Build Generative AI Apps with No-Code Tools",
  issuer: "Infosys Springboard",
  date: "19 Aug 2025",
  link: genAiNoCodePdf,
  description:
    "Learned to build AI applications using no-code platforms and generative AI tools.",
  skills: ["Generative AI", "No-Code AI Tools", "AI Applications"],
},
{
  title: "ChatGPT-4 Prompt Engineering",
  issuer: "Infosys Springboard",
  date: "19 Aug 2025",
  link: promptEngineeringPdf,
  description:
    "Focused on prompt engineering techniques for ChatGPT and other large language models.",
  skills: ["Prompt Engineering", "ChatGPT", "LLM"],
},
{
  title: "Master Generative AI & AI Tools",
  issuer: "Udemy",
  date: "19 Aug 2025",
  link: masterGenAiPdf,
  description:
    "Explored generative AI tools and practical use cases for AI-driven solutions.",
  skills: ["Generative AI", "AI Tools", "LLM"],
},
{
  title: "Introduction to JavaScript",
  issuer: "Great Learning Academy",
  date: "Dec 2023",
  link: introJavascriptPdf,
  description:
    "Learned the fundamentals of JavaScript including variables, functions, and basic programming concepts.",
  skills: ["JavaScript", "Programming Basics", "Web Development"],
},
];

const Certificates = () => {
  return (
    <div className="min-h-screen pt-20 px-4 max-w-6xl mx-auto pb-20">
      <ScrollAnimation>
        <motion.div
          className="flex items-center gap-3 mb-12"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Award className="w-8 h-8" />
          <h2 className="text-4xl font-bold gradient-text">Certificates</h2>
        </motion.div>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 gap-6">
        {certificates.map((cert, index) => (
          <ScrollAnimation key={cert.title}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-gray-800/50 p-6 rounded-lg backdrop-blur-sm hover:bg-gray-800/70 transition-all group border border-white/5"
            >
              <h3 className="text-xl font-semibold mb-2">{cert.title}</h3>
              <div className="text-gray-400 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-lg">{cert.issuer}</span>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{cert.date}</span>
                  </div>
                </div>
                <p className="text-gray-300 line-clamp-2">{cert.description}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 text-sm bg-white/10 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <motion.a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 mt-4 group-hover:translate-x-2 transition-transform"
                  whileHover={{ scale: 1.05 }}
                >
                  View Certificate
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
              </div>
            </motion.div>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
};

export default Certificates;
