"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MapPin, X } from "lucide-react";
import Button from "@/components/Button";

export type LegalModalType = "contact" | "privacy" | "terms" | null;

interface LegalModalProps {
    type: LegalModalType;
    onClose: () => void;
    onOpenProject: () => void;
}

export default function LegalModal({
    type,
    onClose,
    onOpenProject,
}: LegalModalProps) {
    useEffect(() => {
        if (!type) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [type, onClose]);

    const titles: Record<Exclude<LegalModalType, null>, string> = {
        contact: "Hubungi Nafeka Design",
        privacy: "Kebijakan Privasi",
        terms: "Syarat & Ketentuan",
    };

    return (
        <AnimatePresence>
            {type && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="legal-modal-title"
                >
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 12 }}
                        transition={{ duration: 0.2 }}
                        className="relative z-10 w-full max-w-lg rounded-3xl border border-white/15 bg-neutral-900 p-6 md:p-8 shadow-2xl"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <h3
                                id="legal-modal-title"
                                className="font-display text-2xl font-semibold text-white"
                            >
                                {titles[type]}
                            </h3>
                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Tutup dialog"
                                className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 text-neutral-400 hover:border-white/25 hover:text-white transition-colors cursor-pointer"
                            >
                                <X className="size-4" />
                            </button>
                        </div>

                        <div className="mt-5 text-sm leading-relaxed text-neutral-300 space-y-4">
                            {type === "contact" && (
                                <>
                                    <p>
                                        Diskusikan kebutuhan desain grafis,
                                        identitas merek, maupun pengembangan
                                        website Anda bersama tim Nafeka Design.
                                    </p>
                                    <div className="space-y-3 rounded-2xl border border-white/10 bg-neutral-950/60 p-4">
                                        <div className="flex items-center gap-3">
                                            <Mail className="size-4 text-lime-400 shrink-0" />
                                            <span>halo@nafekadesign.com</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <MapPin className="size-4 text-lime-400 shrink-0" />
                                            <span>
                                                Nafeka Kreatif Nusantara ·
                                                Indonesia
                                            </span>
                                        </div>
                                    </div>
                                </>
                            )}
                            {type === "privacy" && (
                                <>
                                    <p>
                                        Nafeka Design menjaga kerahasiaan data
                                        kontak, materi merek, dan brief proyek
                                        yang Anda kirimkan melalui platform
                                        kami.
                                    </p>
                                    <p>
                                        Informasi email dan detail proyek hanya
                                        digunakan untuk keperluan komunikasi
                                        konsultasi, penawaran resmi, serta
                                        pelaksanaan proyek desain Anda.
                                    </p>
                                </>
                            )}
                            {type === "terms" && (
                                <>
                                    <p>
                                        Setiap proyek di Nafeka Design dimulai
                                        dengan kesepakatan ruang lingkup kerja,
                                        linimasa pengerjaan, serta tahapan
                                        revisi yang transparan.
                                    </p>
                                    <p>
                                        Setelah pelunasan akhir, seluruh file
                                        master dan hak penggunaan komersial
                                        hasil karya desain diserahkan penuh
                                        kepada klien.
                                    </p>
                                </>
                            )}
                        </div>

                        <div className="mt-6 flex justify-end gap-3">
                            {type === "contact" && (
                                <Button
                                    variant="primary"
                                    size="sm"
                                    onClick={() => {
                                        onClose();
                                        onOpenProject();
                                    }}
                                >
                                    Isi Brief Proyek
                                </Button>
                            )}
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={onClose}
                            >
                                Tutup
                            </Button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
