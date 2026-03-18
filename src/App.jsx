import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Background3D from "./components/Background3D";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Loading from "./components/Loading";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Education = lazy(() => import("./pages/Education"));
const Experience = lazy(() => import("./pages/Experience"));
const Skills = lazy(() => import("./pages/Skills"));
const Projects = lazy(() => import("./pages/Projects"));
const Certificates = lazy(() => import("./pages/Certificates"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Per-page SEO metadata
const pageMeta = {
  "/": {
    title: "Roman Pandey - Data Analyst | Power BI, Python, SQL",
    description:
      "Roman Pandey — Data Analyst specializing in Power BI, Python, SQL, and Data Visualization. Building interactive dashboards and analytics projects.",
  },
  "/about": {
    title: "About - Roman Pandey | Data Analyst",
    description:
      "Learn about Roman Pandey — aspiring Data Analyst skilled in Power BI, Python, SQL, and data visualization with real-world analytics projects.",
  },
  "/projects": {
    title: "Projects - Roman Pandey | Data Analytics Portfolio",
    description:
      "Explore data analytics projects by Roman Pandey including IPL Analysis Dashboard and Air Quality Analysis using Power BI and Python.",
  },
  "/skills": {
    title: "Skills - Roman Pandey | Power BI, Python, SQL",
    description:
      "Technical skills of Roman Pandey — Power BI, DAX, Python, SQL, Data Analysis, Data Visualization, and dashboard development.",
  },
  "/experience": {
    title: "Experience - Roman Pandey | Data Analyst",
    description:
      "Professional experience and projects of Roman Pandey in data analytics, dashboard development, and data visualization.",
  },
  "/education": {
    title: "Education - Roman Pandey",
    description:
      "Educational background of Roman Pandey in computer science and data analytics.",
  },
  "/certificates": {
    title: "Certificates - Roman Pandey | Data Analytics",
    description:
      "Certifications and achievements of Roman Pandey in data analytics, Power BI, Python, and related technologies.",
  },
  "/contact": {
    title: "Contact - Roman Pandey | Data Analyst",
    description:
      "Get in touch with Roman Pandey for data analytics projects, internships, or job opportunities.",
  },
};

// Hook to update document title + meta description on route change
function SEOUpdater() {
  const location = useLocation();

  useEffect(() => {
    const meta = pageMeta[location.pathname] || {
      title: "Roman Pandey - Data Analyst",
      description:
        "Portfolio of Roman Pandey — Data Analyst specializing in Power BI, Python, SQL, and data visualization.",
    };

    document.title = meta.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute("content", meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", meta.description);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl)
      ogUrl.setAttribute(
        "content",
        `https://niladri1.vercel.app${location.pathname}`,
      );

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical)
      canonical.setAttribute(
        "href",
        `https://niladri1.vercel.app${location.pathname}`,
      );
  }, [location]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <SEOUpdater />
      <div className="min-h-screen flex flex-col">
        <Background3D />
        <Navbar />
        <main className="flex-grow">
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/education" element={<Education />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/certificates" element={<Certificates />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
