"use client";

import type { LegalModalType } from "@/components/LegalModal";

interface FooterProps {
    onOpenLegalModal: (type: Exclude<LegalModalType, null>) => void;
}

const footerLinks: {
    type: Exclude<LegalModalType, null>;
    label: string;
}[] = [
    { type: "contact", label: "Kontak" },
    { type: "privacy", label: "Kebijakan Privasi" },
    { type: "terms", label: "Syarat & Ketentuan" },
];

export default function Footer({ onOpenLegalModal }: FooterProps) {
    return (
        <footer className="py-12 border-t border-white/10">
            <div className="container">
                <div className="flex flex-col items-center md:flex-row md:justify-between gap-6">
                    <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                        <a
                            href="#hero"
                            className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
                        >
                            <img
                                src="/nafeka-logo.png"
                                alt="Logo Nafeka Design"
                                className="h-8 w-auto object-contain bg-transparent"
                            />
                            <span className="font-display font-bold text-lg tracking-tight text-white">
                                Nafeka Design
                            </span>
                        </a>
                        <span className="text-xs text-neutral-500">
                            &copy; {new Date().getFullYear()} Nafeka Design.
                            Seluruh hak cipta dilindungi.
                        </span>
                    </div>

                    <nav
                        aria-label="Navigasi Footer"
                        className="flex flex-wrap items-center justify-center gap-6"
                    >
                        {footerLinks.map((link) => (
                            <button
                                key={link.type}
                                type="button"
                                onClick={() => onOpenLegalModal(link.type)}
                                className="text-neutral-400 hover:text-white text-sm transition-colors cursor-pointer whitespace-nowrap"
                            >
                                {link.label}
                            </button>
                        ))}
                    </nav>
                </div>
            </div>
        </footer>
    );
}
