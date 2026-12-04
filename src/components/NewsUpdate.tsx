import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Sparkles, CalendarDays, MapPin, Award } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { NewsCountdown, DEADLINE } from "./NewsCountdown";
import formationImg from "@/assets/formation-qhse.jpg";

const KEY = "ivatis-news-qhse4-closed";
const TITLE = "BOOSTEZ VOTRE CARRIÈRE AVEC UNE COMPÉTENCE ULTRA-RECHERCHÉE";

export function NewsUpdate() {
  const expired = Date.now() > DEADLINE;
  const [closed, setClosed] = useState(() => typeof window !== "undefined" && localStorage.getItem(KEY) === "1");
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const scrolls = useRef(0);

  // Show popup after two distinct scroll gestures
  useEffect(() => {
    if (closed || expired) return;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let active = false;
    const onScroll = () => {
      if (!active) {
        active = true;
        scrolls.current += 1;
        if (scrolls.current >= 2) setOpen(true);
      }
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => (active = false), 350);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (timer) clearTimeout(timer); };
  }, [closed, expired]);

  const showBar = closed && !expired;
  useEffect(() => {
    document.documentElement.style.setProperty("--news-bar-h", showBar ? "44px" : "0px");
  }, [showBar]);

  const close = () => { setOpen(false); setClosed(true); localStorage.setItem(KEY, "1"); };
  const learnMore = () => { setDetails(true); };

  return (
    <>
      {/* Top strip */}
      <AnimatePresence>
        {showBar && (
          <motion.div initial={{ y: -44 }} animate={{ y: 0 }} exit={{ y: -44 }}
            className="fixed top-0 inset-x-0 z-[60] h-11 bg-foreground border-b border-primary/40 overflow-hidden">
            <div className="h-full px-3 sm:px-6 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <Sparkles className="w-4 h-4 text-primary shrink-0" />
                <p className="truncate text-xs sm:text-sm font-display font-semibold text-background">
                  <span className="hidden md:inline">4ᵉ Édition - Formation certifiante E&S et QHSE · </span>
                  <span className="md:hidden">Formation E&S & QHSE · </span>
                  <span className="text-primary">Pré-inscription</span>
                </p>
              </div>
              <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                <NewsCountdown size="sm" />
                <button onClick={learnMore} className="hidden sm:inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary hover:underline">
                  En savoir plus <ArrowRight className="w-3 h-3" />
                </button>
                <button onClick={learnMore} className="sm:hidden text-primary" aria-label="En savoir plus"><ArrowRight className="w-4 h-4" /></button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Popup */}
      <AnimatePresence>
        {open && !closed && (
          <motion.div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-foreground/70 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
            <motion.div onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9, y: 30, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 22, stiffness: 240 }}
              className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-background shadow-2xl ring-1 ring-primary/30 grid md:grid-cols-2">
              <button onClick={close} aria-label="Fermer"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-foreground/80 text-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition">
                <X className="w-4 h-4" />
              </button>
              <div className="relative bg-foreground">
                <img src={formationImg} alt="Formation certifiante E&S et QHSE - CABINET IVATIS" className="w-full h-56 sm:h-72 md:h-full object-contain md:object-cover" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest shadow">Nouveau · 4ᵉ Édition</span>
              </div>
              <div className="p-5 sm:p-8 flex flex-col gap-4">
                <p className="text-[11px] font-bold uppercase tracking-widest text-primary flex items-center gap-1"><Sparkles className="w-3.5 h-3.5" /> Actualité IVATIS</p>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl leading-tight text-foreground">{TITLE}</h2>
                <p className="text-sm text-muted-foreground line-clamp-4">
                  Devenez un profil incontournable grâce à la 4ᵉ Édition de la formation certifiante sur les Sauvegardes Environnementales et Sociales (E&S) et QHSE, selon les standards BM, BAD, SFI.
                </p>
                <div className="flex flex-wrap gap-3 text-xs text-foreground">
                  <span className="flex items-center gap-1"><CalendarDays className="w-4 h-4 text-primary" /> 18 - 30 janv. 2027</span>
                  <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-primary" /> Calavi ou 100 % en ligne</span>
                </div>
                <div className="rounded-xl bg-foreground p-3 sm:p-4">
                  <p className="text-[10px] uppercase tracking-widest text-background/70 mb-2 text-center">Pré-inscription avant le 30 décembre 2026</p>
                  <div className="flex justify-center"><NewsCountdown /></div>
                </div>
                <button onClick={() => { learnMore(); }}
                  className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 font-bold uppercase tracking-wider text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition">
                  En savoir plus <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Detail modal */}
      <Dialog open={details} onOpenChange={setDetails}>
        <DialogContent className="z-[80] max-w-3xl w-[95vw] max-h-[90vh] overflow-y-auto p-0">
          <img src={formationImg} alt="Formation certifiante E&S et QHSE" className="w-full max-h-80 object-contain bg-foreground" />
          <div className="p-5 sm:p-8 space-y-4 text-sm text-foreground leading-relaxed">
            <DialogTitle className="font-display font-extrabold text-xl sm:text-2xl leading-tight">{TITLE}</DialogTitle>
            <DialogDescription className="text-muted-foreground">4ᵉ Édition de la formation certifiante du CABINET IVATIS</DialogDescription>
            <div className="rounded-xl bg-foreground p-4 flex flex-col items-center gap-2">
              <p className="text-[10px] uppercase tracking-widest text-background/70">Date limite de pré-inscription : 30 décembre 2026</p>
              <NewsCountdown />
            </div>
            <p>Les grands projets de développement en Afrique et dans le monde contemporain exigent désormais une maîtrise parfaite des normes internationales. Dans le cadre de l'exécution des projets d'infrastructures et de développement au Bénin et dans la sous-région, la conformité aux exigences des bailleurs de fonds internationaux est devenue un critère décisif d'attribution et de réussite des marchés.</p>
            <p>Sénèque disait : « Étudie, non pour savoir plus, mais pour savoir mieux ». Devenez alors un profil incontournable grâce à la 4ᵉ Édition de la formation certifiante du CABINET IVATIS sur le Thème : <strong>Les Sauvegardes Environnementales et Sociales (E&S) et QHSE (Selon les standards BM, BAD, SFI)</strong>.</p>
            <h3 className="font-display font-bold text-lg text-primary">Pourquoi vous devez participer ?</h3>
            <p>Parce que Confucius disait : « J'entends et j'oublie, je vois et je me souviens, je fais et je comprends ».</p>
            <ul className="space-y-3">
              <li className="flex gap-2"><Award className="w-5 h-5 text-primary shrink-0" /><span><strong>Un secteur porteur :</strong> les experts E&S et QHSE sont parmi les professionnels les plus recrutés sur les chantiers, dans les ONG, les bureaux d'études et les institutions internationales (PNUD, BM, BAD, BOAD, BID, BEI, SFI, AFD).</span></li>
              <li className="flex gap-2"><Award className="w-5 h-5 text-primary shrink-0" /><span><strong>Une formation certifiante :</strong> valorisez immédiatement votre CV auprès des recruteurs et bailleurs de fonds.</span></li>
              <li className="flex gap-2"><Award className="w-5 h-5 text-primary shrink-0" /><span><strong>Flexibilité totale :</strong> suivez les cours en présentiel à Privilège-Calavi ou 100 % en ligne où que vous soyez !</span></li>
              <li className="flex gap-2"><CalendarDays className="w-5 h-5 text-primary shrink-0" /><span><strong>Période de formation :</strong> du 18 au 30 janvier 2027</span></li>
              <li className="flex gap-2"><CalendarDays className="w-5 h-5 text-primary shrink-0" /><span><strong>Date limite de pré-inscription :</strong> 30 décembre 2026 (Places limitées !)</span></li>
            </ul>
            
            {/* <Link to="/contact" onClick={() => { setDetails(false); if (!closed) close(); }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 font-bold uppercase tracking-wider shadow-lg hover:shadow-xl transition">
              Je me pré-inscris <ArrowRight className="w-4 h-4" />
            </Link> */}
            <a
  href="mailto:ivatis.ivatis@gmail.com"
  onClick={() => {
    setDetails(false);
    if (!closed) close();
  }}
  className="flex w-full items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 font-bold uppercase tracking-wider shadow-lg hover:shadow-xl transition"
>
  Je me pré-inscris <ArrowRight className="w-4 h-4" />
</a>

          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
