import databaseIcon from "@/assets/skillsLogo/database.png";
import toolsIcon from "@/assets/skillsLogo/tools.png";
import programmingIcon from "@/assets/skillsLogo/programming.png";
import analysisIcon from "@/assets/skillsLogo/analysis.png";
import mlIcon from "@/assets/skillsLogo/machinelearning.png";
import osIcon from "@/assets/skillsLogo/operatingsystem.png";
import softSkillsIcon from "@/assets/skillsLogo/softskills.png";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import {
  JavaScriptLogo,
  CppLogo,
  MongoDBLogo,
  VSCodeLogo,
  GitLogo,
  VercelLogo,
  PythonLogo,
  AWSLogo,
  RenderLogo,
  WindowsLogo,
  UbuntuLogo,
  LinuxLogo,
  JavaLogo,
  NumpyLogo,
  PandasLogo,
  MatplotlibLogo,
  SeabornLogo,
  PowerBILogo,
  MySqlLogo,
 MacOSLogo,
 ExcelLogo,
 ScikitLearnLogo,
 PyTorchLogo,
 TensorFlowLogo,
 JupyterLogo,
 AnacondaLogo,
 GitHubLogo,
 DockerLogo,
 PostgreSQLLogo,
 FirebaseLogo,
 KaggleLogo,
 ProblemSolvingLogo,
 DebuggingLogo,
 TeamworkLogo,
} from "@/components/TechLogos";

const skills = [
  {
    category: "Programming Languages",
    icon: (
    <img
      src={programmingIcon}
      alt="Programming"
      className="w-8 h-8 object-contain"
    />
  ),
    items: [
      { name: "Python", icon: <PythonLogo /> },
      { name: "Java", icon: <JavaLogo /> },
      { name: "C++", icon: <CppLogo /> },
      { name: "JavaScript", icon: <JavaScriptLogo /> },
    ],
  },
  {
    category: "Data Analysis Libraries",
    icon: (
    <img
      src={analysisIcon}
      alt="Analysis"
      className="w-8 h-8 object-contain"
    />
  ),
    items: [
      { name: "NumPy", icon: <NumpyLogo /> },
      { name: "Pandas", icon: <PandasLogo /> },
      { name: "Matplotlib", icon: <MatplotlibLogo /> },
      { name: "Seaborn", icon: <SeabornLogo /> },
    ],
  },
  {
    category: "Machine Learning Libraries",
    icon: (
    <img
      src={mlIcon}
      alt="Machine Learning"
      className="w-8 h-8 object-contain"
    />
  ),
    items: [
      { name: "Scikit-learn", icon: <ScikitLearnLogo /> },
      { name: "PyTorch", icon: <PyTorchLogo /> },
      { name: "TensorFlow", icon: <TensorFlowLogo /> },
    ],
  },
  {
    category: "Databases & Cloud Storage",
    icon: (
    <img
      src={databaseIcon}
      alt="Database"
      className="w-8 h-8 object-contain"
    />
  ),
    items: [
      { name: "MongoDB", icon: <MongoDBLogo /> },
      { name: "MySql", icon: <MySqlLogo /> },
      { name: "PostgreSQL", icon: <PostgreSQLLogo /> },
      { name: "Firebase", icon: <FirebaseLogo /> },
      { name: "AWS", icon: <AWSLogo /> },
    ],
  },
  {
    category: "Version Control & DevOps",
    icon: <GitLogo />,
    items: [
      { name: "Git", icon: <GitLogo /> },
      { name: "GitHub", icon: <GitHubLogo /> },
      { name: "Docker", icon: <DockerLogo /> },
      { name: "Vercel", icon: <VercelLogo /> },
      { name: "Render", icon: <RenderLogo /> },
    ],
  },
  {
    category: "Tools & Platforms",
    icon: (
  <img
    src={toolsIcon}
    alt="Tools"
    className="w-8 h-8 object-contain"
  />
),
    items: [
      { name: "VS Code", icon: <VSCodeLogo /> },
      { name: "Jupyter", icon: <JupyterLogo /> },
      { name: "Anaconda", icon: <AnacondaLogo /> },
      { name: "Kaggle", icon: <KaggleLogo /> },
      { name: "Excel", icon: <ExcelLogo className="w-6 h-6" /> },
      { name: "Power BI", icon: <PowerBILogo /> },
      
    ],
  },
  {
    category: "Operating Systems",
    icon: (
    <img
      src={osIcon}
      alt="Operating Systems"
      className="w-8 h-8 object-contain"
    />
  ),
    items: [
      { name: "Windows", icon: <WindowsLogo className="w-9 h-9" /> },
      { name: "Ubuntu", icon: <UbuntuLogo className="w-9 h-" /> },
      { name: "Linux", icon: <LinuxLogo className="w-8 h-8" /> },
      { name: "MacOS", icon: <MacOSLogo className="w-8 h-8" /> },
    ],
  },
  {
  category: "Soft Skills",
  icon: (
    <img
      src={softSkillsIcon}
      alt="Soft Skills"
      className="w-8 h-8 object-contain"
    />
  ),
  items: [
    { name: "Debugging", icon: <DebuggingLogo /> },
    { name: "Problem Solving", icon: <ProblemSolvingLogo /> },
    { name: "Teamwork", icon: <TeamworkLogo /> },
  ],
}
];

const Skills = () => {
  return (
    <div className="min-h-screen pt-20 px-4 max-w-6xl mx-auto pb-20">
      <ScrollAnimation>
        <h2 className="text-4xl font-bold mb-4 gradient-text">
          Technical Skills
        </h2>
      </ScrollAnimation>

      <ScrollAnimation>
        <p className="text-gray-400 mb-12 max-w-2xl">
          A comprehensive overview of my technical expertise and tools I work
          with
        </p>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skills.map((skillGroup) => (
          <ScrollAnimation key={skillGroup.category}>
            <div className="bg-gray-800/50 p-6 rounded-lg backdrop-blur-sm hover:bg-gray-800/70 transition-all border border-white/5">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-white/10 rounded-lg">
                  {skillGroup.icon}
                </div>
                <h3 className="text-lg font-semibold">{skillGroup.category}</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {skillGroup.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="bg-gray-700/50 px-4 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-white/10 transition-all group"
                  >
                    <div className="text-gray-400 group-hover:text-white transition-colors">
                      {skill.icon}
                    </div>
                    <span className="text-gray-400 group-hover:text-white transition-colors text-sm">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
};

export default Skills;
