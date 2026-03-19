import {
  PythonLogo,
  PandasLogo,
  NumpyLogo,
  ScikitLearnLogo,
  MatplotlibLogo,
  TensorFlowLogo,
  PowerBILogo,
  MySqlLogo,
  MongoDBLogo,
  ExcelLogo,
  JavaScriptLogo,
  AWSLogo,
  DockerLogo,
  GitLogo,
  PyTorchLogo,
  PostgreSQLLogo,
  JupyterLogo,
  VSCodeLogo,
  KaggleLogo,
} from "@/components/TechLogos";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  MessageCircle,
  Copy,
  Check,
  FileDown,
  User,
  Mail,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import useSWR from "swr";
import cvPdf from "@/assets/files/cv_pdf/RomanPandeyCV.pdf";
import profileImg from "@/assets/profile/profile.jpg";

import About from "./About";
import Education from "./Education";
import Skills from "./Skills";
import Experience from "./Experience";
import Projects from "./Projects";
import Certificates from "./Certificates";
import Contact from "./Contact";

const fetcher = (url) => fetch(url).then((res) => res.json());

const floatingIcons = [
  // Original Outer Ring
  { Icon: PythonLogo, top: '15%', left: '10%', size: 'w-12 h-12 sm:w-16 sm:h-16', delay: 0, duration: 6 },
  { Icon: PandasLogo, top: '25%', left: '80%', size: 'w-10 h-10 sm:w-12 sm:h-12', delay: 1, duration: 7 },
  { Icon: NumpyLogo, top: '65%', left: '5%', size: 'w-8 h-8 sm:w-10 sm:h-10', delay: 2, duration: 5 },
  { Icon: ScikitLearnLogo, top: '75%', left: '85%', size: 'w-14 h-14 sm:w-20 sm:h-20', delay: 0.5, duration: 8 },
  { Icon: MatplotlibLogo, top: '40%', left: '90%', size: 'w-12 h-12 sm:w-16 sm:h-16', delay: 1.5, duration: 6 },
  { Icon: TensorFlowLogo, top: '80%', left: '40%', size: 'w-16 h-16 sm:w-24 sm:h-24', delay: 2.5, duration: 9 },
  { Icon: PowerBILogo, top: '15%', left: '60%', size: 'w-10 h-10 sm:w-14 sm:h-14', delay: 0.8, duration: 6.5 },
  { Icon: MySqlLogo, top: '45%', left: '15%', size: 'w-12 h-12 sm:w-16 sm:h-16', delay: 1.2, duration: 7.5 },
  { Icon: MongoDBLogo, top: '90%', left: '70%', size: 'w-10 h-10 sm:w-14 sm:h-14', delay: 3, duration: 5.5 },
  { Icon: ExcelLogo, top: '10%', left: '35%', size: 'w-8 h-8 sm:w-12 sm:h-12', delay: 1.8, duration: 6 },
  
  // New Inner & Mid-Ring Logos
  { Icon: JavaScriptLogo, top: '45%', left: '45%', size: 'w-10 h-10 sm:w-12 sm:h-12', delay: 0.2, duration: 6.2 },
  { Icon: AWSLogo, top: '25%', left: '35%', size: 'w-12 h-12 sm:w-14 sm:h-14', delay: 1.5, duration: 7.2 },
  { Icon: DockerLogo, top: '65%', left: '45%', size: 'w-14 h-14 sm:w-16 sm:h-16', delay: 2.2, duration: 8.5 },
  { Icon: GitLogo, top: '85%', left: '15%', size: 'w-8 h-8 sm:w-12 sm:h-12', delay: 0.5, duration: 5.5 },
  { Icon: PyTorchLogo, top: '35%', left: '60%', size: 'w-16 h-16 sm:w-20 sm:h-20', delay: 1.7, duration: 9.5 },
  { Icon: PostgreSQLLogo, top: '55%', left: '75%', size: 'w-12 h-12 sm:w-16 sm:h-16', delay: 2.5, duration: 6.5 },
  { Icon: JupyterLogo, top: '75%', left: '25%', size: 'w-10 h-10 sm:w-14 sm:h-14', delay: 1.2, duration: 5.8 },
  { Icon: VSCodeLogo, top: '15%', left: '85%', size: 'w-14 h-14 sm:w-18 sm:h-18', delay: 3.0, duration: 7.8 },
  { Icon: KaggleLogo, top: '50%', left: '90%', size: 'w-10 h-10 sm:w-12 sm:h-12', delay: 0.8, duration: 6.8 },
];

