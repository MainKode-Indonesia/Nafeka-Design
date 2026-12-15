"use client";

import Tag from "@/components/Tag";
import { useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

const text =
    "Banyak bisnis punya produk bagus, tapi kehilangan perhatian pelanggan karena tampilan visual dan website yang kurang meyakinkan.";
const words = text.split(" ");

export default function Introduction() {
    const scrollTarget = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: scrollTarget,
        offset: ["start 0.75", "end 0.85"],
    });

    const [currentWord, setCurrentWord] = useState(0);

    const wordIndexTransform = useTransform(
        scrollYProgress,
        [0, 1],
        [0, words.length]
    );

    useMotionValueEvent(wordIndexTransform, "change", (latest) => {
        setCurrentWord(Math.floor(latest));
    });

    return (
        <section ref={scrollTarget} className="py-20 lg:py-28">
            <div className="container">
                <div className="relative min-h-[75vh] md:min-h-[95vh]">
                    <div className="sticky top-28 md:top-32 lg:top-36">
                        <div className="flex justify-center">
                            <Tag>01 · Tentang Nafeka Design</Tag>
                        </div>
                        <div className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-center font-medium mt-8 max-w-5xl mx-auto leading-tight tracking-tight text-balance">
                            <span>Ubah Ide Bisnis Jadi Karya Nyata. </span>
                            <span>
                                {words.map((word, index) => (
                                    <span
                                        key={index}
                                        className={twMerge(
                                            "transition-colors duration-300 text-white/30",
                                            index < currentWord && "text-white"
                                        )}
                                    >
                                        {word}
                                        {index !== words.length - 1 && " "}
                                    </span>
                                ))}
                            </span>
                            <span className="text-lime-400 block mt-4">
                                Saatnya serahkan pada Nafeka Design.
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
