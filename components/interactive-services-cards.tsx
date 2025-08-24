"use client"

import type React from "react"
import { useState } from "react"
import {
  AnimatedCard,
  CardBody,
  CardTitle,
  CardDescription,
  GridLayer,
  type VisualProps,
  CardVisual,
} from "./ui/animated-card"

// 1. AI Bots Assistants Visual
const AIBotsVisual: React.FC<VisualProps> = ({
  mainColor = "#8b5cf6",
  secondaryColor = "#fbbf24",
  gridColor = "#80808020",
}) => {
  const [hovered, setHovered] = useState(false)

  return (
    <>
      <div
        className="absolute inset-0 z-20"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      />
      <div className="relative h-[200px] w-full overflow-hidden rounded-t-2xl flex items-center justify-center bg-gradient-to-br from-purple-50 to-amber-50 dark:from-purple-950/20 dark:to-amber-950/20">
        <div className="relative h-24 w-24 rounded-full bg-white/80 dark:bg-black/60 flex items-center justify-center shadow-lg">
          <span className="text-2xl">🤖</span>
        </div>

        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="absolute h-10 w-10 rounded-full bg-white/70 flex items-center justify-center transition-transform duration-700 backdrop-blur-sm shadow-md"
            style={{
              transform: hovered
                ? `rotate(${i * 90}deg) translate(100px) rotate(-${i * 90}deg)`
                : "rotate(0deg) translate(0) rotate(0deg)",
              transitionDelay: `${i * 150}ms`,
            }}
          >
            <span className="text-lg">{["💬", "📊", "⚡", "🔎"][i]}</span>
          </div>
        ))}

        <GridLayer color={gridColor} />
      </div>
    </>
  )
}

// 2. RAG Solutions Visual
const RAGVisual: React.FC<VisualProps> = ({
  mainColor = "#06b6d4",
  secondaryColor = "#8b5cf6",
  gridColor = "#80808020",
}) => {
  const [hovered, setHovered] = useState(false)
  return (
    <>
      <div
        className="absolute inset-0 z-20"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      />
      <div className="relative h-[200px] w-full overflow-hidden rounded-t-2xl bg-gradient-to-br from-cyan-50 to-purple-50 dark:from-cyan-950/20 dark:to-purple-950/20">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-72 h-6 ${i % 2 ? "bg-cyan-400/40" : "bg-purple-400/40"} rounded-md transition-all duration-700 shadow-sm`}
            style={{
              top: `${70 + i * 30}px`,
              left: hovered ? `${20 + i * 15}px` : "0px",
              transform: hovered ? "scaleX(1)" : "scaleX(0.6)",
              transitionDelay: `${i * 150}ms`,
            }}
          />
        ))}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white/80 dark:bg-black/60 rounded-full p-4 shadow-lg">
            <span className="text-2xl">📄</span>
          </div>
        </div>
        <GridLayer color={gridColor} />
      </div>
    </>
  )
}

// 3. AI + Automation Visual
const AutomationVisual: React.FC<VisualProps> = ({
  mainColor = "#f59e0b",
  secondaryColor = "#ef4444",
  gridColor = "#80808020",
}) => {
  const [hovered, setHovered] = useState(false)

  return (
    <>
      <div
        className="absolute inset-0 z-20"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      />
      <div className="relative h-[200px] w-full overflow-hidden rounded-t-2xl flex items-center justify-center bg-gradient-to-br from-amber-50 to-red-50 dark:from-amber-950/20 dark:to-red-950/20">
        <div
          className={`h-20 w-20 border-4 border-yellow-400 rounded-full flex items-center justify-center transition-transform duration-700 bg-white/80 dark:bg-black/60 shadow-lg ${hovered ? "rotate-180" : "rotate-0"}`}
        >
          <span className="text-2xl">⚙️</span>
        </div>
        <GridLayer color={gridColor} />
      </div>
    </>
  )
}

// 4. Specialized Industry AI Visual
const IndustryAIVisual: React.FC<VisualProps> = ({
  mainColor = "#10b981",
  secondaryColor = "#3b82f6",
  gridColor = "#80808020",
}) => {
  const [hovered, setHovered] = useState(false)

  const industries = ["🏥", "🏭", "🏦", "🚗"]

  return (
    <>
      <div
        className="absolute inset-0 z-20"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      />
      <div className="relative h-[200px] w-full overflow-hidden rounded-t-2xl flex items-center justify-center bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-emerald-950/20 dark:to-blue-950/20">
        <div className="relative h-24 w-24 rounded-full bg-white/80 dark:bg-black/60 flex items-center justify-center shadow-lg">
          <span className="text-2xl">🤝</span>
        </div>
        {industries.map((icon, i) => (
          <div
            key={i}
            className="absolute flex items-center justify-center h-12 w-12 rounded-full bg-white/70 backdrop-blur-sm transition-transform duration-700 shadow-md"
            style={{
              transform: hovered
                ? `rotate(${i * 90}deg) translate(120px) rotate(-${i * 90}deg)`
                : "rotate(0deg) translate(0)",
              transitionDelay: `${i * 150}ms`,
            }}
          >
            <span className="text-xl">{icon}</span>
          </div>
        ))}
        <GridLayer color={gridColor} />
      </div>
    </>
  )
}

// Main Component
export default function InteractiveServicesCards() {
  const cards = [
    {
      visual: <AIBotsVisual />,
      title: "AI Bots & Assistants",
      description:
        "Intelligent conversational AI solutions for customer support, business automation, and user engagement across multiple platforms.",
    },
    {
      visual: <RAGVisual />,
      title: "RAG Solutions",
      description:
        "Retrieval-Augmented Generation systems that combine your knowledge base with AI to provide accurate, contextual responses.",
    },
    {
      visual: <AutomationVisual />,
      title: "AI + Automation",
      description:
        "Streamline workflows with intelligent automation that learns, adapts, and optimizes your business processes.",
    },
    {
      visual: <IndustryAIVisual />,
      title: "Industry-Specific AI",
      description:
        "Tailored AI solutions for healthcare, finance, manufacturing, and retail with specialized models and compliance.",
    },
  ]

  return (
    <div className="w-full">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8 place-items-center">
          {cards.map((card, index) => (
            <AnimatedCard key={index} className="w-full max-w-md">
              <CardVisual>{card.visual}</CardVisual>
              <CardBody>
                <CardTitle>{card.title}</CardTitle>
                <CardDescription>{card.description}</CardDescription>
              </CardBody>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </div>
  )
}
