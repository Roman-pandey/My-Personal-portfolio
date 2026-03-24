import { motion } from "framer-motion";
import { Award, Calendar, ExternalLink } from "lucide-react";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import computationalTheoryPdf from "@/assets/files/certificates_pdf/computational_theory.pdf";
import computationalTheoryImg from "@/assets/files/certificates_img/computational_theory.jpg";
import genAiNoCodePdf from "@/assets/files/certificates_pdf/genai_nocode.pdf";
import genAiNoCodeImg from "@/assets/files/certificates_img/genai_nocode.jpg";
import promptEngineeringPdf from "@/assets/files/certificates_pdf/prompt_engineering.pdf";
import promptEngineeringImg from "@/assets/files/certificates_img/prompt_engineering.jpg";
import masterGenAiPdf from "@/assets/files/certificates_pdf/master_genai.pdf";
import masterGenAiImg from "@/assets/files/certificates_img/master_genai.jpg";
import javaBasicPdf from "@/assets/files/certificates_pdf/java_basic.pdf";
import javaBasicImg from "@/assets/files/certificates_img/java_basic.jpg";
import problemSolvingPdf from "@/assets/files/certificates_pdf/problem_solving.pdf";
import problemSolvingImg from "@/assets/files/certificates_img/problem_solving.jpg";
import introJavascriptPdf from "@/assets/files/certificates_pdf/Roman pandey javascript.pdf";
import introJavascriptImg from "@/assets/files/certificates_img/Roman pandey javascript.jpg";

const certificates = [
  {
    title: "Java (Basic)",
    issuer: "HackerRank",
    date: "26 Feb 2026",
    link: javaBasicPdf,
    image: javaBasicImg,
    description:
      "Demonstrates proficiency in Java fundamentals including syntax, OOP concepts, and problem-solving using Java.",
    skills: ["Java", "Object-Oriented Programming", "Problem Solving"],
  },
  {
    title: "Problem Solving (Basic)",
    issuer: "HackerRank",
    date: "26 Feb 2026",
    link: problemSolvingPdf,
    image: problemSolvingImg,
    description:
      "Validates fundamental problem-solving skills including algorithms, data structures, and logical reasoning.",
    skills: ["Algorithms", "Data Structures", "Logical Thinking"],
  },
  {
  title: "Computational Theory: Language Principle & Finite Automata",
  issuer: "Infosys Springboard",
  date: "19 Aug 2025",
  link: computationalTheoryPdf,
  image: computationalTheoryImg,
  description:
    "Covers theoretical computer science concepts including formal languages, automata, and computational models.",
  skills: ["Automata Theory", "Formal Languages", "Computation Theory"],
},
{
  title: "Build Generative AI Apps with No-Code Tools",
  issuer: "Infosys Springboard",
  date: "19 Aug 2025",
  link: genAiNoCodePdf,
  image: genAiNoCodeImg,
  description:
    "Learned to build AI applications using no-code platforms and generative AI tools.",
  skills: ["Generative AI", "No-Code AI Tools", "AI Applications"],
},
{
  title: "ChatGPT-4 Prompt Engineering",
  issuer: "Infosys Springboard",
  date: "19 Aug 2025",
  link: promptEngineeringPdf,
  image: promptEngineeringImg,
  description:
    "Focused on prompt engineering techniques for ChatGPT and other large language models.",
  skills: ["Prompt Engineering", "ChatGPT", "LLM"],
},
{
  title: "Master Generative AI & AI Tools",
  issuer: "Udemy",
  date: "19 Aug 2025",
  link: masterGenAiPdf,
  image: masterGenAiImg,
  description:
    "Explored generative AI tools and practical use cases for AI-driven solutions.",
  skills: ["Generative AI", "AI Tools", "LLM"],
},
{
  title: "Introduction to JavaScript",
  issuer: "Great Learning Academy",
  date: "Dec 2023",
  link: introJavascriptPdf,
  image: introJavascriptImg,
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

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {certificates.map((cert, index) => (
          <ScrollAnimation key={cert.title} direction="down" delay={index * 0.1}>
            <div className="h-full bg-gradient-to-b from-gray-800/60 to-transparent p-6 rounded-2xl backdrop-blur-xl border border-white/10 hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all duration-300 hover:-translate-y-2 group flex flex-col">
              <div className="relative h-48 mb-6 overflow-hidden rounded-xl border border-white/10 group-hover:border-blue-500/30 transition-colors bg-white/5">
                <img src={cert.image} alt={cert.title} className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent opacity-80"></div>
              </div>
              <h3 className="text-xl font-bold mb-3 gradient-text leading-tight">{cert.title}</h3>
              
              <div className="flex items-center justify-between text-sm text-gray-400 mb-4 pb-4 border-b border-white/5">
                <span className="font-medium text-gray-300">{cert.issuer}</span>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  <span>{cert.date}</span>
                </div>
              </div>
              
              <p className="text-gray-300 line-clamp-3 mb-6 flex-grow">{cert.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-full text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              
              <div className="mt-auto pt-2">
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors group/link"
                >
                  View Certificate
                  <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                </a>
              </div>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
};

export default Certificates;
