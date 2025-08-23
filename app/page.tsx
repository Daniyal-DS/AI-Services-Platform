"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Video,
  Code,
  Smartphone,
  Bot,
  Star,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  X,
  Home,
  User,
  Briefcase,
  FileText,
} from "lucide-react"
import { useEffect, useState } from "react"
import { NavBar } from "@/components/ui/tubelight-navbar"

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0)
  const [scrollDirection, setScrollDirection] = useState("up")
  const [lastScrollY, setLastScrollY] = useState(0)
  const [isVisible, setIsVisible] = useState({})
  const [selectedService, setSelectedService] = useState(null)

  const navItems = [
    { name: "Home", url: "/", icon: Home },
    { name: "Services", url: "#services", icon: Briefcase },
    { name: "About", url: "/about", icon: User },
    { name: "Contact", url: "#contact", icon: FileText },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setScrollY(currentScrollY)

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setScrollDirection("down")
      } else {
        setScrollDirection("up")
      }
      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }))
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = document.querySelectorAll("[data-animate]")
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const services = [
    {
      icon: Bot,
      title: "AI Bots & Assistants",
      description:
        "Intelligent conversational AI solutions for customer support, business automation, and user engagement across multiple platforms.",
      features: [
        "Customer Support Chatbots",
        "WhatsApp Business Bots",
        "Telegram Role-based Bots",
        "Slack HR Assistant Bots",
        "Discord Community Manager Bots",
        "Appointment & Booking Assistants",
        "Lead Qualification Bots",
        "Voice AI Call Assistants",
        "Employee & HR Support Bots",
      ],
    },
    {
      icon: Code,
      title: "RAG Solutions",
      description:
        "Advanced Retrieval-Augmented Generation systems that provide intelligent document search and knowledge base assistance.",
      features: [
        "Company Knowledge Base Assistants",
        "Legal Document Q&A Systems",
        "Healthcare & Medical Research Assistants",
        "E-Learning Tutor & Course Q&A Bots",
        "Code Documentation Search Assistants",
        "Policy & Compliance Checkers",
        "Financial Report Analyzers",
        "Academic Paper Summarizers",
        "AI-Powered Document Search & Q&A",
      ],
    },
    {
      icon: Video,
      title: "AI + Automation",
      description:
        "Seamless integration of AI with workflow automation tools like n8n to streamline business processes and enhance productivity.",
      features: [
        "AI Email Auto-Responders & Summarizers",
        "Social Media Content Generation & Scheduling",
        "AI-based Sentiment Analysis for Customer Feedback",
        "AI-powered Ticket Routing Systems",
        "Automated Resume Screening & Shortlisting",
        "YouTube Transcript Summarizers",
        "CRM Data Enrichment with AI",
        "Multi-channel Marketing Workflows",
        "Intelligent Email Responders",
        "Customer Feedback & Analytics Automation",
      ],
    },
    {
      icon: Smartphone,
      title: "Specialized Industry AI",
      description:
        "Custom AI solutions tailored for specific industries, delivering targeted functionality and domain expertise.",
      features: [
        "Personalized Shopping Assistants (Retail & E-commerce)",
        "Financial Data & Report Analyzers (Banking & Finance)",
        "Legal Case Research Assistants (Law Firms)",
        "Real Estate Lead & Property Query Bots",
        "Healthcare Symptom Checker & Virtual Assistants",
        "Education-focused AI Tutors & Test Generators",
      ],
    },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director",
      content:
        "The AI chatbot solution exceeded our expectations. Customer engagement increased by 300% and response times improved dramatically.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Startup Founder",
      content:
        "AIxelence delivered a comprehensive RAG system that transformed how we handle customer inquiries. Incredible results!",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Content Creator",
      content: "The AI automation workflows have saved us countless hours. Our productivity has never been higher!",
      rating: 5,
    },
  ]

  const handleLearnMore = (service) => {
    setSelectedService(service)
  }

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Header */}
      <header
        className={`border-b bg-card/80 backdrop-blur-md sticky top-0 z-50 transition-all duration-500 px-4 py-3 ${
          scrollDirection === "down" ? "opacity-0 -translate-y-full" : "opacity-100 translate-y-0"
        }`}
      >
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          {/* Logo */}
          <div className="flex items-center space-x-2 animate-fade-in">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center transform hover:rotate-12 transition-transform duration-300 shadow-md">
              <Bot className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">AIxelence</span>
          </div>

          {/* Centered Tubelight Navigation */}
          <div className="flex-1 flex justify-center">
            <NavBar items={navItems} />
          </div>

          {/* Get Started Button */}
          <Button
            size="sm"
            className="bg-primary hover:bg-primary/90 transform hover:scale-105 transition-all duration-300 hover:shadow-lg"
          >
            Get Started
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 text-center bg-gradient-to-br from-background via-background to-muted/50 relative overflow-hidden">
        <div className="container mx-auto max-w-4xl relative z-10">
          <Badge variant="secondary" className="mb-4 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Advanced AI Solutions & Automation
          </Badge>
          <h1
            className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Transforming Business with
            <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent animate-gradient">
              {" "}
              Intelligent AI
            </span>
          </h1>
          <p
            className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            Expert AI solutions including intelligent chatbots, RAG systems, workflow automation, and specialized
            industry AI. Revolutionizing how businesses operate with cutting-edge artificial intelligence.
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 transform hover:scale-105 transition-all duration-300 hover:shadow-xl group"
            >
              View Our AI Solutions
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="transform hover:scale-105 transition-all duration-300 hover:shadow-lg bg-transparent"
            >
              Get Free Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4" data-animate>
        <div className="container mx-auto max-w-6xl">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${isVisible.services ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <Badge variant="secondary" className="mb-4">
              Our AI Services
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Comprehensive AI Solutions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From intelligent chatbots to advanced automation systems, we deliver cutting-edge AI solutions that
              transform how businesses operate and engage with customers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className={`group hover:shadow-2xl transition-all duration-500 border-border hover:border-primary/20 transform hover:-translate-y-2 hover:scale-105 relative overflow-hidden ${
                  isVisible.services ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <service.icon className="w-6 h-6 text-primary transition-all duration-300 group-hover:scale-110" />
                  </div>
                  <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative h-20 overflow-hidden mb-4">
                    <div className="absolute inset-0 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                      <div className="space-y-2">
                        {service.features.slice(0, 3).map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 overflow-hidden">
                      <div className="flex gap-2 animate-scroll-horizontal whitespace-nowrap">
                        {[...service.features, ...service.features].map((feature, featureIndex) => (
                          <span
                            key={featureIndex}
                            className="inline-block text-xs bg-primary/10 text-primary px-3 py-1 rounded-full flex-shrink-0"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    className="w-full group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300"
                    onClick={() => handleLearnMore(service)}
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-muted/30 relative overflow-hidden" data-animate>
        <div
          className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        />
        <div
          className={`container mx-auto max-w-4xl text-center relative z-10 transition-all duration-1000 ${isVisible.about ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge variant="secondary" className="mb-4">
            About AIxelence
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            AI Experts Delivering Intelligent Solutions
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            With extensive experience in artificial intelligence, machine learning, and automation technologies, our
            team specializes in creating intelligent solutions that revolutionize business operations. We combine
            cutting-edge AI with practical implementation to deliver measurable results.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              { number: "200+", label: "AI Solutions Deployed" },
              { number: "99%", label: "Client Satisfaction" },
              { number: "24/7", label: "AI Support Available" },
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-3xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4" data-animate>
        <div className="container mx-auto max-w-6xl">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${isVisible.testimonials ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <Badge variant="secondary" className="mb-4">
              Client Success Stories
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What Our Clients Say</h2>
            <p className="text-lg text-muted-foreground">
              Real results from businesses transformed by our AI solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className={`border-border hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 hover:scale-105 ${
                  isVisible.testimonials ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-primary text-primary hover:scale-125 transition-transform duration-200"
                        style={{ animationDelay: `${i * 0.1}s` }}
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 leading-relaxed">"{testimonial.content}"</p>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-muted/30" data-animate>
        <div
          className={`container mx-auto max-w-4xl transition-all duration-1000 ${isVisible.contact ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Get In Touch
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Ready to Transform with AI?</h2>
            <p className="text-lg text-muted-foreground">
              Let's discuss how our AI solutions can revolutionize your business. Contact us today for a free AI
              consultation.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { icon: Mail, title: "Email Us", info: "aixelence.creators@gmail.com" },
              { icon: Phone, title: "Call Us", info: "+923468558793" },
              { icon: MapPin, title: "Location", info: "Remote Worldwide" },
            ].map((contact, index) => (
              <div key={index} className="text-center group">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <contact.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{contact.title}</h3>
                <p className="text-muted-foreground">{contact.info}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 transform hover:scale-105 transition-all duration-300 hover:shadow-xl group"
            >
              Start Your AI Project
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Bot className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">AIxelence</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Advanced AI solutions and intelligent automation services delivering exceptional results worldwide.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">AI Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    AI Bots & Assistants
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    RAG Solutions
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    AI + Automation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Industry AI Solutions
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    AI Portfolio
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Success Stories
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Medium
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © 2024 AIxelence. All rights reserved. Pioneering the future with intelligent AI solutions.
            </p>
          </div>
        </div>
      </footer>

      {/* Modal for service details */}
      {selectedService && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto border border-border shadow-2xl">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <selectedService.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{selectedService.title}</h3>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setSelectedService(null)} className="hover:bg-muted">
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">{selectedService.description}</p>

              <h4 className="font-semibold text-foreground mb-4">Our Services:</h4>
              <div className="grid gap-3">
                {selectedService.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 bg-primary/5 rounded-lg border border-primary/10 hover:bg-primary/10 transition-colors duration-200"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span className="text-sm text-foreground font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-border">
                <Button className="w-full bg-primary hover:bg-primary/90">
                  Get Started with {selectedService.title}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes scroll-horizontal {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        
        .animate-scroll-horizontal {
          animation: scroll-horizontal 20s linear infinite;
        }
      `}</style>
    </div>
  )
}
