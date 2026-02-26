import { motion } from 'framer-motion'
import { Instagram, Facebook, Twitter } from 'lucide-react'
import portraitImg from '../assets/portrait.jpg'

const navLinks = [
    { name: 'O Livro', href: '#obra' },
    { name: 'Sobre o Autor', href: '#biografia' },
    { name: 'Blog', href: '#' },
    { name: 'Contato', href: '#contato' },
]

export default function Hero() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            },
        },
    }

    const item = {
        hidden: { y: 40, opacity: 0 },
        show: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 1.2,
                ease: [0.23, 1, 0.32, 1] as const
            }
        },
    }

    return (
        <section className="relative w-full min-h-[100dvh] flex flex-col justify-center bg-[#9e9e9e] overflow-hidden">

            {/* Top Navigation Header */}
            <motion.nav
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className="absolute top-0 left-0 w-full p-8 md:px-16 z-40 hidden md:flex justify-end items-center gap-10"
            >
                {navLinks.map((link) => (
                    <a key={link.name} href={link.href} className="text-white font-sans font-medium tracking-wider text-sm hover:text-[#fca311] transition-colors uppercase drop-shadow-md">
                        {link.name}
                    </a>
                ))}
            </motion.nav>

            {/* Right Image Panel */}
            <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[50%] h-full z-0">
                {/* Gradient to blend the image left edge into the background */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#9e9e9e] via-transparent to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#9e9e9e]/80 via-transparent to-transparent z-10 lg:hidden" />
                <img
                    src={portraitImg}
                    alt="Alexandre Isganzella"
                    className="w-full h-full object-cover object-top lg:object-center filter grayscale contrast-[1.1] brightness-100"
                />

            </div>

            {/* Content Container (Left Side) */}
            <div className="w-full lg:w-[60%] z-20 flex flex-col justify-center px-8 sm:px-12 lg:px-24 py-32 lg:py-0 min-h-screen">
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="max-w-2xl mt-12 xl:mt-0"
                >
                    {/* Titles Matching the Mockup */}
                    <div className="relative mb-52 md:mb-72">
                        <motion.h1
                            variants={item}
                            className="text-[clamp(4.5rem,8vw,8rem)] leading-none font-sans font-black text-white tracking-tighter drop-shadow-lg"
                        >
                            Alexandre
                        </motion.h1>
                        <motion.div
                            variants={item}
                            className="absolute -bottom-16 md:-bottom-24 left-4 sm:left-12 rotate-[-5deg]"
                        >
                            <span
                                className="font-script text-[clamp(6rem,12vw,11rem)] text-[#fca311] leading-none drop-shadow-[2px_4px_10px_rgba(0,0,0,0.3)]"
                            >
                                Isganzella
                            </span>
                        </motion.div>
                    </div>

                    <motion.p
                        variants={item}
                        className="text-[clamp(1.1rem,1.8vw,1.35rem)] font-serif text-white max-w-lg mb-12 leading-relaxed drop-shadow-md font-medium"
                    >
                        Uma jornada guiada pelo Espírito Filósofo da Luz sobre como unir fé, virtude e esforço no cotidiano. Descubra como a filosofia espiritualista pode transformar sua percepção de propósito e ação diária.
                    </motion.p>

                    <motion.div variants={item} className="flex gap-8 items-center">
                        <a href="#" className="text-white hover:text-[#fca311] transition-transform hover:scale-110 drop-shadow-md">
                            <Instagram className="w-8 h-8" />
                        </a>
                        <a href="#" className="text-white hover:text-[#fca311] transition-transform hover:scale-110 drop-shadow-md">
                            <Facebook className="w-8 h-8" />
                        </a>
                        <a href="#" className="text-white hover:text-[#fca311] transition-transform hover:scale-110 drop-shadow-md">
                            <Twitter className="w-8 h-8" />
                        </a>
                    </motion.div>
                </motion.div>
            </div>

            {/* Mobile nav indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 lg:hidden"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
            </motion.div>
        </section>
    )
}
