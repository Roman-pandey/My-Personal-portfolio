import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Code2, Briefcase, GraduationCap, Globe } from "lucide-react";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import profileImg from "@/assets/profile/profile.jpg";
import cvPdf from "@/assets/files/cv_pdf/RomanPandeyCV.pdf";

const About = () => {
  const achievements = [
  {
    icon: <Code2 className="w-6 h-6" />,
    title: "5+ Data Projects",
    description: "Completed data analysis and machine learning projects",
  },
  {
    icon: <Briefcase className="w-6 h-6" />,
    title: "Python & Data Tools",
    description: "Pandas, NumPy, Matplotlib, Seaborn, Power BI, Excel, Hadoop",
  },
  {
    icon: <GraduationCap className="w-6 h-6" />,
    title: "CGPA 6.86",
    description: "B.Tech Computer Science",
  },
];
const interests = [
  "Data Science",
  "Machine Learning",
  "Data Visualization",
  "Exploratory Data Analysis",
  "Artificial Intelligence",
  "Big Data Analytics",
];

  return (
    <div className="min-h-screen pt-20 px-4 max-w-4xl mx-auto pb-20">
      <ScrollAnimation>
        <motion.h2 className="text-4xl font-bold mb-8 gradient-text">
          About Me
        </motion.h2>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 gap-8">
        <ScrollAnimation>
          <div className="overflow-hidden rounded-2xl h-[420px]">
            <img
              src={profileImg}
              alt="Niladri Chatterjee"
              className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
            />
          </div>
        </ScrollAnimation>

        <ScrollAnimation className="space-y-6">
          <div className="space-y-4">
            <p className="text-gray-300 leading-relaxed">
            Hi! I'm Roman Pandey, a passionate Data Science student with a strong interest in data analysis, machine learning, and solving real-world problems using data. I enjoy transforming raw data into meaningful insights that help in better decision-making.
            </p>

            <p className="text-gray-300 leading-relaxed">
            I am currently pursuing my B.Tech in Computer Science, where I have developed a solid foundation in programming, statistics, and data analysis. During my academic journey, I have worked on various projects involving Python, data visualization, and exploratory data analysis.
            </p>

            <p className="text-gray-300 leading-relaxed">
            I specialize in tools and technologies such as Python, Pandas, NumPy, and data visualization libraries like Matplotlib and Seaborn. I am always eager to learn new technologies and apply data-driven approaches to solve complex problems.
            </p>
          </div>

        <ScrollAnimation>
            <div className="pt-4">
              <h3 className="text-2xl font-semibold mb-4 gradient-text">
                Quick Facts
              </h3>
              <ul className="list-none space-y-3">
                {[
                  "Based in Phagwara, Punjab, India",
                  "B.Tech in Computer Science",
                  "CGPA: 6.86",
                ].map((fact) => (
                  <motion.li
                    key={fact}
                    className="flex items-center space-x-2 text-gray-300"
                  >
                    <span className="w-2 h-2 bg-white rounded-full" />
                    <span>{fact}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </ScrollAnimation>

          <ScrollAnimation>
            <div className="flex justify-start space-x-4">
              <a
                href={cvPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition-colors"
              >
                Download CV
              </a>
              <Link
                to="/skills"
                className="px-6 py-3 bg-white/10 text-white rounded-full font-medium hover:bg-white/20 transition-colors"
              >
                My Skills
              </Link>
            </div>
          </ScrollAnimation>
        </ScrollAnimation>
      </div>

      <ScrollAnimation>
        <div className="mt-16">
          <h3 className="text-2xl font-semibold mb-8 gradient-text">
            Achievements
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <ScrollAnimation key={achievement.title}>
                <div className="bg-white/5 p-6 rounded-xl backdrop-blur-sm">
                  <div className="text-white mb-4">{achievement.icon}</div>
                  <h4 className="text-xl font-semibold mb-2">
                    {achievement.title}
                  </h4>
                  <p className="text-gray-400">{achievement.description}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </ScrollAnimation>

      <ScrollAnimation>
        <div className="mt-16">
          <h3 className="text-2xl font-semibold mb-8 gradient-text">
            Areas of Interest
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {interests.map((interest) => (
              <ScrollAnimation key={interest}>
                <div className="bg-white/5 p-4 rounded-xl backdrop-blur-sm flex items-center gap-3">
                  <Globe className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-300">{interest}</span>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </ScrollAnimation>
    </div>
  );
};

export default About;
