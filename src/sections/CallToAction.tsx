"use client";

interface CallToActionProps {
    onOpenProjectModal: () => void;
}

export default function CallToAction({
    onOpenProjectModal,
}: CallToActionProps) {
    return (
        <section className="py-20 overflow-hidden">
            <button
                type="button"
                onClick={onOpenProjectModal}
                aria-label="Mulai konsultasi proyek bersama Nafeka Design"
                className="w-full block overflow-hidden text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
            >
                <div className="flex w-max flex-none animate-marquee-fast group-hover:[animation-play-state:paused]">
                    {Array.from({ length: 2 }).map((_, idx) => (
                        <div
                            key={idx}
                            className="flex flex-none pr-12 md:pr-16 gap-12 md:gap-16 font-display text-5xl sm:text-6xl md:text-8xl font-semibold tracking-tight whitespace-nowrap"
                        >
                            {Array.from({ length: 6 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="flex items-center gap-12 md:gap-16"
                                >
                                    <span
                                        className="text-lime-400"
                                        aria-hidden="true"
                                    >
                                        &#10038;
                                    </span>
                                    <span className="transition-colors duration-200 group-hover:text-lime-400">
                                        Mulai Proyek
                                    </span>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </button>
        </section>
    );
}
