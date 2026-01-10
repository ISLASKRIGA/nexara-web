import Link from "next/link";

export function Footer() {
    return (
        <footer className="py-12 px-6 border-t border-white/5 bg-black">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div>
                    <Link href="/" className="text-xl font-bold tracking-tighter text-white">
                        NEXARA
                    </Link>
                    <p className="text-sm text-neutral-500 mt-2">
                        © {new Date().getFullYear()} Nexara Inc. All rights reserved.
                    </p>
                </div>

                <div className="flex gap-8">
                    <Link href="#" className="text-sm text-neutral-400 hover:text-white transition-colors">Twitter</Link>
                    <Link href="#" className="text-sm text-neutral-400 hover:text-white transition-colors">LinkedIn</Link>
                    <Link href="#" className="text-sm text-neutral-400 hover:text-white transition-colors">GitHub</Link>
                </div>
            </div>
        </footer>
    );
}
