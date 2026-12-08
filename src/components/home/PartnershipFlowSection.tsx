"use client";

import Link from "next/link";
import {
    SlidersHorizontal,
    FileSignature,
    BookOpenCheck,
    BarChart3,
    ArrowRight,
} from "lucide-react";

const partnershipSteps = [
    {
        step: "01",
        title: "Choose a Format",
        description:
            "Meet with our academic team to align on goals and select the right structure—integrated skill hubs, add-on certifications, or specialized labs.",
        highlights: [
            "Leadership collaboration meeting",
            "Course & module selection",
            "NEP 2020 credit alignment",
        ],
        icon: SlidersHorizontal,
    },
    {
        step: "02",
        title: "Agree on Delivery",
        description:
            "Finalize batch schedules, faculty allocation, and commercial terms, followed by formal MOU signing and student orientation.",
        highlights: [
            "Dates, faculty & commercial sign-off",
            "Formal MOU execution",
            "Student induction & orientation",
        ],
        icon: FileSignature,
    },
    {
        step: "03",
        title: "Train and Assess",
        description:
            "Deliver structured, hands-on training with continuous attendance tracking, mentoring, and periodic skill assessments.",
        highlights: [
            "Structured program implementation",
            "Continuous progress monitoring",
            "Performance evaluation & feedback",
        ],
        icon: BookOpenCheck,
    },
    {
        step: "04",
        title: "Report Outcomes",
        description:
            "Share transparent cohort outcomes with college leadership, host certification ceremonies, and coordinate internships and placements.",
        highlights: [
            "Cohort outcome & feedback reports",
            "Certification & recognition ceremony",
            "Internship & placement coordination",
        ],
        icon: BarChart3,
    },
];

export function PartnershipFlowSection() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-3">
                        Simple Onboarding Flow
                    </p>
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">
                        How a Partnership Works
                    </h2>
                    <p className="text-slate-600 text-lg">
                        From initial alignment to measurable student outcomes in
                        four clear steps.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {partnershipSteps.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.step}
                                className="relative bg-slate-50 rounded-3xl border border-slate-100 p-8 hover:border-indigo-200 hover:bg-white hover:shadow-xl transition-all group"
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <div className="bg-indigo-600 p-3.5 rounded-2xl text-white">
                                        <Icon className="h-6 w-6" />
                                    </div>
                                    <span className="text-3xl font-extrabold text-slate-200 group-hover:text-indigo-200 transition-colors">
                                        {item.step}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-slate-900 mb-3">
                                    {item.title}
                                </h3>
                                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                                    {item.description}
                                </p>

                                <ul className="space-y-2 border-t border-slate-200/70 pt-5">
                                    {item.highlights.map((highlight) => (
                                        <li
                                            key={highlight}
                                            className="text-xs font-semibold text-slate-700 flex items-center gap-2"
                                        >
                                            <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 shrink-0" />
                                            {highlight}
                                        </li>
                                    ))}
                                </ul>

                                {idx < partnershipSteps.length - 1 && (
                                    <ArrowRight className="hidden lg:block h-5 w-5 text-indigo-300 absolute -right-6 top-1/2 -translate-y-1/2 z-10" />
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="mt-14 text-center">
                    <p className="text-sm text-slate-500 mb-4">
                        Looking for college-by-college impact numbers and our
                        full course catalog?
                    </p>
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 bg-indigo-600 text-white px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-indigo-700 transition-colors"
                    >
                        Request Partnership Brochure
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
