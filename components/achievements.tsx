"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Award, Users, FileCheck } from "lucide-react"

export default function Achievements() {
  const volunteerWork = [
    {
      title: "Web Development Lead",
      organization: "Google Developers Group | Kenyatta University",
      period: "2024 – Present",
      responsibilities: [
        "Coordinated developer workshops, code labs, and peer mentoring",
        "Led technical sessions on web accessibility, AI tools, and open-source collaboration",
        "Delivered talks on AI in Africa, startup building, and programming for beginners"
      ]
    }
  ]

  const certifications = [
    {
      title: "Hack Together: AI Agents Hackathon",
      issuer: "Microsoft Americas Azure Team",
      date: "Jun 17, 2025",
      description: "Developed an AI-powered app using Azure services and modern frontend frameworks"
    }
  ]

  const affiliations = [
    {
      title: "Microsoft WINS Mentee - Women Inspiring & Naturing Students",
      organization: "Microsoft GMI",
      type: "Microsoft Global Mentorship Program"
    },
    {
      title: "Member",
      organization: "MLSA Kenyatta University",
      type: "Microsoft Learn Student Organization"
    }
  ]

  return (
    <section id="achievements" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black dark:text-white">
            Professional <span className="text-red-600">Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-red-600 mx-auto mb-6"></div>
          <p className="text-gray-600 dark:text-gray-400 max-w-3xl mx-auto text-lg">
            My volunteer work, certifications, and professional affiliations
          </p>
        </motion.div>

        <Tabs defaultValue="volunteer" className="mt-12">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="volunteer" className="flex items-center gap-2">
              <Users size={16} />
              Volunteer Work
            </TabsTrigger>
            <TabsTrigger value="certifications" className="flex items-center gap-2">
              <FileCheck size={16} />
              Certifications
            </TabsTrigger>
            <TabsTrigger value="affiliations" className="flex items-center gap-2">
              <Award size={16} />
              Affiliations
            </TabsTrigger>
          </TabsList>

          <TabsContent value="volunteer">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid gap-6"
            >
              {volunteerWork.map((work, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                      <CardTitle className="text-xl font-semibold text-black dark:text-white">
                        {work.title}
                      </CardTitle>
                      <Badge variant="outline" className="border-red-600 text-red-600 w-fit">
                        <Calendar size={12} className="mr-1" />
                        {work.period}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                      <MapPin size={16} />
                      <span>{work.organization}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {work.responsibilities.map((responsibility, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                          <span className="text-red-600 mt-1">●</span>
                          <span>{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="certifications">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid gap-6"
            >
              {certifications.map((cert, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                      <CardTitle className="text-xl font-semibold text-black dark:text-white">
                        {cert.title}
                      </CardTitle>
                      <Badge variant="outline" className="border-red-600 text-red-600 w-fit">
                        <Calendar size={12} className="mr-1" />
                        {cert.date}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                      <Award size={16} />
                      <span>Issued by {cert.issuer}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 dark:text-gray-300">{cert.description}</p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="affiliations">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {affiliations.map((affiliation, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-black dark:text-white flex items-center gap-2">
                      <Users size={20} />
                      {affiliation.title}
                    </CardTitle>
                    <div className="space-y-1">
                      <p className="text-gray-600 dark:text-gray-400">{affiliation.organization}</p>
                      <Badge variant="secondary" className="w-fit">
                        {affiliation.type}
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}