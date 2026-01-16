"use client"

import { motion } from "framer-motion"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Brain, MessageSquare, Users, FileText, ArrowRight } from "lucide-react"

const services = [
    {
        id: "research",
        title: "BE_Research",
        description: "Global Intelligence, Delivered Daily.",
        icon: Brain,
        badge: "Free",
        features: ["Daily Trend Analysis", "Auto-Crawling Engine", "Smart Tagging"],
        color: "text-blue-500",
    },
    {
        id: "interview",
        title: "BE_Interview",
        description: "From Vague Ideas to Concrete Business Models.",
        icon: MessageSquare,
        badge: "Lite",
        features: ["Persona Chatbot", "Socratic Questioning", "Auto-Drafting"],
        color: "text-green-500",
    },
    {
        id: "discuss",
        title: "BE_Discuss",
        description: "Secure War Room for R&D & Public Projects.",
        icon: Users,
        badge: "Pro",
        features: ["AI Moderator", "Multi-Agent Debate", "Encrypted Room"],
        color: "text-purple-500",
    },
    {
        id: "bizplan",
        title: "BE_Bizplan",
        description: "High-End Strategy by AI Experts.",
        icon: FileText,
        badge: "Premium",
        features: ["Expert Simulation", "High-Quality Output", "Pay-Per-Download"],
        color: "text-orange-500",
    },
]

export function ServiceGrid() {
    return (
        <section className="container mx-auto px-4 py-24">
            <div className="mb-12 text-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Core Services</h2>
                <p className="mt-4 text-muted-foreground">Everything you need to scale your business.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {services.map((service, index) => (
                    <motion.div
                        key={service.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <Card className="glass group relative h-full overflow-hidden border-border/50 transition-colors hover:border-accent/50">
                            <CardHeader>
                                <div className="mb-4 flex items-center justify-between">
                                    <service.icon className={`h-8 w-8 ${service.color}`} />
                                    <Badge variant="secondary" className="bg-background/50 backdrop-blur-sm">
                                        {service.badge}
                                    </Badge>
                                </div>
                                <CardTitle className="text-xl">{service.title}</CardTitle>
                                <CardDescription className="mt-2 line-clamp-2">
                                    {service.description}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ul className="list-inside list-disc space-y-2 text-sm text-muted-foreground">
                                    {service.features.map((feature) => (
                                        <li key={feature}>{feature}</li>
                                    ))}
                                </ul>
                            </CardContent>
                            <CardFooter>
                                <Button variant="ghost" className="w-full justify-between group-hover:text-accent">
                                    Learn More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </CardFooter>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
