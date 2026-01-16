"use client"

import { motion } from "framer-motion"
import { Target, Zap, TrendingUp } from "lucide-react"

const values = [
    {
        title: "WHY",
        description: "우리는 성과로 증명하는 AI-Native Fractional Executive Team입니다.",
        icon: Target,
        color: "bg-blue-500/10 text-blue-500",
    },
    {
        title: "HOW",
        description: "CSO/CTO 역할을 대신하는 AI 멀티 에이전트 플랫폼과 맞춤 전략을 제공합니다.",
        icon: Zap,
        color: "bg-yellow-500/10 text-yellow-500",
    },
    {
        title: "WHAT",
        description: "10시간 업무를 1시간으로 줄이고, 남은 시간으로 10배 성장을 위한 전략을 제공합니다.",
        icon: TrendingUp,
        color: "bg-green-500/10 text-green-500",
    },
]

export function About() {
    return (
        <section className="container mx-auto px-4 py-24 border-t border-border/50">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
                        About B:Essential
                    </h2>
                    <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                        단순한 컨설팅을 넘어, 인공지능 기술을 비즈니스 전략의 핵심으로 통합합니다.
                        우리는 기업의 성장을 가속화하기 위해 데이터 기반의 통찰력과 실행 가능한 전략을 제공하는
                        차세대 AI 파트너입니다.
                    </p>
                    <div className="space-y-6">
                        {values.map((value, index) => (
                            <div key={value.title} className="flex gap-4">
                                <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${value.color}`}>
                                    <value.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">{value.title}</h4>
                                    <p className="text-muted-foreground">{value.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="relative aspect-square lg:aspect-video rounded-2xl overflow-hidden border border-border/50 glass"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-primary/20" />
                    <div className="absolute inset-0 flex items-center justify-center p-8">
                        <div className="text-center">
                            <div className="text-6xl font-bold text-accent mb-4">10X</div>
                            <div className="text-xl font-medium text-muted-foreground">Growth Strategy</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
