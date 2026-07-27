import { SeoHelmet } from "@/components/SeoHelmet";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ProjectCard } from "@/components/ProjectCard";
import { PageHeader } from "@/components/PageHeader";
import headerAchievements from "@/assets/header-achievements.jpg";
import ctaBackground from "@/assets/cta-background.jpeg";
import formationSauvegarde4 from "@/assets/activities/formation-sauvegarde-4.jpg";
import auditGolden from "@/assets/activities/audit-golden.jpg";
import auditGolden2 from "@/assets/activities/audit-golden-2.jpg";
import auditEnvironnemental from "@/assets/activities/audit-environnemental.jpg";
import auditOryx1 from "@/assets/activities/audit-oryx-1.jpg";
import auditOryx2 from "@/assets/activities/audit-oryx-2.jpg";
import auditOryx3 from "@/assets/activities/audit-oryx-3.jpg";
import formationSecurisme3 from "@/assets/activities/formation-securisme-3.jpg";
import formationSecurisme4 from "@/assets/activities/formation-securisme-4.jpg";
import formationSecurisme5 from "@/assets/activities/formation-securisme-5.jpg";
import reunion1 from "@/assets/activities/reunion-1.jpg";
import consultationCommunautaire from "@/assets/activities/consultation-communautaire.jpg";
import installationSolaire from "@/assets/activities/installation-solaire.jpg";
import coastal1 from "@/assets/activities/coastal-1.jpg";
import energie1 from "@/assets/activities/energie-1.jpg";
import batiment1 from "@/assets/activities/batiment-1.jpg";
import environnement1 from "@/assets/activities/environnement-1.jpg";
import auditBetra from "@/assets/activities/audit-betra.jpg";
import auditBetra2 from "@/assets/activities/audit-betra-2.jpg";
import topoTerrain from "@/assets/activities/topo-terrain.jpg";
import topoEquipement from "@/assets/activities/topo-equipement.jpg";
import btpTerrain from "@/assets/activities/btp-terrain.jpg";
import energieStation from "@/assets/activities/energie-station.jpg";
import fieldConsultation from "@/assets/activities/field-consultation.jpg";
import consultationMairie from "@/assets/activities/consultation-mairie.jpg";
import vivalait1 from "@/assets/activities/vivalait-1.jpg.asset.json";
import vivalait2 from "@/assets/activities/vivalait-2.jpg.asset.json";
import vivalait3 from "@/assets/activities/vivalait-3.jpg.asset.json";
import cimentBenin1 from "@/assets/activities/ciment-benin-1.jpg.asset.json";
import cimentBenin2 from "@/assets/activities/ciment-benin-2.jpg.asset.json";
import cimentBenin3 from "@/assets/activities/ciment-benin-3.jpg.asset.json";
import cimentBenin4 from "@/assets/activities/ciment-benin-4.jpg.asset.json";
import puma1 from "@/assets/activities/puma-1.jpg.asset.json";
import puma2 from "@/assets/activities/puma-2.jpg.asset.json";
import puma3 from "@/assets/activities/puma-3.jpg.asset.json";
import pharmaquick1 from "@/assets/activities/pharmaquick-1.jpg.asset.json";
import pharmaquick2 from "@/assets/activities/pharmaquick-2.jpg.asset.json";
import pharmaquick3 from "@/assets/activities/pharmaquick-3.jpg.asset.json";
import pharmaquick4 from "@/assets/activities/pharmaquick-4.jpg.asset.json";
import pharmaquick5 from "@/assets/activities/pharmaquick-5.jpg.asset.json";
import pharmaquickEntree from "@/assets/activities/pharmaquick-entree.jpg.asset.json";
import formationAuditeurs1 from "@/assets/activities/formation-auditeurs-1.jpg.asset.json";
import formationAuditeurs2 from "@/assets/activities/formation-auditeurs-2.jpg.asset.json";
import formationAuditeurs3 from "@/assets/activities/formation-auditeurs-3.jpg.asset.json";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
};

