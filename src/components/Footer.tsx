import { MessageCircle, Mail } from 'lucide-react'

export default function Footer() {
    return (
        <footer id="contato" className="relative bg-[#050505] rounded-t-[4rem] border-t border-white/5 pt-24 pb-12 px-8 sm:px-12 lg:px-24 mt-0 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">

                {/* Left: Branding & Status */}
                <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-4">
                        <h2 className="text-2xl font-serif text-white">Alexandre Isganzella</h2>
                    </div>
                    <div className="flex items-center gap-3 px-4 py-2 rounded-full glass border-white/10 w-fit">
                        <div className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </div>
                        <span className="text-xs font-mono uppercase tracking-widest text-gray-400">Sistema Operacional</span>
                    </div>
                </div>

                {/* Right: Contact Links */}
                <div className="flex flex-col sm:flex-row gap-6">
                    <a
                        href="https://wa.me/5500000000000"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-6 py-4 glass rounded-2xl hover:bg-white/5 transition-colors border border-white/5 group"
                    >
                        <MessageCircle className="w-5 h-5 text-gray-400 group-hover:text-green-500 transition-colors" />
                        <span className="font-sans text-sm text-gray-300">WhatsApp Direto</span>
                    </a>

                    <a
                        href="mailto:contato@alexandre.com"
                        className="flex items-center gap-3 px-6 py-4 glass rounded-2xl hover:bg-white/5 transition-colors border border-white/5 group"
                    >
                        <Mail className="w-5 h-5 text-gray-400 group-hover:text-amber-500 transition-colors" />
                        <span className="font-sans text-sm text-gray-300">E-mail Profissional</span>
                    </a>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="font-sans text-xs text-gray-500">
                    &copy; 2026 Alexandre Isganzella. Todos os direitos reservados.
                </p>
                <p className="font-mono text-[10px] text-gray-600 uppercase tracking-widest">
                    v1.0.0
                </p>
            </div>
        </footer>
    )
}
