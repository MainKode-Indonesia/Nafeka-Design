"use client";

import { useState } from "react";
import Navbar from "@/sections/Navbar";
import Hero from "@/sections/Hero";
import LogoTicker from "@/sections/LogoTicker";
import Introduction from "@/sections/Introduction";
import Features from "@/sections/Features";
import Integrations from "@/sections/Integrations";
import Faqs from "@/sections/Faqs";
import CallToAction from "@/sections/CallToAction";
import Footer from "@/sections/Footer";
import ProjectModal from "@/components/ProjectModal";
import LegalModal, { type LegalModalType } from "@/components/LegalModal";

export default function LandingShell() {
    const [projectModalOpen, setProjectModalOpen] = useState(false);
    const [prefilledEmail, setPrefilledEmail] = useState("");
    const [legalModal, setLegalModal] = useState<LegalModalType>(null);

    const handleOpenProjectModal = (email?: string) => {
        if (typeof email === "string") {
            setPrefilledEmail(email);
        }
        setProjectModalOpen(true);
    };

    return (
        <>
            <Navbar onOpenProjectModal={() => handleOpenProjectModal()} />
            <main>
                <Hero onOpenProjectModal={handleOpenProjectModal} />
                <LogoTicker />
                <Introduction />
                <Features />
                <Integrations />
                <Faqs />
                <CallToAction
                    onOpenProjectModal={() => handleOpenProjectModal()}
                />
            </main>
            <Footer onOpenLegalModal={(type) => setLegalModal(type)} />

            <ProjectModal
                isOpen={projectModalOpen}
                initialEmail={prefilledEmail}
                onClose={() => setProjectModalOpen(false)}
            />
            <LegalModal
                type={legalModal}
                onClose={() => setLegalModal(null)}
                onOpenProject={() => handleOpenProjectModal()}
            />
        </>
    );
}
