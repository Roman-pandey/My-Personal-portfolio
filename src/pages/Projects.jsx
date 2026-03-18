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
      <ScrollAnimation>
        <h2 className="text-4xl font-bold mb-12 gradient-text">
          Featured Projects
        </h2>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ScrollAnimation key={project.title}>
            <div className="bg-gray-800/50 rounded-lg overflow-hidden backdrop-blur-sm h-full flex flex-col">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4 flex-grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-sm bg-purple-500/20 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>Code</span>
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live</span>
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
