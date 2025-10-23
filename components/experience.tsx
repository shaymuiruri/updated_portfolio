"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Briefcase, Calendar, MapPin, GraduationCap } from "lucide-react"

export default function Experience() {
  const experiences = [
    {
      title: "Frontend Developer",
      company: "Caresync Bio",
      period: "August 2025 – Present",
      location: "Nigeria, Remote",
      type: "work",
      description: [
        "Developed a full-stack healthcare platform using TypeScript (TSX) to help users manage and transfer their medical records seamlessly between hospitals.",
        "Designed and implemented an intuitive and responsive user interface, ensuring a smooth experience across all devices.",
        "Enhanced data accessibility and patient mobility by enabling secure sharing of health documents for 1,000+ active users.",
      ],
    },
    {
      title: "Full Stack Development Tutor",
      company: "DirectEd Development",
      period: "May 2025 – July 2025",
      location: "Remote",
      type: "work",
      description: [
        "Supported student learning in Full Stack Web Development through practical instruction.",
        "Led JavaScript, Git, and Node.js workshops in a collaborative setting",
        "Designed and refined technical content and assessments",
        "Mentored 60+ students with individualized feedback and regular check-ins",
        "90% of mentees successfully built and deployed full-stack applications",
      ],
    },
    {
      title: "Software Developer Intern",
      company: "Dukatech Solutions",
      period: "Feb 2024 - May 2024",
      location: "Nairobi, Kenya",
      type: "work",
      description: [
        "Took part in developing a fintech application, employing full-stack development skills with React.js and Django Python.",
        "Worked on payment integration on a short video application, performing a successful STK push using Mpesa Daraja APIs.",
        "Worked as a tech team lead for a project, distributing roles, setting KPIs, and ensuring deadlines were met.",
        "Took part in pitching application products, achieving second place at Hult-prize and third place at Enactus Kenya.",
        "Led a team in organizing events and hackathons for the company and represented the company in various tech spaces.",
      ],
    },
    {
      title: "Freelance Software Consultant",
      company: "Various Organizations",
      period: "2023 – Present",
      location: "Kenya & Remote",
      type: "work",
      description: [
        "Delivered software solutions for different organizations",
        "Built scalable MVPs using Django, React, and REST APIs",
        "Conducted usability testing and A/B-driven improvements",
        "Deployed 5+ web platforms with 99.9% uptime on Vercel and Render",
      ],
    },
    {
      title: "Software Engineering Certificate - Front End Specialization",
      company: "Holberton School, ALX Program",
      period: "Mar 2023 - Mar 2024",
      location: "",
      type: "education",
      description: [],
    },
    {
      title: "BSc. Mathematics & Computer Science",
      company: "Kenyatta University",
      period: "Sep 2024 - Present",
      location: "Nairobi, Kenya",
      type: "education",
      description: [],
    },
  ]

  return (
    <section id="experience" className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black dark:text-white">
            My <span className="text-red-600">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 max-w-3xl mx-auto text-lg">
            My professional journey and educational background
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-red-200 dark:bg-red-900/30"></div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
              >
                <div className="md:w-1/2"></div>
                <div className="absolute left-0 md:left-1/2 transform -translate-y-1/2 md:-translate-x-1/2 w-6 h-6 rounded-full bg-red-600 z-10 flex items-center justify-center">
                  {exp.type === "work" ? (
                    <Briefcase className="h-3 w-3 text-white" />
                  ) : (
                    <GraduationCap className="h-3 w-3 text-white" />
                  )}
                </div>
                <div className="md:w-1/2 pl-10 md:pl-0 md:pr-8 md:pl-8">
                  <Card className="border-l-4 border-l-red-600 hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg text-black dark:text-white">{exp.title}</CardTitle>
                      <CardDescription className="text-gray-600 dark:text-gray-400 flex flex-col gap-1 text-sm">
                        <span className="flex items-center gap-1">
                          <Briefcase className="h-3 w-3 text-red-600" />
                          {exp.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-red-600" />
                          {exp.period}
                        </span>
                        {exp.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-red-600" />
                            {exp.location}
                          </span>
                        )}
                      </CardDescription>
                    </CardHeader>
                    {exp.description.length > 0 && (
                      <CardContent className="pt-0">
                        <ul className="list-disc pl-4 space-y-1 text-gray-600 dark:text-gray-400 text-sm">
                          {exp.description.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </CardContent>
                    )}
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

