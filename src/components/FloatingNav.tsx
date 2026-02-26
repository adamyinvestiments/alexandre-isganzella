import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { useState } from 'react'

const navLinks = [
    { name: 'O Livro', href: '#obra' },
    { name: 'Autor', href: '#biografia' },
    { name: 'Contato', href: '#contato' },
]

export default function FloatingNav() {
    const { scrollY } = useScroll()
    const [hidden, setHidden] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious()
        if (latest > 100) {
            setIsScrolled(true)
            if (previous && latest > previous) {
                setHidden(true)
            } else {
                setHidden(false)
            }
        } else {
            setIsScrolled(false)
            setHidden(false)
        }
    })

    return (
        <motion.nav
            variants={{
                visible: { y: 0 },
                hidden: { y: "-150%" }
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${isScrolled
                    ? "bg-[#050505]/60 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]"
                    : "bg-transparent border-transparent"
                } rounded-full px-6 py-4 flex items-center justify-between min-w-[320px]`}
        >
            <a href="#" className="font-serif font-bold text-white text-lg">
                AI.
            </a>

            <div className="flex items-center gap-6">
                {navLinks.map((link) => (
                    <a
                        key={link.name}
                        href={link.href}
                        className="text-xs font-mono uppercase tracking-widest text-gray-300 hover:text-accent transition-colors"
                    >
                        {link.name}
                    </a>
                ))}
            </div>

            <a
                href="https://wa.me/5500000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-sans tracking-widest uppercase bg-accent text-black font-semibold px-4 py-2 rounded-full hover:bg-accent-light transition-colors hidden sm:block"
            >
                Mentoria
            </a>
        </motion.nav>
    )
}
