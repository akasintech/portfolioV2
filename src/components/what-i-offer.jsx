// 'use client'
import { ChevronLeft, ChevronRight, Pen, PenTool } from "lucide-react";
import * as motion from "motion/react-client"
import {HrLeftLine} from "./hr-line"
import { TbDatabase } from "react-icons/tb";
export default function WhatIOffer() {
    return (
        <section style={{padding: '40px 0'}} className="flex flex-col gap-10 ">
            <div className="relative">
            <h1 className="text-3xl md:text-5xl font-bold mb-6 text-center">What I Offer</h1>
            <HrLeftLine className={'absolute left-0'}/>
            </div>
            <div style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))'}} className=" padding w-full h-full mt-20 gap-6 grid">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
            >
                <div style={{padding: '25px'}} className="bg-white/90 dark:bg-transparent border p-5 h-full flex flex-col hover:border-primary duration-500 transition-all gap-6 group">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center text-2xl border h-12 w-12 text-primary/50 group-hover:text-primary transition-all duration-500">
                            <ChevronLeft size={30} className="translate-x-1.5" />
                            <ChevronRight size={30} className="-translate-x-1.5" />
                        </div>
                        <h3 className="text-lg font-semibold mb-3 relative opacity-80 group-hover:opacity-100 duration-500 transition-all">Web Development <HrLeftLine className="absolute -bottom-2 w-0 group-hover:w-full transition-all duration-500"/> </h3>
                    </div>
                    <p className="text-sm opacity-50 group-hover:opacity-80 transition-all duration-500">
                        Responsive, interactive web applications or custom websites with modern technologies.
                    </p>

                </div>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", bounce: 0.25, duration: 1 }}
            >
                <div style={{padding: '25px'}} className="bg-white/90 dark:bg-transparent border p-5 h-full flex flex-col hover:border-primary duration-500 transition-all gap-6 group">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center text-2xl border h-12 w-12 text-primary/50 group-hover:text-primary transition-all duration-500">
                            <Pen size={30} />
                        </div>
                        <h3 className="text-lg font-semibold mb-3 relative opacity-80 group-hover:opacity-100 duration-500 transition-all">Technical Writer <HrLeftLine className="absolute -bottom-2 w-0 group-hover:w-full transition-all duration-500"/> </h3>
                    </div>
                    <p className="text-sm opacity-50 group-hover:opacity-80 transition-all duration-500">
                        Creating clear, concise technical documentations, articles, guides on AI web3 and other technologies.
                    </p>

                </div>
            </motion.div>
            
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", bounce: 0.25, duration: 1.5 }}
            >
                <div style={{padding: '25px'}} className="bg-white/90 dark:bg-transparent border p-5 h-full flex flex-col hover:border-primary duration-500 transition-all gap-6 group">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center text-2xl border h-12 w-12 text-primary/50 group-hover:text-primary transition-all duration-500">
                            <TbDatabase size={30} className="" />
                        </div>
                        <h3 className="text-lg font-semibold mb-3 relative opacity-80 group-hover:opacity-100 duration-500 transition-all">Technical Teaching <HrLeftLine className="absolute -bottom-2 w-0 group-hover:w-full transition-all duration-500"/> </h3>
                    </div>
                    <p className="text-sm opacity-50 group-hover:opacity-80 transition-all duration-500">
                        Workshops, tutorials, and mentorship in software development and related technologies, IRL or online classes.
                    </p>

                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", bounce: 0.25, duration: 1.5 }}
            >
                <div style={{padding: '25px'}} className="bg-white/90 dark:bg-transparent border p-5 h-full flex flex-col hover:border-primary duration-500 transition-all gap-6 group">
                    <div className="flex items-center gap-3 w-full">
                        <div className="flex flex-shrink-0 items-center justify-center text-2xl border h-12 w-12 text-primary/50 group-hover:text-primary transition-all duration-500">
                            <TbDatabase size={30} className="" />
                        </div>
                        <h3 className="text-lg font-semibold mb-3 relative opacity-80 group-hover:opacity-100 duration-500 transition-all">Community Management & Growth <HrLeftLine className="absolute -bottom-2 w-0 group-hover:w-full transition-all duration-500"/> </h3>
                    </div>
                    <p className="text-sm opacity-50 group-hover:opacity-80 transition-all duration-500">
                        Building and nurturing tech communities through engagement and events to foster growth and collaboration.
                    </p>

                </div>
            </motion.div>
        </div>
        </section>
    )
}