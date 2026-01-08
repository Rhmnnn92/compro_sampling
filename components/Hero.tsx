import Link from 'next/link';

export function Hero() {
    return (
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-slate-900 text-white">
            {/* Background Gradient/Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 opacity-90" />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />

            {/* Decorative Glows */}
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20 animate-pulse" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-20 animate-pulse" />

            <div className="container relative z-10 px-6 text-center max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                    Innovation for the Greater Good
                </h1>
                <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                    Pioneering beauty and technology to empower every individual.
                    We are ParagonCorp, committed to creating a meaningful impact through continuous innovation.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        href="#brands"
                        className="px-8 py-4 rounded-full bg-white text-blue-950 font-semibold text-lg hover:bg-gray-100 transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-white/10"
                    >
                        Explore Our Brands
                    </Link>
                    <Link
                        href="#about"
                        className="px-8 py-4 rounded-full border border-white/30 bg-white/5 backdrop-blur-sm text-white font-semibold text-lg hover:bg-white/10 transition-transform hover:scale-105 active:scale-95"
                    >
                        Our Journey
                    </Link>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                </div>
            </div>
        </section>
    );
}
