"use client";

import { useState } from "react";
import Link from "next/link";
import { Landmark, ArrowRight, CheckCircle2, ChevronRight, User, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ApplyPage() {
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [formData, setFormData] = useState({
        legalName: "",
        ein: "",
        entityType: "C-Corporation",
        address: "",
        city: "",
        zip: "",
        firstName: "",
        lastName: "",
        ssnLast4: ""
    });

    const totalSteps = 4;

    const steps = [
        { title: "Business Identity", icon: <Landmark size={20} /> },
        { title: "Operational Footprint", icon: <MapPin size={20} /> },
        { title: "Controller Verification", icon: <User size={20} /> },
        { title: "Legal Review", icon: <CheckCircle2 size={20} /> }
    ];

    const nextStep = () => setStep(s => Math.min(s + 1, totalSteps));
    const prevStep = () => setStep(s => Math.max(s - 1, 1));

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            const response = await fetch('/api/v1/auth', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (response.ok) {
                setIsSuccess(true);
            }
        } catch (error) {
            console.error('Submission failed', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#040405] text-[#f4f4f5] font-sans flex flex-col">
            <header className="px-8 py-10 flex justify-between items-center max-w-7xl mx-auto w-full">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                        <Landmark className="text-black" size={20} />
                    </div>
                    <span className="text-xl font-bold tracking-tighter">PrivateBondMarchants</span>
                </Link>
                <div className="flex gap-2">
                    {steps.map((s, i) => (
                        <div
                            key={i}
                            className={`h-1.5 w-12 rounded-full transition-all duration-500 ${step > i ? "bg-blue-500" : "bg-zinc-800"}`}
                        />
                    ))}
                </div>
            </header>

            <main className="flex-1 flex items-center justify-center px-6 pb-24">
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-2xl bg-zinc-950 border border-zinc-900 rounded-3xl p-10 md:p-16 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[100px] -z-10" />

                    <AnimatePresence mode="wait">
                        {!isSuccess ? (
                            <>
                                {step === 1 && (
                                    <motion.div
                                        key="step1"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-8"
                                    >
                                        <div>
                                            <h1 className="text-3xl font-bold tracking-tighter mb-2">Institutional Application</h1>
                                            <p className="text-zinc-500">Step 1: Verify your US Business Identity</p>
                                        </div>
                                        <div className="space-y-6">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div>
                                                    <label className="block text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-2">Legal Business Name</label>
                                                    <input
                                                        type="text"
                                                        name="legalName"
                                                        value={formData.legalName}
                                                        onChange={handleInputChange}
                                                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                                                        placeholder="Acme Corp LLC"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-2">Employer ID (EIN)</label>
                                                    <input
                                                        type="text"
                                                        name="ein"
                                                        value={formData.ein}
                                                        onChange={handleInputChange}
                                                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                                                        placeholder="XX-XXXXXXX"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-2">Entity Type</label>
                                                <select
                                                    name="entityType"
                                                    value={formData.entityType}
                                                    onChange={handleInputChange}
                                                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors appearance-none"
                                                >
                                                    <option>C-Corporation</option>
                                                    <option>S-Corporation</option>
                                                    <option>LLC</option>
                                                    <option>Non-Profit</option>
                                                </select>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {step === 2 && (
                                    <motion.div
                                        key="step2"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-8"
                                    >
                                        <div>
                                            <h1 className="text-3xl font-bold tracking-tighter mb-2">Physical Operations</h1>
                                            <p className="text-zinc-500">Step 2: US Business HQ Address (No P.O. Boxes)</p>
                                        </div>
                                        <div className="space-y-6">
                                            <div>
                                                <label className="block text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-2">Physical Street Address</label>
                                                <input
                                                    type="text"
                                                    name="address"
                                                    value={formData.address}
                                                    onChange={handleInputChange}
                                                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                                                    placeholder="1210 Broadway"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-6">
                                                <div>
                                                    <label className="block text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-2">City</label>
                                                    <input
                                                        type="text"
                                                        name="city"
                                                        value={formData.city}
                                                        onChange={handleInputChange}
                                                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                                                        placeholder="New York"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-2">Zip Code</label>
                                                    <input
                                                        type="text"
                                                        name="zip"
                                                        value={formData.zip}
                                                        onChange={handleInputChange}
                                                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                                                        placeholder="10001"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {step === 3 && (
                                    <motion.div
                                        key="step3"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-8"
                                    >
                                        <div>
                                            <h1 className="text-3xl font-bold tracking-tighter mb-2">Controller Verification</h1>
                                            <p className="text-zinc-500">Step 3: Identity of individual opening the account</p>
                                        </div>
                                        <div className="space-y-6">
                                            <div className="grid grid-cols-2 gap-6">
                                                <div>
                                                    <label className="block text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-2">First Name</label>
                                                    <input
                                                        type="text"
                                                        name="firstName"
                                                        value={formData.firstName}
                                                        onChange={handleInputChange}
                                                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                                                        placeholder="John"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-2">Last Name</label>
                                                    <input
                                                        type="text"
                                                        name="lastName"
                                                        value={formData.lastName}
                                                        onChange={handleInputChange}
                                                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                                                        placeholder="Doe"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-2">Social Security Number (Last 4)</label>
                                                <input
                                                    type="password"
                                                    name="ssnLast4"
                                                    value={formData.ssnLast4}
                                                    onChange={handleInputChange}
                                                    maxLength={4}
                                                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                                                    placeholder="XXXX"
                                                />
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {step === 4 && (
                                    <motion.div
                                        key="step4"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-8 text-center"
                                    >
                                        <div className="flex justify-center mb-6">
                                            <div className="w-20 h-20 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                                                <Landmark size={40} className="text-blue-500" />
                                            </div>
                                        </div>
                                        <div>
                                            <h1 className="text-3xl font-bold tracking-tighter mb-2">Ready for Review.</h1>
                                            <p className="text-zinc-500">Step 4: Confirm institutional attestation</p>
                                        </div>
                                        <div className="text-left bg-zinc-900/50 p-6 rounded-xl border border-zinc-800 text-[10px] text-zinc-500 leading-relaxed">
                                            By clicking submit, I certify that I am authorized to open an account on behalf of the business entity listed above. I agree to the BSA/AML compliance standards and understand that PrivateBondMarchants will perform a identity verification check as required by US law.
                                        </div>
                                        <button
                                            onClick={handleSubmit}
                                            disabled={isSubmitting}
                                            className="w-full bg-white text-black font-bold py-4 rounded-lg hover:bg-zinc-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                        >
                                            {isSubmitting ? "Processing Application..." : "Submit Institutional Application"}
                                        </button>
                                    </motion.div>
                                )}
                            </>
                        ) : (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center space-y-8"
                            >
                                <div className="flex justify-center mb-6">
                                    <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                                        <CheckCircle2 size={40} className="text-emerald-500" />
                                    </div>
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold tracking-tighter mb-2">Application Received.</h1>
                                    <p className="text-zinc-500">A Treasury specialist will review your business identity within 24 hours.</p>
                                </div>
                                <Link
                                    href="/"
                                    className="inline-block bg-white text-black font-bold px-8 py-3 rounded-lg hover:bg-zinc-200 transition-all"
                                >
                                    Return to Home
                                </Link>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {!isSuccess && step < totalSteps && (
                        <div className="mt-12 flex justify-between items-center bg-zinc-900/30 p-4 -mx-10 -mb-10 md:-mx-16 md:-mb-16 border-t border-zinc-900">
                            <button
                                onClick={prevStep}
                                disabled={step === 1}
                                className={`text-xs font-bold uppercase tracking-widest transition-colors ${step === 1 ? "text-zinc-700" : "text-zinc-500 hover:text-white"}`}
                            >
                                Back
                            </button>
                            <button
                                onClick={nextStep}
                                className="flex items-center gap-2 bg-blue-500 text-white px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-blue-400 transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                            >
                                Continue <ChevronRight size={16} />
                            </button>
                        </div>
                    )}
                </motion.div>
            </main>
        </div>
    );
}
