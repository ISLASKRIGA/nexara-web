"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Globe } from "lucide-react";

const services = [
    {
        icon: <Code2 className="w-8 h-8 text-blue-400" />,
        title: "Custom Software",
        description: "Tailor-made solutions engineered to fit your unique business processes perfectly.",
    },
    {
        icon: <Cpu className="w-8 h-8 text-purple-400" />,
        title: "AI Integration",
        description: "Automate complex workflows and unlock actionable insights with custom AI models.",
    },
    {
        icon: <Globe className="w-8 h-8 text-pink-400" />,
        title: "SaaS Development",
        description: "Scalable, multi-tenant cloud architectures built to serve millions of users.",
    },
];

export function Services() {
    return (
        <section id="services" className="py-24 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Expertise</h2>
                    <p className="text-neutral-400 max-w-2xl text-lg">
                        We leverage the latest technologies to build software that drives growth and efficiency.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-8 rounded-2xl bg-neutral-900/40 border border-white/5 hover:border-white/10 transition-colors group"
                        >
                            <div className="mb-6 p-4 rounded-xl bg-white/5 w-fit group-hover:bg-white/10 transition-colors">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-semibold mb-4 text-white group-hover:text-blue-400 transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-neutral-400 leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
