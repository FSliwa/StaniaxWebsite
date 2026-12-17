import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowUpRight } from "@phosphor-icons/react";
import { t, type Lang } from "@/lib/translations";

// Import assets
import videoSrc from "@/assets/hand_effect_video.mp4";
import centerImage from "@/assets/bento-main-emerald-relief.jpg";
import whatsapp104311 from "@/assets/whatsapp-10-43-11.jpeg";
import bentoCopperFlutedCaps from "@/assets/bento-copper-fluted-caps.jpg";
import bentoMirrorStar from "@/assets/bento-mirror-star.jpg";
import bentoSilverAmberVessels from "@/assets/bento-silver-amber-vessels.jpg";
import bentoColorfulHolders from "@/assets/bento-colorful-holders.jpg";
import bentoGoldLargeCaps from "@/assets/bento-gold-large-caps.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export function VideoGalleryTransition({
  lang = "pl" as Lang,
}: {
  lang?: Lang;
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, margin: "-80px" });

  // Defer loading the large video source to improve LCP and initial page load speed
  const [videoSource, setVideoSource] = useState<string>("");
  useEffect(() => {
    // Load the video source after the component mounts (giving priority to main thread and critical resources)
    const timer = setTimeout(() => {
      setVideoSource(videoSrc);
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative bg-white">
      {/* Hero Video - Full Screen, edge-to-edge */}
      <div className="relative h-screen min-h-[100dvh] w-full overflow-hidden bg-black">
        <video
          src={videoSource || undefined}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-[1.15]"
        />

        {/* Scroll indicator */}
        <button
          onClick={() => {
            const grid = document.getElementById("bento-grid");
            grid?.scrollIntoView({ behavior: "smooth" });
          }}
          className="absolute bottom-8 right-8 z-10 flex items-center gap-4 cursor-pointer group"
        >
          <span className="text-base font-bold tracking-widest uppercase text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] group-hover:opacity-90 transition-opacity">
            {t(lang, "scrollToExplore")}
          </span>
          <div className="w-16 h-16 rounded-full border-2 border-white flex items-center justify-center backdrop-blur-md bg-blue-600/80 shadow-xl shadow-blue-600/30 group-hover:bg-blue-700 group-hover:border-white transition-all duration-300">
            <ArrowUpRight className="w-7 h-7 text-white rotate-90" />
          </div>
        </button>
      </div>

      {/* Section 2 - Bento Grid with header */}
      <div
        id="bento-grid"
        ref={gridRef}
        className="relative max-w-[1600px] mx-auto px-4 sm:px-10 py-16 md:py-28"
      >
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-blue-600 font-semibold mb-4">
              {t(lang, "bentoSubtitle")}
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase text-gray-900 tracking-tighter leading-[0.95]">
              {t(lang, "bentoTitle")
                .split(/\si\s|&/)
                .map((part, i, arr) => (
                  <span key={i}>
                    {part}
                    {i < arr.length - 1 && (
                      <>
                        <br />
                        {lang === "pl" ? "i" : lang === "en" ? "&" : "&"}{" "}
                      </>
                    )}
                  </span>
                ))}
            </h1>
          </div>
          <p className="text-base md:text-lg text-gray-500 max-w-md leading-relaxed md:text-right">
            {t(lang, "bentoDesc")}
          </p>
        </div>

        {/* Bento Grid - Redesigned layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 auto-rows-[160px] sm:auto-rows-[200px] lg:auto-rows-[240px]">
          {/* Large left - spans 2 cols, 2 rows */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={gridInView ? "visible" : "hidden"}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0 }}
            className="col-span-2 row-span-2 rounded-[20px] overflow-hidden shadow-lg group relative"
          >
                                    <img
                            src={centerImage}
                            alt={lang === 'en' ? 'Emerald green metallized relief installation by STANIAX on exhibition wall' : lang === 'de' ? 'Smaragdgrün metallisierte Relief-Installation von STANIAX an Ausstellungswand' : 'Szmaragdowozielona metalizowana płaskorzeźba artystyczna STANIAX na ścianie ekspozycyjnej'}
                            width={576}
                            height={1024}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                        />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <MagneticButton
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="bg-white/90 backdrop-blur-md text-black px-6 py-3 rounded-full font-bold flex items-center gap-2 text-sm"
              >
                {t(lang, "wycenProjekt")} <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </motion.div>

          {/* Stats tile - dark accent */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={gridInView ? "visible" : "hidden"}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            className="col-span-1 row-span-1 rounded-[20px] bg-gray-900 text-white p-6 md:p-8 flex flex-col justify-between shadow-lg"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-gray-400 font-semibold">
              {t(lang, "doswiadczenie")}
            </p>
            <div>
              <div className="text-4xl md:text-5xl font-black text-blue-400 leading-none">
                25+
              </div>
              <p className="text-sm text-gray-400 mt-2">
                {t(lang, "latNaRynku")}
              </p>
            </div>
          </motion.div>

                              {/* Top right image */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate={gridInView ? "visible" : "hidden"}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                        className="col-span-1 row-span-1 rounded-[20px] overflow-hidden shadow-lg group"
                    >
                        <img src={bentoCopperFlutedCaps} width={1024} height={873} alt={lang === 'en' ? 'Fluted copper-gold cosmetic caps after PVD vacuum metallization on production drums at STANIAX' : lang === 'de' ? 'Geriffelte Kosmetikkappen in Kupfergold nach PVD-Vakuummetallisierung auf Produktionswalzen bei STANIAX' : 'Żłobkowane nakrętki kosmetyczne w odcieniu miedzianego złota po metalizacji próżniowej PVD na bębnach produkcyjnych STANIAX'} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                    </motion.div>

                    {/* Second stats tile */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate={gridInView ? "visible" : "hidden"}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                        className="col-span-1 row-span-1 rounded-[20px] bg-blue-600 text-white p-6 md:p-8 flex flex-col justify-between shadow-lg"
                    >
                        <p className="text-xs uppercase tracking-[0.3em] text-blue-200 font-semibold">{t(lang, 'projekty')}</p>
                        <div>
                            <div className="text-4xl md:text-5xl font-black leading-none">2500+</div>
                            <p className="text-sm text-blue-200 mt-2">{t(lang, 'zrealizowanych')}</p>
                        </div>
                    </motion.div>

                    {/* Bottom right of row 2 - vacuum metalization image */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate={gridInView ? "visible" : "hidden"}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
                        className="col-span-1 row-span-1 rounded-[20px] overflow-hidden shadow-lg group"
                    >
                        <img src={bentoMirrorStar} width={768} height={1024} alt={lang === 'en' ? 'Decorative star with mirror PVD vacuum metallization coating on production fixture' : lang === 'de' ? 'Dekorativer Stern mit spiegelnder PVD-Vakuummetallisierung auf Produktionsaufnahme' : 'Gwiazda dekoracyjna z lustrzaną powłoką metalizacji próżniowej PVD na uchwycie produkcyjnym'} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                    </motion.div>

                    {/* Bottom row - 4 image tiles */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate={gridInView ? "visible" : "hidden"}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
                        className="col-span-1 row-span-1 rounded-[20px] overflow-hidden shadow-lg group"
                    >
                        <img src={bentoColorfulHolders} width={1024} height={920} alt={lang === 'en' ? 'Multi-colored metallic coated plastic components by STANIAX' : lang === 'de' ? 'Mehrfarbig metallisch lackierte Kunststoffbauteile von STANIAX' : 'Wielobarwne detale z tworzyw sztucznych z powłoką metaliczną i lakierniczą STANIAX'} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                    </motion.div>

                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate={gridInView ? "visible" : "hidden"}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.27 }}
                        className="col-span-1 row-span-1 rounded-[20px] overflow-hidden shadow-lg group"
                    >
                        <img src={whatsapp104311} width={701} height={582} alt={lang === 'en' ? 'Mirror metallic gold and silver coatings' : lang === 'de' ? 'Metallische Spiegelbeschichtungen in Gold und Chrom' : 'Powłoki metaliczne'} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                    </motion.div>

                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate={gridInView ? "visible" : "hidden"}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.32 }}
                        className="col-span-1 row-span-1 rounded-[20px] overflow-hidden shadow-lg group"
                    >
                        <img src={bentoGoldLargeCaps} width={1024} height={768} alt={lang === 'en' ? 'Large gold cosmetic caps and closures with PVD vacuum metallization finish' : lang === 'de' ? 'Große goldene Kosmetikverschlüsse nach PVD-Vakuummetallisierung' : 'Duże złote korki i nakrętki kosmetyczne po metalizacji próżniowej PVD'} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                    </motion.div>

                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate={gridInView ? "visible" : "hidden"}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.37 }}
                        className="col-span-1 row-span-1 rounded-[20px] overflow-hidden shadow-lg group"
                    >
                        <img src={bentoSilverAmberVessels} width={1024} height={768} alt={lang === 'en' ? 'Decorative vessels with mirror silver PVD exterior and amber tinted interior coating' : lang === 'de' ? 'Dekorgefäße mit spiegelnder silberner PVD-Außenbeschichtung und bernsteinfarbener Innenseite' : 'Naczynia dekoracyjne z lustrzaną powłoką PVD na zewnątrz i bursztynowym lakierem wewnątrz'} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                    </motion.div>
        </div>
      </div>
    </div>
  );
}
