"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import Button from "@/components/Button";

interface ProjectModalProps {
    isOpen: boolean;
    initialEmail?: string;
    onClose: () => void;
}

const services = [
    "Desain Grafis & Branding",
    "UI/UX & Website",
    "Paket Lengkap Studio",
] as const;

export default function ProjectModal({
    isOpen,
    initialEmail = "",
    onClose,
}: ProjectModalProps) {
    const [name, setName] = useState("");
    const [customEmail, setCustomEmail] = useState<string | null>(null);
    const [selectedService, setSelectedService] = useState<string>(services[0]);
    const [brief, setBrief] = useState("");
    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const email = customEmail ?? initialEmail;

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, onClose]);

    const resetAndClose = () => {
        setSubmitted(false);
        setError("");
        setName("");
        setCustomEmail(null);
        setBrief("");
        onClose();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!name.trim()) {
            setError("Mohon masukkan nama atau nama brand Anda.");
            return;
        }
        if (!emailRegex.test(email.trim())) {
            setError("Mohon masukkan alamat email yang valid.");
            return;
        }
        if (!brief.trim()) {
            setError("Mohon tuliskan ringkasan singkat kebutuhan desain Anda.");
            return;
        }
        setError("");
        setSubmitted(true);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="project-modal-title"
                >
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
                        onClick={resetAndClose}
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 12 }}
                        transition={{ duration: 0.2 }}
                        className="relative z-10 w-full max-w-lg rounded-3xl border border-white/15 bg-neutral-900 p-6 md:p-8 shadow-2xl"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <p className="text-xs font-medium text-lime-400">
                                    Konsultasi Proyek · Nafeka Design
                                </p>
                                <h3
                                    id="project-modal-title"
                                    className="font-display text-2xl font-semibold text-white mt-1"
                                >
                                    {submitted
                                        ? "Brief Proyek Diterima"
                                        : "Mulai Proyek Bersama Kami"}
                                </h3>
                            </div>
                            <button
                                type="button"
                                onClick={resetAndClose}
                                aria-label="Tutup dialog"
                                className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 text-neutral-400 hover:border-white/25 hover:text-white transition-colors cursor-pointer"
                            >
                                <X className="size-4" />
                            </button>
                        </div>

                        {submitted ? (
                            <div className="mt-6 space-y-5">
                                <div className="rounded-2xl border border-lime-400/30 bg-lime-400/10 p-5 flex items-start gap-3">
                                    <CheckCircle2 className="size-6 text-lime-400 shrink-0 mt-0.5" />
                                    <div className="text-sm text-neutral-200 space-y-1">
                                        <p className="font-medium text-white">
                                            Terima kasih, {name}.
                                        </p>
                                        <p className="text-neutral-300">
                                            Tim Nafeka Design akan meninjau brief{" "}
                                            <span className="text-lime-400 font-medium">
                                                {selectedService}
                                            </span>{" "}
                                            dan menghubungi Anda melalui{" "}
                                            <span className="text-white font-medium">
                                                {email}
                                            </span>{" "}
                                            dalam 1x24 jam kerja.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex justify-end gap-3">
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        onClick={() => setSubmitted(false)}
                                    >
                                        Kirim Brief Lain
                                    </Button>
                                    <Button
                                        variant="primary"
                                        size="sm"
                                        onClick={resetAndClose}
                                    >
                                        Selesai
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                                <div>
                                    <span className="block text-xs font-medium text-neutral-400 mb-2">
                                        Pilih Layanan
                                    </span>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                        {services.map((service) => (
                                            <button
                                                key={service}
                                                type="button"
                                                onClick={() =>
                                                    setSelectedService(service)
                                                }
                                                className={`px-3 py-2.5 rounded-xl border text-xs font-medium text-left transition-colors cursor-pointer ${
                                                    selectedService === service
                                                        ? "border-lime-400 bg-lime-400/15 text-lime-300"
                                                        : "border-white/10 bg-neutral-950/60 text-neutral-300 hover:border-white/25"
                                                }`}
                                            >
                                                {service}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label
                                            htmlFor="project-name"
                                            className="block text-xs font-medium text-neutral-400 mb-1.5"
                                        >
                                            Nama / Brand
                                        </label>
                                        <input
                                            id="project-name"
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Contoh: PT Nusantara"
                                            className="w-full rounded-xl border border-white/15 bg-neutral-950 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-lime-400 focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="project-email"
                                            className="block text-xs font-medium text-neutral-400 mb-1.5"
                                        >
                                            Email Aktif
                                        </label>
                                        <input
                                            id="project-email"
                                            type="email"
                                            value={email}
                                            onChange={(e) => setCustomEmail(e.target.value)}
                                            placeholder="nama@perusahaan.com"
                                            className="w-full rounded-xl border border-white/15 bg-neutral-950 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-lime-400 focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="project-brief"
                                        className="block text-xs font-medium text-neutral-400 mb-1.5"
                                    >
                                        Ceritakan Kebutuhan Proyek
                                    </label>
                                    <textarea
                                        id="project-brief"
                                        rows={3}
                                        value={brief}
                                        onChange={(e) => setBrief(e.target.value)}
                                        placeholder="Jelaskan target waktu, referensi gaya, atau halaman yang dibutuhkan..."
                                        className="w-full rounded-xl border border-white/15 bg-neutral-950 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-lime-400 focus:outline-none resize-none"
                                    />
                                </div>

                                {error && (
                                    <p
                                        role="alert"
                                        className="text-xs font-medium text-red-400"
                                    >
                                        {error}
                                    </p>
                                )}

                                <div className="flex items-center justify-end gap-3 pt-2">
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        onClick={resetAndClose}
                                    >
                                        Batal
                                    </Button>
                                    <Button
                                        variant="primary"
                                        size="sm"
                                        type="submit"
                                    >
                                        Kirim Permintaan
                                    </Button>
                                </div>
                            </form>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
