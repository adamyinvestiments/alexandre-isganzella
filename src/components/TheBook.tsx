import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import bookCoverImg from '../assets/book-cover.png'

export default function TheBook() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    }

    const item = {
        hidden: { y: 20, opacity: 0 },
        show: {
            y: 0,
            opacity: 1,
            transition: { duration: 1, ease: [0.23, 1, 0.32, 1] as const }
        },
    }

    return (
        <section id="obra" className="relative w-full min-h-screen flex items-center bg-[#050505] py-24 px-8 sm:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto w-full flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-24">

                {/* Left: Book Mockup Image */}
                <div className="w-full lg:w-1/2 flex justify-center perspective-[2000px]">
                    <motion.div
                        initial={{ rotateY: 15, rotateX: 5, opacity: 0, y: 50 }}
                        whileInView={{ rotateY: -10, rotateX: 5, opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] as const }}
                        className="relative w-[360px] sm:w-[500px] lg:w-[600px] shadow-2xl group"
                        style={{ transformStyle: 'preserve-3d' }}
                    >
                        <img
                            src={bookCoverImg}
                            alt="Espiritismo da Moral ao Trabalho"
                            className="w-full h-auto rounded-md drop-shadow-[0_20px_20px_rgba(0,0,0,0.8)]"
                        />

                        {/* Glow effect */}
                        <div className="absolute -inset-10 bg-accent/10 blur-[100px] -z-10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                    </motion.div>
                </div>

                {/* Right: Content */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="w-full lg:w-1/2 max-w-xl"
                >
                    <motion.div variants={item} className="mb-8">
                        <span className="font-mono text-xs text-accent tracking-widest uppercase mb-4 block">A Obra Principal</span>
                        <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-serif font-bold leading-tight text-white mb-6">
                            Espiritismo da Moral <br /><span className="italic text-gray-500 font-light">ao Trabalho</span>
                        </h2>
                    </motion.div>

                    <motion.p variants={item} className="text-lg text-gray-400 font-sans leading-relaxed mb-12">
                        Uma jornada guiada pelo Espírito Filósofo da Luz sobre como unir fé, virtude e esforço no cotidiano. Descubra como a filosofia espiritualista pode transformar sua percepção de propósito e ação diária.
                    </motion.p>

                    <motion.div variants={item}>
                        <a
                            href="#"
                            className="inline-flex items-center gap-4 px-8 py-4 bg-accent text-black font-semibold rounded-full hover:bg-accent-light transition-all duration-300 transform hover:scale-[1.02]"
                        >
                            Adquirir na Amazon
                            <ArrowUpRight className="w-5 h-5" />
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