const Home = () => {
  const [copied, setCopied] = useState(false);
  const email = "romanpandey836@gmail.com";
  const whatsappNumber = "+917521946073";

  const { data: githubData } = useSWR(
    "https://api.github.com/users/Roman-pandey",
    fetcher,
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
      shouldRetryOnError: true,
      errorRetryCount: 3,
    },
  );

  function formatRepoCount(count) {
    if (count < 5) return count.toString();
    return `${Math.floor(count / 5) * 5}+`;
  }

  const githubRepos = githubData?.public_repos || 0;
  const displayRepos = formatRepoCount(githubRepos);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const handleEmailClick = (e) => {
    if (window.innerWidth <= 640) {
      window.location.href = `mailto:${email}`;
      e.preventDefault();
    } else {
      copyToClipboard();
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 py-20 lg:py-0 mt-7 sm:mt-0 md:mt-3 lg:mt-5 relative overflow-hidden">
        
        {/* Ambient Floating Glow 1 */}
        <motion.div
          className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none -z-10"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
            x: [0, 50, 0],
            y: [0, -50, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Ambient Floating Glow 2 */}
        <motion.div
          className="absolute -bottom-[10%] -right-[10%] w-[40vw] h-[40vw] rounded-full bg-purple-500/10 blur-[120px] pointer-events-none -z-10"
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.7, 0.3],
            x: [0, -50, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />

        {/* Floating Tech Icons */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden hidden sm:block">
          {floatingIcons.map((item, index) => (
            <motion.div
              key={index}
              className={`absolute opacity-20 sm:opacity-30 ${item.size}`}
              style={{ top: item.top, left: item.left }}
              animate={{
                y: [0, -40, 0],
                x: [0, 20, 0],
                rotate: [0, 15, -15, 0]
              }}
              transition={{
                duration: item.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: item.delay
              }}
            >
              <item.Icon />
            </motion.div>
          ))}
        </div>

      <div className="relative z-10 max-w-7xl w-full mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-20">
        
        {/* Text Section */}
        <div className="text-center lg:text-left flex-1 flex flex-col items-center lg:items-start">
          <motion.h1
            className="text-4xl sm:text-6xl md:text-8xl font-bold mb-4 sm:mb-6 relative tracking-tighter"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Roman Pandey
        </motion.h1>
        <motion.h1
          className="text-2xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6 relative tracking-tighter"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          I turn data into insights
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl md:text-2xl text-gray-400 mb-4 sm:mb-5 max-w-2xl mx-auto lg:mx-0 px-2 sm:px-4 lg:px-0"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Data Science student specializing in Data Analysis, Machine Learning, and Data Visualization using Python, Pandas, and NumPy.
        </motion.p>

        <motion.div
          className="flex flex-col items-center lg:items-start gap-4 sm:gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="flex justify-center lg:justify-start space-x-3 sm:space-x-4">
            <a
              href={cvPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="group px-4 sm:px-6 py-2.5 sm:py-3 bg-white border border-transparent text-black rounded-full text-sm sm:text-base font-bold hover:bg-blue-600 hover:text-white hover:shadow-[0_0_25px_rgba(37,99,235,0.5)] transition-all duration-300 flex items-center gap-2"
            >
              <FileDown className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" aria-hidden="true" />
              Download CV
            </a>
            <a
              href="#about"
              className="group px-4 sm:px-6 py-2.5 sm:py-3 bg-white/5 border border-white/10 text-gray-300 rounded-full text-sm sm:text-base font-medium hover:bg-white/10 hover:border-blue-500/30 hover:text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-all duration-300 flex items-center gap-2"
            >
              <User className="w-4 h-4 sm:w-5 sm:h-5 group-hover:text-blue-400 transition-colors" aria-hidden="true" />
              About Me
            </a>
          </div>

          <button
            onClick={handleEmailClick}
            className="group flex items-center gap-3 py-2.5 px-5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-blue-500/30 transition-all duration-300 cursor-copy sm:cursor-pointer"
            aria-label={`Email: ${email}`}
          >
            <Mail className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
            <span className="text-gray-300 group-hover:text-white transition-colors text-sm sm:text-base font-medium font-sans">
              {email}
            </span>
            <div className="ml-2 hidden sm:block">
              {copied ? (
                <Check className="w-4 h-4 text-green-500" aria-hidden="true" />
              ) : (
                <Copy
                  className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors"
                  aria-hidden="true"
                />
              )}
            </div>
          </button>
        </motion.div>

        <motion.div
          className="grid grid-cols-3 justify-items-center lg:justify-items-start gap-6 mt-8 sm:mt-12 max-w-xs sm:max-w-none mx-auto lg:mx-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.a
            href="https://github.com/Roman-pandey"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center group w-full"
            whileHover={{ y: -2 }}
            aria-label="Visit GitHub profile"
          >
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-blue-500/10 group-hover:border-blue-500/30 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all duration-300 mb-3 w-16 h-16 flex items-center justify-center mx-auto">
              <Github className="w-7 h-7 text-gray-400 group-hover:text-blue-400 group-hover:scale-110 transition-all duration-300" />
            </div>
            <motion.div
              className="flex flex-col items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <span className="text-base sm:text-lg font-semibold">
                {displayRepos}
              </span>
              <span className="text-xs sm:text-sm text-gray-400">
                GitHub Projects
              </span>
            </motion.div>
          </motion.a>

          <motion.a
            href="https://linkedin.com/in/roman-pandey90/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center group w-full"
            whileHover={{ y: -2 }}
            aria-label="Visit LinkedIn profile"
          >
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-blue-500/10 group-hover:border-blue-500/30 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all duration-300 mb-3 w-16 h-16 flex items-center justify-center mx-auto">
              <Linkedin className="w-7 h-7 text-gray-400 group-hover:text-blue-400 group-hover:scale-110 transition-all duration-300" />
            </div>
            <motion.div
              className="flex flex-col items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <span className="text-base sm:text-lg font-semibold">115</span>
              <span className="text-xs sm:text-sm text-gray-400">
                LinkedIn Followers
              </span>
            </motion.div>
          </motion.a>

          <motion.a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center group w-full"
            whileHover={{ y: -2 }}
            aria-label="Contact via WhatsApp"
          >
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-blue-500/10 group-hover:border-blue-500/30 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all duration-300 mb-3 w-16 h-16 flex items-center justify-center mx-auto">
              <MessageCircle className="w-7 h-7 text-gray-400 group-hover:text-blue-400 group-hover:scale-110 transition-all duration-300" />
            </div>
            <motion.div
              className="flex flex-col items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <span className="text-base sm:text-lg font-semibold">24x7</span>
              <span className="text-xs sm:text-sm text-gray-400">
                WhatsApp Me
              </span>
            </motion.div>
          </motion.a>
        </motion.div>
        </div>

        {/* Image Section */}
        <motion.div
          className="w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px] rounded-full overflow-hidden border-4 border-[var(--border-color)] shadow-2xl flex-shrink-0 group"
          initial={{ opacity: 0, scale: 0.5, y: 0 }}
          animate={{ opacity: 1, scale: 1, y: [-15, 15, -15] }}
          transition={{ 
            opacity: { duration: 0.5 },
            scale: { duration: 0.5 },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <img 
            src={profileImg} 
            alt="Roman Pandey" 
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-in-out group-hover:scale-110" 
          />
        </motion.div>
      </div>
      </section>

      {/* Other Sections */}
      <section id="about">
        <About />
      </section>
      <section id="education">
        <Education />
      </section>
      <section id="skills">
        <Skills />
      </section>
      <section id="experience">
        <Experience />
      </section>
      <section id="projects">
        <Projects />
      </section>
      <section id="certificates">
        <Certificates />
      </section>
      <section id="contact">
        <Contact />
      </section>
    </div>
  );
};

export default Home;
