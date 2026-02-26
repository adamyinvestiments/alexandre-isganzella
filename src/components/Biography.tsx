import { motion } from 'framer-motion'

export default function Biography() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    }

    const item = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.23, 1, 0.32, 1] as const } }
    }

    return (
        <section id="biografia" className="relative w-full min-h-[80vh] flex items-center justify-center py-24 bg-[#0a0a0a] overflow-hidden">
            {/* Background graphic elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] border border-white/5 rounded-full blur-[1px] translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-[800px] h-[800px] border border-white/5 rounded-full blur-[2px] -translate-x-1/2 translate-y-1/2" />

            <div className="max-w-4xl mx-auto px-8 sm:px-12 text-center relative z-10">
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="flex flex-col items-center"
                >
                    <motion.div variants={item} className="mb-12">
                        <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Sobre o Autor</h2>
                        <div className="w-16 h-[1px] bg-accent mx-auto" />
                    </motion.div>

                    {/* Philosophy Layout as per Architecture Rule D */}
                    <motion.div variants={item} className="w-full text-left md:text-center grid gap-8 mt-4">
                        <p className="text-[clamp(1.2rem,3vw,1.8rem)] font-serif leading-relaxed text-gray-300">
                            <span className="text-accent italic mr-2">"</span>
                            A maioria foca apenas no resultado material.
                        </p>
                        <p className="text-[clamp(1.5rem,4vw,2.5rem)] font-serif leading-tight text-white font-bold max-w-3xl mx-auto">
                            Nós focamos no <span className="text-accent font-light italic">desenvolvimento humano</span> através da moral cristã.
                        </p>
                    </motion.div>

                    <motion.div variants={item} className="mt-16 bg-white/5 border border-white/10 p-8 md:p-12 rounded-3xl backdrop-blur-md max-w-3xl text-left glass">
                        <p className="font-sans text-gray-400 leading-relaxed text-lg">
                            Alexandre Isganzella possui trajetória sólida em gestão pública e produção de eventos em Santa Catarina.
                            Unindo essa experiência prática à filosofia espiritualista, ele hoje atua como autor e mentor focado no
                            desenvolvimento humano, ajudando indivíduos a encontrarem propósito e excelência moral no cotidiano.
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
