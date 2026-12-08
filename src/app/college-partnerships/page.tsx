"use client";

import { CollegeBenefits } from "@/components/home/CollegeBenefits";
import { PartnershipFlowSection } from "@/components/home/PartnershipFlowSection";

const partnersList = [
    { name: "Raheja College", type: "Integrated Skill Hub" },
    { name: "KBP College", type: "NSDC Skill Center" },
    { name: "St Andrew's College", type: "Add-on Certifications" },
    { name: "DMTIMS", type: "Management Specializations" },
    { name: "Patkar Verde College", type: "Persona Development" },
    { name: "Indira Gandhi College", type: "Tech Lab Partner" },
    { name: "Mithibai College", type: "Academic Partner" },
    { name: "Indira Institute (IIBM)", type: "Skills Partner" },
    { name: "SIES Sion West", type: "Workshop Partner" },
    { name: "KLE College", type: "Certification Partner" },
    { name: "JSM College", type: "Vocational Partner" },
    { name: "Vishwaniketan College", type: "Strategic Partner" },
];

export default function CollegePartnershipsPage() {
    return (
        <main className="min-h-screen">
            <div className="bg-indigo-600 text-white py-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
                <div className="container mx-auto px-4 text-center relative z-10">
                    <h1 className="text-5xl font-bold mb-6">
                        Institutional Excellence Unit
                    </h1>
                    <p className="text-xl text-indigo-100 max-w-2xl mx-auto leading-relaxed">
                        VocSkill&apos;s Higher Education division partners with
                        India&apos;s leading colleges to implement NEP
                        2020-compliant industry certifications.
                    </p>
                </div>
            </div>

            <CollegeBenefits />

            <PartnershipFlowSection />

            {/* Logo Cloud Section */}
            <section className="py-24 bg-slate-50 border-y border-slate-100">
                <div className="container mx-auto px-4">
                    <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-12">
                        Our Collaboration Network
                    </p>
                    <div className="flex flex-wrap justify-center gap-x-12 gap-y-10 items-center">
                        {partnersList.map((partner, i) => (
                            <div
                                key={i}
                                className="flex flex-col items-center gap-2 group"
                            >
                                <span className="text-sm font-bold text-slate-600 group-hover:text-indigo-600 transition-colors">
                                    {partner.name}
                                </span>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                                    {partner.type}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
