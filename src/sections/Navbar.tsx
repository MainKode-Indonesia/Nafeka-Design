"use client";

import Button from "@/components/Button";
import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
    { label: "Beranda", href: "#hero" },
    { label: "Layanan", href: "#features" },
    { label: "Integrasi", href: "#integrations" },
    { label: "FAQ", href: "#faqs" },
];

interface NavbarProps {
    onOpenProjectModal: () => void;
}

export default function Navbar({ onOpenProjectModal }: NavbarProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="py-4 lg:py-6 fixed w-full top-0 z-40">
            <div className="container max-w-5xl">
                <div className="border border-white/15 bg-neutral-950/80 backdrop-blur-md md:rounded-full rounded-3xl">
                    <div className="flex items-center justify-between gap-8 px-4 md:px-5 py-2.5">
                        {/* Zone 1: Brand logo + wordmark */}
                        <a
                            href="#hero"
                            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-lg"
                        >
                            <img
                                src="/nafeka-logo.png"
                                alt="Logo Nafeka Design"
                                className="h-7 w-auto object-contain bg-transparent"
                            />
                            <span className="font-display font-bold text-base md:text-lg tracking-tight text-white">
                                Nafeka Design
                            </span>
                        </a>

                        {/* Zone 2: 4 single-line nav links */}
                        <nav
                            aria-label="Navigasi Utama"
                            className="hidden lg:flex items-center justify-center gap-7"
                        >
                            {navLinks.map((link) => (
                                <a
                                    href={link.href}
                                    key={link.label}
                                    className="text-sm font-medium text-neutral-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>

                        {/* Zone 3: 1 primary CTA + mobile menu toggle */}
                        <div className="flex items-center gap-3 shrink-0">
                            <Button
                                variant="primary"
                                size="sm"
                                className="hidden md:inline-flex"
                                onClick={onOpenProjectModal}
                            >
                                Mulai Proyek
                            </Button>
                            <button
                                type="button"
                                aria-label={
                                    isOpen ? "Tutup menu" : "Buka menu navigasi"
                                }
                                aria-expanded={isOpen}
                                onClick={() => setIsOpen((prev) => !prev)}
                                className="lg:hidden inline-flex size-10 items-center justify-center rounded-full text-neutral-200 hover:bg-white/10 transition-colors cursor-pointer"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="22"
                                    height="22"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <line
                                        x1="3"
                                        y1="12"
                                        x2="21"
                                        y2="12"
                                        className={twMerge(
                                            "origin-center transition-transform duration-200",
                                            isOpen && "rotate-45"
                                        )}
                                    />
                                    <line
                                        x1="3"
                                        y1="6"
                                        x2="21"
                                        y2="6"
                                        className={twMerge(
                                            "transition-opacity duration-200",
                                            isOpen && "opacity-0"
                                        )}
                                    />
                                    <line
                                        x1="3"
                                        y1="18"
                                        x2="21"
                                        y2="18"
                                        className={twMerge(
                                            "origin-center transition-transform duration-200",
                                            isOpen && "-rotate-45 -translate-y-1.5"
                                        )}
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <AnimatePresence>
                        {isOpen && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden lg:hidden border-t border-white/10"
                            >
                                <div className="flex flex-col items-center gap-3 py-5 px-4">
                                    {navLinks.map((link) => (
                                        <a
                                            href={link.href}
                                            key={link.label}
                                            onClick={() => setIsOpen(false)}
                                            className="w-full text-center py-2 text-sm font-medium text-neutral-200 hover:text-lime-400 transition-colors"
                                        >
                                            {link.label}
                                        </a>
                                    ))}
                                    <Button
                                        variant="primary"
                                        size="sm"
                                        className="w-full max-w-xs mt-1"
                                        onClick={() => {
                                            setIsOpen(false);
                                            onOpenProjectModal();
                                        }}
                                    >
                                        Mulai Proyek
                                    </Button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </header>
    );
}
