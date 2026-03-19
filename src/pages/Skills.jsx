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
      <ScrollAnimation direction="down">
        <h2 className="text-4xl font-bold mb-4 gradient-text">
          Technical Skills
        </h2>
      </ScrollAnimation>

      <ScrollAnimation direction="left">
        <p className="text-gray-400 mb-12 max-w-2xl">
          A comprehensive overview of my technical expertise and tools I work
          with
        </p>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skills.map((skillGroup, index) => (
          <ScrollAnimation key={skillGroup.category} direction={index % 2 === 0 ? 'right' : 'left'}>
            <div className="group bg-gradient-to-b from-gray-800/60 to-transparent p-6 rounded-2xl backdrop-blur-xl hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] hover:border-blue-500/30 transition-all duration-300 border border-white/5 h-full flex flex-col">
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner flex-shrink-0">
                  {skillGroup.icon}
                </div>
                <h3 className="text-xl font-bold gradient-text">{skillGroup.category}</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {skillGroup.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="bg-white/5 border border-white/5 px-4 py-3 rounded-xl flex items-center justify-center sm:justify-start gap-3 hover:bg-white/10 hover:border-blue-500/30 transition-all duration-300 group/skill"
                  >
                    <div className="text-gray-400 group-hover/skill:text-blue-400 transition-colors duration-300 flex-shrink-0">
                      {skill.icon}
                    </div>
                    <span className="font-medium text-sm text-gray-300 group-hover/skill:text-white transition-colors duration-300 truncate">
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
