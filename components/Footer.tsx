import Link from 'next/link';

export function Footer() {
    return (
        <footer className="bg-slate-900 text-white py-16">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="md:col-span-2">
                        <h2 className="text-2xl font-bold tracking-tight mb-6">PARAGON<span className="font-light">CORP</span></h2>
                        <p className="text-gray-400 max-w-sm mb-6">
                            Empowering Indonesia through beauty and technology. Join us in creating a meaningful impact for the future.
                        </p>
                        <div className="flex space-x-4">
                            {/* Social Placeholders */}
                            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">IG</div>
                            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">LN</div>
                            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">YT</div>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold text-lg mb-6 text-blue-400">Company</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link href="#about" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="#brands" className="hover:text-white transition-colors">Our Brands</Link></li>
                            <li><Link href="#innovation" className="hover:text-white transition-colors">Innovation</Link></li>
                            <li><Link href="#careers" className="hover:text-white transition-colors">Careers</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-lg mb-6 text-blue-400">Contact</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li>Jakarta, Indonesia</li>
                            <li>info@paragon-innovation.com</li>
                            <li>+62 21 1234 5678</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Paragon Technology and Innovation. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-white">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
