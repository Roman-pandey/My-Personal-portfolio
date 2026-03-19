import { Github, ExternalLink } from "lucide-react";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import project1 from "@/assets/projects_img/bhelpuriExpress.png";
import project3 from "@/assets/projects_img/air-quality-analysis.png";
import project4 from "@/assets/projects_img/ipl_dashboard.png";

const projects = [
  {
  title: "IPL Analysis Dashboard",
  description:
    "Interactive Power BI dashboard analyzing IPL ball-by-ball data with insights on team performance, head-to-head comparisons, batting and bowling analytics using advanced DAX.",
  image: project4,
  github: "https://github.com/Roman-pandey/IPL-PowerBI-Dashboard",
  live: "https://app.powerbi.com/groups/me/reports/9527edb6-0c8a-4fb2-bee5-39500ae97350/b0210112e1ffb4d03437?ctid=e14e73eb-5251-4388-8d67-8f9f2e2d5a46&experience=power-bi",
  tags: [
    "Power BI",
    "DAX",
    "Data Visualization",
    "Data Analytics",
    "Sports Analytics",
    "Dashboard",
    "SQL",
    "Python"
  ],
},
{
  title: "Air Quality Analysis (EDA)",
  description:
    "Exploratory Data Analysis project using Python to analyze air quality data. Includes data cleaning, trend analysis, and visualization of AQI levels and pollutants using libraries like Pandas, Matplotlib, and Seaborn.",
  image: project3,
  github: "https://github.com/Roman-pandey/air-quality-analysis",
  live: "https://github.com/Roman-pandey/air-quality-analysis",
  tags: [
    "Python",
    "Pandas",
    "Numpy",
    "Matplotlib",
    "EDA",
    "Data Visualization",
    "Data Analysis"
  ],
},
{
    title: "Bhelpuri Express",
    description:
      "BhelpuriExpress is a basic food ordering web application focused on a single item—bhelpuri. It provides a smooth interface for users to select quantity and place orders, demonstrating core frontend development and UI design skills.",
    image: project1,
    github: "https://github.com/Roman-pandey/bhelpuriexpress",
    live: "https://bhelpuriexpress.web.app/",
    tags: ["React.js", "Tailwind CSS", "TypeScript", "Firebase", "Responsive"],
  },
];

const Projects = () => {
  return (
    <div className="min-h-screen pt-20 px-4 max-w-6xl mx-auto pb-20">
      <ScrollAnimation direction="down">
        <h2 className="text-4xl font-bold mb-12 gradient-text">
          Featured Projects
        </h2>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ScrollAnimation key={project.title} direction={index % 2 === 0 ? 'left' : 'right'}>
            <div className="group bg-gradient-to-b from-gray-800/60 to-transparent rounded-2xl overflow-hidden backdrop-blur-xl h-full flex flex-col hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] hover:border-blue-500/30 transition-all duration-300 border border-white/5">
              <div className="relative overflow-hidden border-b border-white/10">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-3 gradient-text leading-tight">{project.title}</h3>
                <p className="text-gray-300 mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-full text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-6 mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors group/link"
                  >
                    <Github className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                    <span>Code</span>
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors group/link2"
                  >
                    <ExternalLink className="w-4 h-4 group-hover/link2:translate-x-1 group-hover/link2:-translate-y-1 transition-transform" />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
};

export default Projects;
