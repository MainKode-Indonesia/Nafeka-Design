import Tag from "@/components/Tag";
import figma from "@/assets/images/figma-logo.svg";
import notion from "@/assets/images/notion-logo.svg";
import slack from "@/assets/images/slack-logo.svg";
import relume from "@/assets/images/relume-logo.svg";
import framer from "@/assets/images/framer-logo.svg";
import github from "@/assets/images/github-logo.svg";
import IntegrationColumn from "@/components/IntegrationComponents";

const integrations = [
    {
        name: "Figma",
        icon: figma,
        description:
            "Perancangan desain antarmuka UI/UX dan sistem desain kolaboratif secara real-time.",
    },
    {
        name: "Notion",
        icon: notion,
        description:
            "Dokumentasi brief, jadwal proyek, dan pelacakan progres kerja yang rapi.",
    },
    {
        name: "Slack",
        icon: slack,
        description:
            "Komunikasi cepat antara tim kreatif kami dan stakeholder bisnis Anda.",
    },
    {
        name: "Relume",
        icon: relume,
        description:
            "Penyusunan wireframe dan arsitektur informasi website secara terstruktur.",
    },
    {
        name: "Framer",
        icon: framer,
        description:
            "Prototipe interaktif dan animasi halus sebelum masuk ke tahap produksi.",
    },
    {
        name: "GitHub",
        icon: github,
        description:
            "Pengelolaan kode sumber website modern yang aman, bersih, dan terukur.",
    },
];

export type IntegrationItem = (typeof integrations)[number];

export default function Integrations() {
    return (
        <section id="integrations" className="py-24 overflow-hidden scroll-mt-24">
            <div className="container">
                <div className="grid lg:grid-cols-2 items-center gap-10 lg:gap-12">
                    <div>
                        <Tag>03 · Integrasi &amp; Alur Kerja</Tag>
                        <h2 className="font-display text-4xl md:text-6xl font-semibold mt-5 tracking-tight text-balance">
                            Terhubung dengan{" "}
                            <span className="text-lime-400">Alat Modern</span>{" "}
                            Tim Anda
                        </h2>
                        <p className="text-neutral-400 mt-4 text-base md:text-lg leading-relaxed max-w-xl">
                            Nafeka Design bekerja memakai standar alat desain
                            dan pengembangan industri terkini agar file mudah
                            diteruskan, dikelola, dan dikembangkan oleh tim Anda.
                        </p>
                    </div>
                    <div className="h-[420px] lg:h-[640px] grid md:grid-cols-2 gap-4 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]">
                        <IntegrationColumn integrations={integrations} />
                        <IntegrationColumn
                            integrations={[...integrations].reverse()}
                            reverse
                            className="hidden md:flex"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
