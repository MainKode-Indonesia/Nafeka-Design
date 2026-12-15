import type { IntegrationItem } from "@/sections/Integrations";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import { Fragment } from "react";

export default function IntegrationColumn(props: {
    integrations: IntegrationItem[];
    className?: string;
    reverse?: boolean;
}) {
    const { integrations, className, reverse } = props;

    return (
        <div className={twMerge("overflow-hidden h-full group", className)}>
            <div
                className={twMerge(
                    "flex flex-col gap-4 pb-4 group-hover:[animation-play-state:paused]",
                    reverse ? "animate-marquee-down" : "animate-marquee-up"
                )}
            >
                {Array.from({ length: 2 }).map((_, i) => (
                    <Fragment key={i}>
                        {integrations.map((integration) => (
                            <div
                                key={`${integration.name}-${i}`}
                                className="bg-neutral-900 border border-white/10 rounded-3xl p-6"
                            >
                                <div className="flex justify-center">
                                    <Image
                                        src={integration.icon}
                                        alt={integration.name}
                                        className="size-20"
                                    />
                                </div>
                                <h3 className="font-display text-2xl font-medium text-center mt-5">
                                    {integration.name}
                                </h3>
                                <p className="mt-2 text-center text-sm text-neutral-400 leading-relaxed">
                                    {integration.description}
                                </p>
                            </div>
                        ))}
                    </Fragment>
                ))}
            </div>
        </div>
    );
}
