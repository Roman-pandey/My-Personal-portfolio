import { motion } from 'framer-motion'
import { GraduationCap, Calendar, MapPin, BookOpen, Award, FileText, ExternalLink } from 'lucide-react'
import { ScrollAnimation } from '@/components/ScrollAnimation'
import collegeImg from '@/assets/education/college_img.jpg'
import schoolImg from '@/assets/education/school_img.jpg'
import bTechPdf from '@/assets/files/education_pdf/B Tech.pdf'
import hsMarkSheetPdf from '@/assets/files/education_pdf/HS MARK SHEET.pdf'

const Education = () => {
  const educationData = [
    {
  school: 'Lovely Professional University',
  location: 'Phagwara, Punjab, India',
  duration: '2023 - 2027',
  degree: 'B.Tech (Computer Science and Engineering)',
  grade: 'CGPA: 6.86',
  image: collegeImg,
  resultUrl: bTechPdf,
  coursework: [
    'Python',
    'Java',
    'C++',
    'Data Structures',
    'Machine Learning',
    'Data Science',
    'Database Management Systems',
    'Operating Systems',
    'Computer Networks',
    'Artificial Intelligence'
  ],
  description:
    'Currently pursuing my B.Tech in Computer Science at Lovely Professional University. My academic journey focuses on data science, machine learning, and data analysis, where I work on projects involving Python, data visualization, and exploratory data analysis.'
},
    {
  school: 'Government Inter College',
  location: 'Hamirpur, Utter Pradesh, India',
  duration: '2021 - 2023',
  degree: 'Higher Secondary (12th)',
  grade: 'Percentage: 75%',
  image: schoolImg,
  resultUrl: hsMarkSheetPdf,
  subjects: [
    'Hindi',
    'English',
    'Physics',
    'Chemistry',
    'Mathematics',
  ],
  description:
    'Completed my higher secondary education with a focus on science and mathematics. This phase strengthened my analytical thinking and sparked my interest in computer science and technology.'
}
  ]

  return (
    <div className="min-h-screen pt-20 px-4 max-w-6xl mx-auto pb-20">
      <ScrollAnimation>
        <motion.div
          className="flex items-center gap-3 mb-12"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <GraduationCap className="w-8 h-8" />
          <h2 className="text-4xl font-bold gradient-text">Education</h2>
        </motion.div>
      </ScrollAnimation>

      <div className="space-y-12">
        {educationData.map((edu, index) => (
          <ScrollAnimation key={edu.school} direction={index % 2 === 0 ? "right" : "left"} delay={index * 0.2}>
            <div
              className="group relative bg-gradient-to-b from-gray-800/60 to-transparent rounded-2xl overflow-hidden backdrop-blur-xl hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] hover:border-blue-500/30 transition-all duration-300 border border-white/5"
            >
              <div className="absolute top-0 right-0 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-bl-xl flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-300" />
                <span className="text-gray-300">{edu.duration}</span>
              </div>

              <div className="grid md:grid-cols-[350px,1fr]">
                {/* Left Column - Image */}
                <div className="relative h-96 md:h-full overflow-hidden border-r border-white/5">
                  <img
                    src={edu.image}
                    alt={edu.school}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 gradient-text">{edu.school}</h3>
                      <div className="flex items-center gap-2 text-gray-300 mb-1">
                        <MapPin className="w-4 h-4" />
                        <span>{edu.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-300">
                        <Award className="w-4 h-4" />
                        <span>{edu.grade}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <BookOpen className="w-5 h-5 text-gray-400" />
                    <h4 className="text-lg font-semibold">{edu.degree}</h4>
                  </div>

                  <div className="flex items-start gap-2 text-gray-300 mb-6">
                    <FileText className="w-5 h-5 mt-1 flex-shrink-0" />
                    <p className="text-sm leading-relaxed">{edu.description}</p>
                  </div>

                  {edu.coursework && (
                    <div className="mb-6">
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <span key={course} className="px-3 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-full text-gray-300">
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {edu.subjects && (
                    <div className="mb-6">
                      <div className="flex flex-wrap gap-2">
                        {edu.subjects.map((subject) => (
                          <span key={subject} className="px-3 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-full text-gray-300">
                            {subject}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* <motion.a
                    href={edu.resultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-white/10 hover:bg-white/20 rounded-lg transition-all text-sm font-medium"
                    whileHover={{ scale: 1.02 }}
                  >
                    View Result
                    <ExternalLink className="w-4 h-4" />
                  </motion.a> */}
                </div>
              </div>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  )
}

export default Education
