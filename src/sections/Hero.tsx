"use client";

import Image from "next/image";
import Button from "@/components/Button";
import design1 from "@/assets/images/design-example-1.png";
import design2 from "@/assets/images/design-example-2.png";
import { Pointer } from "@/components/Pointer";
import { motion } from "framer-motion";
import { useState } from "react";
import cursorToImage from "@/assets/images/cursor-you.svg";

interface HeroProps {
    onOpenProjectModal: (email?: string) => void;
}

export default function Hero({ onOpenProjectModal }: HeroProps) {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = email.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmed)) {
            setError("Masukkan alamat email yang valid untuk memulai.");
            return;
        }
        setError("");
        onOpenProjectModal(trimmed);
    };

    return (
        <section
            id="hero"
            className="pt-32 pb-20 md:pt-40 md:pb-28 overflow-x-clip"
            style={{
                cursor: `url(${cursorToImage.src}), auto`,
            }}
        >
            <div className="container relative max-w-6xl">
                {/* Floating Design Showcase Left */}
                <motion.div
                    drag
                    dragSnapToOrigin
                    whileDrag={{ scale: 1.04 }}
                    className="hidden lg:block absolute left-0 xl:-left-6 top-16 z-10 cursor-grab active:cursor-grabbing"
                >
                    <div className="animate-float-slow">
                        <Image
                            src={design1}
                            alt="Contoh Karya Desain Grafis Nafeka Design"
                            draggable={false}
                            className="w-44 xl:w-52 h-auto rounded-2xl border border-white/15 shadow-2xl"
                        />
                    </div>
                </motion.div>

                {/* Floating Pointer Left */}
                <div className="hidden lg:block absolute left-36 xl:left-40 top-80 z-20 pointer-events-none">
                    <div className="animate-float-pointer-a">
                        <Pointer name="Klien" />
                    </div>
                </div>

                {/* Floating Design Showcase Right */}
                <motion.div
                    drag
                    dragSnapToOrigin
                    whileDrag={{ scale: 1.04 }}
                    className="hidden lg:block absolute right-0 xl:-right-6 top-6 z-10 cursor-grab active:cursor-grabbing"
                >
                    <div className="animate-float-reverse">
                        <Image
                            src={design2}
                            alt="Contoh Antarmuka Web Nafeka Design"
                            draggable={false}
                            className="w-48 xl:w-56 h-auto rounded-2xl border border-white/15 shadow-2xl"
                        />
                    </div>
                </motion.div>

                {/* Floating Pointer Right */}
                <div className="hidden lg:block absolute right-40 xl:right-44 top-2 z-20 pointer-events-none">
                    <div className="animate-float-pointer-b">
                        <Pointer name="Tim Nafeka" color="red" />
                    </div>
                </div>

                {/* Centered Hero Copy */}
                <div className="relative z-10 max-w-2xl mx-auto">
                    <div className="flex justify-center">
                        <p className="text-sm font-medium text-lime-400 tracking-wide text-center">
                            Nafeka Design · Studio Desain Grafis &amp; Pengembangan Web
                        </p>
                    </div>

                    <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.08] tracking-tight text-center mt-5 text-balance">
                        Karya Visual Berkelas, Brand Makin Dikenal.
                    </h1>

                    <p className="text-center text-base md:text-lg text-neutral-400 mt-6 max-w-xl mx-auto leading-relaxed">
                        Nafeka Design merancang identitas merek, desain antarmuka
                        UI/UX, dan website modern yang dikerjakan langsung sesuai
                        karakter serta target bisnis Anda.
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="mt-8 max-w-lg mx-auto"
                    >
                        <div className="flex items-center border border-white/15 focus-within:border-lime-400/70 rounded-full p-1.5 bg-neutral-950/90 transition-colors">
                            <label htmlFor="hero-email" className="sr-only">
                                Email Anda
                            </label>
                            <input
                                id="hero-email"
                                type="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (error) setError("");
                                }}
                                placeholder="Masukkan email Anda..."
                                className="bg-transparent px-4 flex-1 min-w-0 text-sm md:text-base text-white placeholder:text-neutral-500 focus:outline-none"
                            />
                            <Button
                                variant="primary"
                                type="submit"
                                size="sm"
                            >
                                Konsultasi Gratis
                            </Button>
                        </div>
                        {error && (
                            <p
                                role="alert"
                                className="mt-2.5 text-center text-xs font-medium text-red-400"
                            >
                                {error}
                            </p>
                        )}
                    </form>

                    {/* Compact showcase thumbnails for tablet/mobile viewports */}
                    <div className="mt-10 grid grid-cols-2 gap-4 lg:hidden max-w-md mx-auto">
                        <div className="animate-float-slow">
                            <Image
                                src={design1}
                                alt="Contoh Karya Desain Grafis Nafeka Design"
                                className="w-full h-44 object-cover object-top rounded-2xl border border-white/15 shadow-xl"
                            />
                        </div>
                        <div className="animate-float-reverse">
                            <Image
                                src={design2}
                                alt="Contoh Antarmuka Web Nafeka Design"
                                className="w-full h-44 object-cover object-top rounded-2xl border border-white/15 shadow-xl"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
