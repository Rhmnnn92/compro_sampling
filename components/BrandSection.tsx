import Link from "next/link";
import { ArrowRight } from "lucide-react";

const brands = [
    { name: "Wardah", color: "from-blue-400 to-teal-300", description: "Inspiring beauty rooted in nature and purity." },
    { name: "Make Over", color: "from-gray-900 to-black", description: "Professional cosmetics for limitless expression." },
    { name: "Emina", color: "from-pink-300 to-rose-200", description: "Fun and playful beauty for the young at heart." },
    { name: "Kahf", color: "from-green-700 to-emerald-900", description: "Natural grooming essentials for men." },
    { name: "Labore", color: "from-blue-200 to-indigo-200", description: "The sensitive skin expert for tropical climates." },
    { name: "Biodef", color: "from-green-400 to-teal-500", description: "Antiseptic protection with natural ingredients." },
];

export function BrandSection() {
    return (
        <section id="brands" className="py-24 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-sm font-semibold text-blue-600 tracking-widest uppercase mb-3">Our Brands</h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                        Leading the Way in Beauty & Personal Care
                    </h3>
                    <p className="text-gray-600 text-lg">
                        Each of our brands carries a unique identity and purpose, delivering high-quality products that cater to diverse needs and aspirations.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {brands.map((brand) => (
                        <div
                            key={brand.name}
                            className="group relative h-80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-white"
                        >
                            {/* Gradient Background for Logo Area */}
                            <div className={`h-full w-full bg-gradient-to-br ${brand.color} opacity-10 group-hover:opacity-20 transition-opacity absolute inset-0`} />

                            <div className="relative h-full flex flex-col p-8 z-10">
                                <div className="flex-1 flex items-center justify-center">
                                    <h4 className={`text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${brand.color} tracking-tight`}>
                                        {brand.name}
                                    </h4>
                                </div>

                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <p className="text-slate-600 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                                        {brand.description}
                                    </p>
                                    <Link
                                        href="#"
                                        className="inline-flex items-center text-sm font-semibold text-slate-900 hover:gap-2 transition-all"
                                    >
                                        Discover {brand.name} <ArrowRight className="w-4 h-4 ml-1" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
