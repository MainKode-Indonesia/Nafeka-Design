"use client";

import Tag from "@/components/Tag";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { twMerge } from "tailwind-merge";

const faqs = [
    {
        question: "Apa saja layanan utama yang dikerjakan Nafeka Design?",
        answer: "Nafeka Design melayani pembuatan identitas merek dan logo, materi desain grafis untuk media sosial maupun cetak, desain UI/UX aplikasi, serta pengembangan website responsif berbasis teknologi web modern.",
    },
    {
        question: "Berapa lama estimasi pengerjaan satu proyek?",
        answer: "Untuk desain logo dan materi grafis rata-rata selesai dalam 3 hingga 7 hari kerja. Sementara untuk desain UI/UX dan pengembangan website kustom memakan waktu 2 hingga 4 minggu tergantung cakupan halaman dan fitur.",
    },
    {
        question: "Bagaimana sistem revisi dan komunikasi selama pengerjaan?",
        answer: "Setiap paket sudah termasuk sesi konsultasi awal dan revisi terstruktur. Anda dapat memberikan catatan langsung di Figma atau melalui kanal diskusi tim kami sehingga setiap perubahan tercatat rapi.",
    },
    {
        question: "Apakah klien mendapatkan file master dan hak kepemilikan penuh?",
        answer: "Ya. Setelah proyek selesai, Anda menerima seluruh file sumber yang dapat diedit (seperti SVG, PNG transparan resolusi tinggi, file Figma, atau repositori kode website) beserta hak penggunaan komersial penuh.",
    },
    {
        question: "Bagaimana cara memulai konsultasi proyek di Nafeka Design?",
        answer: "Klik tombol Mulai Proyek di bagian atas atau kirimkan email Anda melalui formulir konsultasi. Tim kami akan merespons maksimal dalam 1x24 jam kerja untuk menjadwalkan diskusi kebutuhan dan penawaran harga.",
    },
];

export default function Faqs() {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(0);

    return (
        <section id="faqs" className="py-24 scroll-mt-24">
            <div className="container">
                <div className="flex justify-center">
                    <Tag>04 · Pertanyaan Umum</Tag>
                </div>

                <h2 className="font-display text-4xl md:text-6xl font-semibold mt-5 text-center max-w-2xl mx-auto tracking-tight text-balance">
                    Ada Pertanyaan? Kami Punya{" "}
                    <span className="text-lime-400">Jawabannya.</span>
                </h2>

                <div className="mt-12 flex flex-col gap-4 max-w-2xl mx-auto">
                    {faqs.map((faq, faqIndex) => {
                        const isExpanded = selectedIndex === faqIndex;
                        return (
                            <div
                                key={faq.question}
                                className="bg-neutral-900 rounded-2xl border border-white/10 overflow-hidden"
                            >
                                <button
                                    type="button"
                                    aria-expanded={isExpanded}
                                    onClick={() =>
                                        setSelectedIndex(
                                            isExpanded ? null : faqIndex
                                        )
                                    }
                                    className="w-full flex justify-between items-center gap-4 p-6 text-left cursor-pointer hover:bg-white/[0.02] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-lime-400"
                                >
                                    <h3 className="font-display font-medium text-base md:text-lg text-white">
                                        {faq.question}
                                    </h3>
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
                                        className={twMerge(
                                            "text-lime-400 shrink-0 transition-transform duration-200",
                                            isExpanded && "rotate-45"
                                        )}
                                    >
                                        <line x1="12" y1="5" x2="12" y2="19" />
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                    </svg>
                                </button>
                                <AnimatePresence initial={false}>
                                    {isExpanded && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{
                                                height: "auto",
                                                opacity: 1,
                                            }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="px-6 pb-6 text-sm md:text-base text-neutral-400 leading-relaxed">
                                                {faq.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
