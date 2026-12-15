"use client";

import quantumLogo from "@/assets/images/quantum.svg";
import acmeLogo from "@/assets/images/acme-corp.svg";
import echoValleyLogo from "@/assets/images/echo-valley.svg";
import pulseLogo from "@/assets/images/pulse.svg";
import outsideLogo from "@/assets/images/outside.svg";
import apexLogo from "@/assets/images/apex.svg";
import celestialLogo from "@/assets/images/celestial.svg";
import twiceLogo from "@/assets/images/twice.svg";
import Image from "next/image";
import { Fragment } from "react";

const logos = [
    { name: "Quantum", image: quantumLogo },
    { name: "Acme Corp", image: acmeLogo },
    { name: "Echo Valley", image: echoValleyLogo },
    { name: "Pulse", image: pulseLogo },
    { name: "Outside", image: outsideLogo },
    { name: "Apex", image: apexLogo },
    { name: "Celestial", image: celestialLogo },
    { name: "Twice", image: twiceLogo },
];

export default function LogoTicker() {
    return (
        <section className="py-16 md:py-20 overflow-x-clip">
            <div className="container">
                <h2 className="text-center text-neutral-400 text-base md:text-lg font-medium">
                    Dipercaya oleh berbagai tim kreatif dan perusahaan berkembang
                </h2>
                <div className="flex overflow-hidden mt-10 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                    <div className="flex w-max flex-none gap-16 md:gap-24 pr-16 md:pr-24 animate-marquee hover:[animation-play-state:paused]">
                        {Array.from({ length: 2 }).map((_, i) => (
                            <Fragment key={i}>
                                {logos.map((logo) => (
                                    <Image
                                        key={`${logo.name}-${i}`}
                                        src={logo.image}
                                        alt={logo.name}
                                        className="w-auto h-9 md:h-11 shrink-0 opacity-80 hover:opacity-100 transition-opacity"
                                    />
                                ))}
                            </Fragment>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
