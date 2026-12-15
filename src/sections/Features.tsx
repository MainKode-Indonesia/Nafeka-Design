import FeatureCard from "@/components/FeatureCard";
import Tag from "@/components/Tag";
import avatar1 from "@/assets/images/avatar-ashwin-santiago.jpg";
import avatar2 from "@/assets/images/avatar-florence-shaw.jpg";
import avatar3 from "@/assets/images/avatar-lula-meyers.jpg";
import avatar4 from "@/assets/images/avatar-owen-garcia.jpg";
import Image from "next/image";
import Avatar from "@/components/Avatar";
import respon from "@/assets/images/respon.jpg";

const capabilities = [
    "Revisi Terstruktur",
    "Update Progres Harian",
    "Konsultasi Langsung",
    "Siap Rilis & Terukur",
];

export default function Features() {
    return (
        <section id="features" className="py-24 scroll-mt-24">
            <div className="container">
                <div className="flex justify-center">
                    <Tag>02 · Layanan &amp; Keunggulan</Tag>
                </div>
                <h2 className="font-display text-4xl md:text-6xl font-semibold text-center mt-5 max-w-3xl mx-auto tracking-tight text-balance">
                    Di sinilah{" "}
                    <span className="text-lime-400">Kreativitas</span> bertemu{" "}
                    <span className="text-lime-400">Eksekusi Presisi.</span>
                </h2>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    <FeatureCard
                        title="Kolaborasi Langsung"
                        description="Diskusi langsung bersama tim desainer dan developer Nafeka Design untuk memantau setiap progres secara transparan."
                        className="group"
                    >
                        <div className="size-full flex items-center justify-center bg-neutral-950/60">
                            <Avatar className="z-40">
                                <Image
                                    src={avatar1}
                                    alt="Desainer Utama Nafeka Design"
                                    className="rounded-full object-cover size-full"
                                />
                            </Avatar>
                            <Avatar className="-ml-6 border-indigo-500 z-30">
                                <Image
                                    src={avatar2}
                                    alt="UI/UX Specialist Nafeka Design"
                                    className="rounded-full object-cover size-full"
                                />
                            </Avatar>
                            <Avatar className="-ml-6 border-amber-500 z-20">
                                <Image
                                    src={avatar3}
                                    alt="Brand Strategist Nafeka Design"
                                    className="rounded-full object-cover size-full"
                                />
                            </Avatar>
                            <Avatar className="-ml-6 border-transparent group-hover:border-lime-400 transition-colors">
                                <div className="relative size-full bg-neutral-800 rounded-full inline-flex items-center justify-center gap-1">
                                    <Image
                                        src={avatar4}
                                        alt="Frontend Engineer Nafeka Design"
                                        className="absolute inset-0 size-full rounded-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    />
                                    {Array.from({ length: 3 }).map((_, i) => (
                                        <span
                                            className="size-1.5 rounded-full bg-white inline-flex"
                                            key={i}
                                        />
                                    ))}
                                </div>
                            </Avatar>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Komunikasi Interaktif"
                        description="Feedback cepat tanpa miskomunikasi berlarut, memastikan hasil akhir sesuai dengan arah brand Anda."
                        className="group"
                    >
                        <div className="relative size-full flex items-center justify-center bg-neutral-950 px-4 overflow-hidden">
                            <video
                                src="/gif-incredible.mp4"
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="absolute inset-0 size-full object-cover opacity-35 group-hover:opacity-65 group-hover:scale-105 transition-all duration-500 pointer-events-none"
                            />
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-neutral-950/50 to-neutral-950/70"
                            />
                            <p className="relative z-10 font-display text-2xl sm:text-3xl font-bold text-white text-center leading-tight">
                                Komunikasi{" "}
                                <span className="text-lime-400">Kunci</span>{" "}
                                Hasil Terbaik
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Desain Responsif Modern"
                        description="Tampilan presisi dan cepat diakses dari layar ponsel, tablet, hingga desktop beresolusi tinggi."
                        className="md:col-span-2 lg:col-span-1 group"
                    >
                        <div className="size-full flex items-center justify-center overflow-hidden bg-neutral-950/60">
                            <Image
                                src={respon}
                                alt="Pratinjau Desain Responsif Multi-Perangkat"
                                className="size-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                            />
                        </div>
                    </FeatureCard>
                </div>

                <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto">
                    {capabilities.map((item) => (
                        <div
                            key={item}
                            className="border border-white/10 bg-neutral-900/60 rounded-2xl px-4 py-3 flex items-center justify-center gap-2.5 text-center"
                        >
                            <span
                                className="text-lime-400 text-sm shrink-0"
                                aria-hidden="true"
                            >
                                &#10038;
                            </span>
                            <span className="font-medium text-sm md:text-base text-neutral-200 whitespace-nowrap">
                                {item}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