const projects = [
  // 2026 - Formation Auditeurs (Abidjan, Côte d'Ivoire)
  { image: formationAuditeurs2.url, title: "Formation des Auditeurs - Session Audit (Abidjan)", category: "Formation", location: "Cocody, Abidjan", description: "Session de formation professionnelle des auditeurs à Abidjan : renforcement des capacités techniques en audit environnemental et social." },
  { image: formationAuditeurs1.url, title: "Formation Continue - Cabinet IVATIS (Abidjan)", category: "Formation", location: "Cocody, Abidjan", description: "Séance interactive de formation continue des auditeurs du Cabinet IVATIS en Côte d'Ivoire." },
  { image: formationAuditeurs3.url, title: "Atelier de Formation Audit - EasyManagement", category: "Formation", location: "Cocody, Abidjan", description: "Atelier pratique de formation en audit avec démonstration et étude de cas terrain." },
  { image: auditOryx2, title: "Audit Environnemental et Social - ORYX GAS", category: "Environnement", location: "Terminal de Cotonou", description: "Audit environnemental et social des installations ORYX GAS au Terminal de Cotonou : inspection des cuves, tuyauteries et dispositifs de sécurité." },
  { image: auditOryx1, title: "Audit HSE - ORYX GAS (Salle Technique)", category: "Environnement", location: "Cotonou", description: "Inspection des équipements de ventilation et systèmes techniques dans le cadre de l'audit environnemental et social ORYX GAS." },
  { image: auditOryx3, title: "Audit Sécurité - Terminal ORYX Cotonou", category: "Environnement", location: "Cotonou", description: "Évaluation des règles générales de sécurité et conformité HSE au Terminal ORYX GAS de Cotonou." },
  { image: auditGolden, title: "Audit Environnemental - Golden Tulip Le Diplomate", category: "Environnement", location: "Cotonou", description: "Audit environnemental complet de l'hôtel Golden Tulip Le Diplomate avec recommandations de conformité." },
  // { image: auditGolden2, title: "Audit de Conformité - Golden Tulip", category: "Environnement", location: "Cotonou", description: "Réunion de restitution et recommandations de conformité environnementale et sociale." },
  { image: auditBetra, title: "Audit Environnemental - Société BETRA", category: "Environnement", location: "Bénin", description: "Audit environnemental de la Société BETRA SARL, évaluation des installations industrielles." },
  { image: auditBetra2, title: "Consultation - Société BETRA", category: "Environnement", location: "Bénin", description: "Réunion de consultation avec la direction de BETRA dans le cadre de l'audit environnemental." },
  { image: cimentBenin2.url, title: "Audit Environnemental et Social - Société des Ciments du Bénin", category: "Environnement", location: "Bénin", description: "Audit environnemental et social des installations industrielles de la Société des Ciments du Bénin : inspection des silos et unités de production." },
  { image: cimentBenin1.url, title: "Audit HSE - Société des Ciments du Bénin (Magasin Technique)", category: "Environnement", location: "Bénin", description: "Inspection du magasin technique et des équipements électromécaniques dans le cadre de l'audit environnemental et social de la Société des Ciments du Bénin." },
  { image: cimentBenin3.url, title: "Prélèvements & Analyses - Société des Ciments du Bénin", category: "Environnement", location: "Bénin", description: "Prélèvement d'échantillons d'eau et mesures in situ pour l'audit environnemental de la Société des Ciments du Bénin." },
  { image: cimentBenin4.url, title: "Consultation Interne - Société des Ciments du Bénin", category: "Environnement", location: "Bénin", description: "Réunion de travail avec les responsables HSE et opérationnels dans le cadre de l'audit environnemental et social." },
  { image: vivalait3.url, title: "Audit Environnemental et Social - VIVALAIT & ENGRAIS (Togo)", category: "Environnement", location: "Togo", description: "Audit environnemental et social des installations VIVALAIT au Togo : visite de site et inspection périmétrale." },
  { image: vivalait2.url, title: "Audit Industriel - VIVALAIT (Unité de Traitement d'Eau)", category: "Environnement", location: "Togo", description: "Inspection de l'unité de distillation multi-effet et des procédés de traitement de l'eau chez VIVALAIT." },
  { image: vivalait1.url, title: "Consultation - VIVALAIT & ENGRAIS (Togo)", category: "Environnement", location: "Togo", description: "Réunion de restitution et échanges avec la direction VIVALAIT et ENGRAIS dans le cadre de l'audit environnemental et social au Togo." },
  { image: puma1.url, title: "Audit Environnemental et Social - PUMA Energy (Aire de Stockage)", category: "Environnement", location: "Cotonou", description: "Audit environnemental et social des aires de stockage de bouteilles de gaz PUMA Energy : inspection des cuves, conformité HSE et gestion du parc bouteilles." },
  { image: puma3.url, title: "Audit HSE - PUMA Energy (Système Incendie)", category: "Environnement", location: "Cotonou", description: "Test et inspection du système de lutte contre l'incendie et des équipements de sécurité sur le site PUMA Energy." },
  { image: puma2.url, title: "Consultation Interne - PUMA Energy", category: "Environnement", location: "Cotonou", description: "Réunion de travail avec les responsables HSE et opérationnels de PUMA Energy dans le cadre de l'audit environnemental et social." },
  { image: pharmaquick1.url, title: "Audit Environnemental et Social - PHARMAQUICK", category: "Environnement", location: "Bénin", description: "Audit environnemental et social de l'unité de production pharmaceutique PHARMAQUICK : inspection des équipements de conditionnement et conformité HSE." },
  { image: pharmaquickEntree.url, title: "Audit - PHARMAQUICK (Zone Industrielle, Entrée Usine)", category: "Environnement", location: "Cotonou", description: "Panneau de signalisation à l'entrée de l'usine de médicaments PHARMAQUICK - autorisation ministérielle et consignes de sécurité en zone industrielle, dans le cadre de l'audit environnemental et social." },
  { image: pharmaquick3.url, title: "Audit HSE - PHARMAQUICK (Ligne de Conditionnement)", category: "Environnement", location: "Cotonou", description: "Inspection de la ligne de conditionnement automatisée et évaluation des équipements de protection individuelle chez PHARMAQUICK." },
  { image: pharmaquick4.url, title: "Audit - PHARMAQUICK (Zone de Blistering)", category: "Environnement", location: "Cotonou", description: "Inspection de la zone de blistering et de conditionnement secondaire des médicaments dans le cadre de l'audit environnemental et social PHARMAQUICK." },
  { image: pharmaquick5.url, title: "Audit HSE - PHARMAQUICK (Zone Poussiéreuse)", category: "Environnement", location: "Cotonou", description: "Évaluation des risques d'exposition aux poussières et de la ventilation industrielle dans la zone de granulation PHARMAQUICK." },
  { image: pharmaquick2.url, title: "Audit Site - PHARMAQUICK (Entrée Usine)", category: "Environnement", location: "Cotonou", description: "Visite d'inspection à l'entrée de l'usine pharmaceutique PHARMAQUICK dans le cadre de l'audit environnemental et social." },
  { image: auditEnvironnemental, title: "Audit de la Société des Brasseries du Bénin (SOBEBRA)", category: "Environnement", location: "Bénin", description: "Audit environnemental et social de la Société des Brasseries du Bénin (SOBEBRA)." },
  { image: reunion1, title: "Consultation Institutionnelle - PMPP", category: "Environnement", location: "Bénin", description: "Consultation des parties prenantes institutionnelles dans le cadre du Plan de Mobilisation des Parties Prenantes." },
  { image: consultationCommunautaire, title: "Consultation Communautaire - CPRP", category: "Environnement", location: "Allada", description: "Consultation publique avec les communautés locales dans le cadre de la réinstallation des populations." },
  { image: fieldConsultation, title: "Consultation Communautaire - Terrain", category: "Environnement", location: "Bénin", description: "Consultation de terrain avec les populations rurales dans le cadre d'études environnementales." },
  { image: installationSolaire, title: "EIES - Installations Solaires", category: "Environnement", location: "Bénin", description: "Étude d'impact environnemental et social pour un projet d'installation de panneaux solaires." },
  { image: consultationMairie, title: "Suivi Environnemental - Réunion de Chantier", category: "Suivi", location: "Bénin", description: "Réunion de suivi environnemental et social sur site avec les équipes de projet." },
  { image: coastal1, title: "Gestion des Inondations - Zone Côtière", category: "Suivi", location: "Littoral, Bénin", description: "Étude et gestion des inondations dans les zones côtières du Bénin." },
  { image: environnement1, title: "Évaluation Environnementale Stratégique", category: "Environnement", location: "Bénin", description: "Évaluation environnementale et sociale stratégique pour un programme de développement." },
  { image: topoTerrain, title: "Levé Topographique - Route Nationale", category: "Topographie", location: "Bénin", description: "Levé topographique de précision avec équipement GPS RTK pour un projet routier." },
  { image: topoEquipement, title: "Relevé Topographique - Station GPS", category: "Topographie", location: "Bénin", description: "Installation et relevé avec station GPS de haute précision." },
  { image: energieStation, title: "Études Topographiques - Poste Électrique", category: "Topographie", location: "Bénin", description: "Études topographiques pour les postes de transformation et lignes électriques." },
  { image: energie1, title: "Études Topographiques - Lignes Électriques", category: "Topographie", location: "Bénin", description: "Études topographiques pour la réalisation de lignes électriques BT/MT/HT." },
  { image: batiment1, title: "Construction Bâtiment Administratif", category: "BTP", location: "Abomey-Calavi", description: "Construction d'un bâtiment administratif avec normes environnementales." },
  { image: btpTerrain, title: "Inspection de Chantier BTP", category: "BTP", location: "Bénin", description: "Inspection et suivi de chantier de construction avec équipements de sécurité." },
  { image: formationSauvegarde4, title: "Formation Instruments de Sauvegarde - 2ème Édition", category: "Formation", location: "Abomey-Calavi", description: "Formation certifiante sur les instruments de sauvegarde environnementale et sociale." },
  { image: formationSecurisme3, title: "Formation Sécurité Incendie - CMCP", category: "Formation", location: "Cotonou", description: "Formation pratique en sécurité incendie avec manipulation d'extincteurs." },
  { image: formationSecurisme4, title: "Formation Secourisme - CMCP", category: "Formation", location: "Cotonou", description: "Formation pratique en secourisme d'urgence pour les employés." },
  { image: formationSecurisme5, title: "Formation HSE - Démonstration Extincteur", category: "Formation", location: "Cotonou", description: "Démonstration de manipulation d'extincteurs dans le cadre de la formation HSE." },
];

