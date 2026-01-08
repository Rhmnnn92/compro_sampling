export function About() {
    const values = [
        { title: "Ketuhanan (Faith in God)", desc: "We place faith at the center of everything we do." },
        { title: "Keteladanan (Role Model)", desc: "Leading by example with integrity and humility." },
        { title: "Kekeluargaan (Kinship)", desc: "Building strong bonds like a family." },
        { title: "Tanggung Jawab (Responsibility)", desc: "Owning our actions and their impact on society." },
        { title: "Fokus pada Pelanggan (Customer Focus)", desc: "Deeply understanding and serving our customers." },
        { title: "Inovasi (Innovation)", desc: "Constantly improving and creating new solutions." },
    ];

    return (
        <section id="about" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-start gap-16">
                    <div className="lg:w-1/2">
                        <div className="sticky top-24">
                            <h2 className="text-sm font-semibold text-blue-600 tracking-widest uppercase mb-3">About Us</h2>
                            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                                Driving Innovation <br /> Since 1985
                            </h3>
                            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                                ParagonCorp is one of the largest beauty market leaders in Indonesia. Starting as a home industry, we have grown into a giant cosmetic manufacturer that houses multiple leading brands.
                                Our journey is defined by a commitment to research, quality, and a profound desire to bring benefit to the world around us.
                            </p>
                            <div className="grid grid-cols-2 gap-8 mb-8">
                                <div>
                                    <p className="text-4xl font-bold text-blue-600">12,000+</p>
                                    <p className="text-slate-500 mt-1">Paragonians</p>
                                </div>
                                <div>
                                    <p className="text-4xl font-bold text-blue-600">35+</p>
                                    <p className="text-slate-500 mt-1">Distribution Centers</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:w-1/2">
                        <div className="bg-slate-50 p-8 md:p-12 rounded-3xl">
                            <h4 className="text-2xl font-bold text-slate-900 mb-8">Our Core Values</h4>
                            <div className="space-y-8">
                                {values.map((value, idx) => (
                                    <div key={idx} className="flex gap-4">
                                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold shrink-0">
                                            {idx + 1}
                                        </div>
                                        <div>
                                            <h5 className="text-xl font-semibold text-slate-900 mb-2">{value.title}</h5>
                                            <p className="text-gray-600">{value.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
