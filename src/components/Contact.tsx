"use client";

import { ArrowRight, Mail } from "lucide-react";

export function Contact() {
    return (
        <section id="contact" className="py-24 px-6 bg-neutral-900/20">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-medium mb-6">
                        <Mail size={12} />
                        <span>Get in Touch</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Build Something <br /> <span className="text-gradient-primary">Extraordinary</span></h2>
                    <p className="text-neutral-400 text-lg mb-8 max-w-md">
                        Ready to transform your business with custom software? detailed proposal within 24 hours.
                    </p>
                </div>

                <div className="p-8 rounded-3xl bg-neutral-900/80 border border-white/5 backdrop-blur-sm">
                    <form className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-neutral-300">Name</label>
                                <input type="text" className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:border-blue-500 outline-none transition-colors" placeholder="John Doe" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-neutral-300">Email</label>
                                <input type="email" className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:border-blue-500 outline-none transition-colors" placeholder="john@company.com" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-neutral-300">Project Type</label>
                            <select className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:border-blue-500 outline-none transition-colors text-neutral-400">
                                <option>Custom Development</option>
                                <option>AI Integration</option>
                                <option>SaaS Platform</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-neutral-300">Message</label>
                            <textarea rows={4} className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:border-blue-500 outline-none transition-colors" placeholder="Tell us about your project..." />
                        </div>
                        <button className="w-full py-4 bg-white text-black font-semibold rounded-lg hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2">
                            Send Request <ArrowRight size={18} />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