const categories = ["Tous", "Environnement", "Suivi", "Topographie", "BTP", "Formation"];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("Tous");

  const filteredProjects = activeCategory === "Tous"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <SeoHelmet
        title="Nos Réalisations | +200 Projets EIES, Audits, Topographie et BTP — CABINET IVATIS Bénin"
        description="Portfolio de +200 projets réalisés par CABINET IVATIS : audits Golden Tulip, BETRA, SOBEBRA, formations HSE, études topographiques, suivi environnemental au Bénin et en Afrique de l'Ouest."
        canonical="/projects"
        keywords="réalisations CABINET IVATIS, projets EIES Bénin, audit environnemental Golden Tulip, formation HSE CMCP"
      />
      <Header />
      <WhatsAppButton />

      <PageHeader
        eyebrow="Nos Réalisations"
        title="Projets Réalisés"
        description="Découvrez notre portfolio de projets en ingénierie environnementale, topographie, formation et BTP au Bénin et en Afrique de l'Ouest."
        backgroundImage={headerAchievements}
      />

      {/* Filter Tabs */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2.5 rounded-full text-sm font-heading font-semibold transition-all ${
                  activeCategory === category
                    ? "bg-cta text-cta-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <ProjectCard key={project.title} {...project} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>
          {filteredProjects.length === 0 && (
            <p className="text-center text-muted-foreground py-12">
              Aucun projet trouvé dans cette catégorie.
            </p>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={ctaBackground}
            alt="CABINET IVATIS sur le terrain"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-construction-charcoal/80" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="font-heading font-black text-3xl md:text-4xl text-white mb-4">
            Votre Projet Pourrait Être le Prochain
          </h2>
          <p className="text-white/80 mb-8 max-w-lg mx-auto">
            Confiez-nous votre projet environnemental, topographique ou de construction.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-cta text-cta-foreground px-8 py-4 rounded-md font-heading font-bold text-sm hover:brightness-110 transition-all"
          >
            Démarrer Votre Projet <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;
