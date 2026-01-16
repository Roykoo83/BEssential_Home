"use client"

import { motion } from "framer-motion"
import { CheckCircle2, Circle, Clock } from "lucide-react"

const roadmap = [
    {
        month: "Month 1",
        title: "Foundation & The Brain",
        status: "In Progress",
        items: [
            { task: "Project Initialization & Design System", done: true },
            { task: "BE_Research (Crawler Engine)", done: false },
            { task: "Daily News Feed & Community UI", done: false },
        ],
    },
    {
        month: "Month 2",
        title: "The Builder (BE_Interview)",
        status: "Planned",
        items: [
            { task: "Chat Interface & Persona Setup", done: false },
            { task: "Doc Analysis & RAG System", done: false },
            { task: "Slidev Generation Pipeline", done: false },
        ],
    },
    {
        month: "Month 3",
        title: "The Strategist (Discuss & Bizplan)",
        status: "Planned",
        items: [
            { task: "Secure War Room & Multi-Agent", done: false },
            { task: "Bizplan Market & Simulation", done: false },
            { task: "Grand Launch", done: false },
        ],
    },
]

export function Roadmap() {
    return (
        <section className="container mx-auto px-4 py-24 border-t border-border/50">
            <div className="mb-16 text-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Development Roadmap</h2>
                <p className="mt-4 text-muted-foreground">Our journey to building the ultimate AI-Native Consulting Platform.</p>
            </div>

            <div className="relative max-w-4xl mx-auto">
                {/* Vertical Line */}
                <div className="absolute left-4 top-0 bottom-0 w-px bg-border md:left-1/2" />

                <div className="space-y-12">
                    {roadmap.map((phase, index) => (
                        <motion.div
                            key={phase.month}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                }`}
                        >
                            {/* Dot */}
                            <div className="absolute left-4 top-2 w-2 h-2 rounded-full bg-accent md:left-1/2 md:-ml-1" />

                            <div className="ml-12 md:ml-0 md:w-1/2 md:px-8">
                                <div className={`p-6 rounded-xl border border-border/50 glass ${phase.status === "In Progress" ? "border-accent/50 ring-1 ring-accent/20" : ""
                                    }`}>
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-sm font-bold text-accent uppercase tracking-wider">{phase.month}</span>
                                        {phase.status === "In Progress" ? (
                                            <span className="flex items-center gap-1 text-xs font-medium text-accent animate-pulse">
                                                <Clock className="w-3 h-3" /> In Progress
                                            </span>
                                        ) : null}
                                    </div>
                                    <h3 className="text-xl font-bold mb-4">{phase.title}</h3>
                                    <ul className="space-y-3">
                                        {phase.items.map((item, i) => (
                                            <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                                                {item.done ? (
                                                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                                                ) : (
                                                    <Circle className="w-4 h-4 text-border mt-0.5 shrink-0" />
                                                )}
                                                <span className={item.done ? "text-foreground/70" : ""}>{item.task}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
