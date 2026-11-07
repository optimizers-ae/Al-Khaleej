import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Check, ArrowRight, RotateCcw, Sparkles, ExternalLink, Package, ShoppingBag, Truck } from "lucide-react";

// Brand Logos
import logoUbik from "../assets/brands/ubik.png";
import logoPureCure from "../assets/brands/purecure.png";
import logoVoxDei from "../assets/brands/voxdei.png";

// Product Images
import imgOvaPure from "../assets/products/ova_pure.png";
import imgPregnaPure from "../assets/products/pregna_pure.png";
import imgPureBiotin from "../assets/products/pure_biotin.png";
import imgPureD3Drop from "../assets/products/pure_d3_drop.png";
import imgPureFert from "../assets/products/pure_fert.png";
import imgPureIron from "../assets/products/pure_iron.png";
import imgPureOmegaD3 from "../assets/products/pure_omega_d3.png";
import imgVoxrolD3 from "../assets/products/voxrol-d3.png";
import imgVoxC from "../assets/products/voxrol-c.png";
import imgOcalD3 from "../assets/products/ocal-d3.png";
import imgVoxB from "../assets/products/vox-b.png";
import imgUroCran from "../assets/products/uro_cran.png";
import imgLactoVox from "../assets/products/lacto_vox.png";
import imgHyaluGel from "../assets/products/ubik_hyalugel.png";
import imgZBlock from "../assets/products/ubik_z_block.png";
import imgSebonia from "../assets/products/ubik_sebonia.png";
import imgHydraSun from "../assets/products/ubik_hydrasun.png";
import imgLipzlite from "../assets/products/ubik_lipzlite.png";

import imgAloePure from "../assets/products/aloe_soup.png";
import imgIfitago from "../assets/products/ifitago_ubik.png";
import imgMultiPure from "../assets/products/multi.png";
import imgNalite from "../assets/products/nalite_ubik.png";
import imgOsteoPure from "../assets/products/osteo-pure-tablets.png";
import imgKoziPure from "../assets/products/pure_soap.png";
import imgPureB from "../assets/products/purecure.png";
import imgVitaminC from "../assets/products/vitaminCUbik.png";
import imgYourgain from "../assets/products/yourgain_ubik.png";
import imgTricholys from "../assets/products/tricholys_ubik.png";

const FadeIn = ({ children, delay = 0, direction = "up", className = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const yOffset = direction === "up" ? 30 : direction === "down" ? -30 : 0;
  const xOffset = direction === "left" ? 30 : direction === "right" ? -30 : 0;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset, x: xOffset }}
      animate={isInView ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y: yOffset, x: xOffset }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const Eyebrow = ({ text }) => (
  <div className="flex items-center justify-center space-x-3 mb-4">
    <div className="h-[2px] w-6 bg-medical-teal rounded-full" />
    <span className="text-xs font-bold tracking-[0.18em] uppercase text-charcoal/70">{text}</span>
    <div className="h-[2px] w-6 bg-medical-teal rounded-full" />
  </div>
);

const brands = [
  {
    id: "UBiK",
    name: "UBiK",
    subtitle: "Dermatological & Healthcare",
    description: "Advanced skincare, sun protection, and restorative clinical formulations.",
    logo: logoUbik,
    color: "from-blue-500/10 to-teal-500/10",
  },
  {
    id: "Pure Cure",
    name: "Pure Cure",
    subtitle: "Nutraceuticals & Wellness",
    description: "Premium multivitamins, daily minerals, and targeted food supplements.",
    logo: logoPureCure,
    color: "from-amber-500/10 to-emerald-500/10",
  },
  {
    id: "Vox Dei Labs",
    name: "Vox Dei Labs",
    subtitle: "Pharmaceutical & Clinical Range",
    description: "Therapeutic supplements, bone strength, and clinical nutrition formulas.",
    logo: logoVoxDei,
    color: "from-blue-600/10 to-indigo-500/10",
  },
];

const products = [
  // UBiK Dermatological & Healthcare Range
  { 
    name: "HyaluGel", 
    img: imgHyaluGel, 
    category: "UBiK", 
    desc: "Hyaluronic Acid Gel (30g) — Non-sticky, non-oily, non-comedogenic aqueous gel", 
    link: "https://puremed.ae" 
  },
  { 
    name: "Z Block SPF 50+", 
    img: imgZBlock, 
    category: "UBiK", 
    desc: "Zinc Oxide Sunscreen Gel (50ml) — UVB SPF 50+, PA+++ Broad spectrum, paraben-free & water resistant", 
    link: "https://puremed.ae" 
  },
  { 
    name: "Sebonia Serum", 
    img: imgSebonia, 
    category: "UBiK", 
    desc: "Niacinamide Zinc Serum (20ml) — Fades acne spots, pore refining & lightweight oil control", 
    link: "https://puremed.ae" 
  },
  { 
    name: "HydraSun SPF 30", 
    img: imgHydraSun, 
    category: "UBiK", 
    desc: "Moisturising Sunscreen Cream (50g) — UVA/UVB protection, lightweight non-greasy formula", 
    link: "https://puremed.ae" 
  },
  { 
    name: "Lipzlite Cream", 
    img: imgLipzlite, 
    category: "UBiK", 
    desc: "Lip Lightening Cream (15g) — Paraben-free, antioxidant rejuvenating formula for lighter, brighter lips", 
    link: "https://puremed.ae" 
  },
  {
    name: "Aloe Pure Soap",
    img: imgAloePure,
    category: "Pure Cure",
    desc: "Gentle cleansing soap (100g) with aloe vera extract, glycerine and vitamin E for soft, hydrated skin",
    link: "https://puremed.ae"
  },
  {
    name: "Liftage collagen shots ",
    img: imgIfitago,
    category: "UBiK",
    desc: "UBiK beauty cleanser for daily skin care and a fresh, even-looking complexion",
    link: "https://puremed.ae"
  },
  {
    name: "Multi Pure Tablets",
    img: imgMultiPure,
    category: "Pure Cure",
    desc: "Multivitamin, multimineral and essential amino acid food supplement (3 x 10 tablets) — supports immunity, bones & joints, and muscle health",
    link: "https://puremed.ae"
  },
  {
    name: "A2 lite cream",
    img: imgNalite,
    category: "UBiK",
    desc: "Skin lightening cream for a brighter, more even skin tone",
    link: "https://puremed.ae"
  },
  {
    name: "Osteo Pure Tablets",
    img: imgOsteoPure,
    category: "Pure Cure",
    desc: "Food supplement (2 x 10 tablets) with calcium, magnesium, zinc, vitamin D3 and minerals — supports bone health",
    link: "https://puremed.ae"
  },
  {
    name: "Kozi Pure Soap",
    img: imgKoziPure,
    category: "Pure Cure",
    desc: "Kojic acid skin lightening soap for brighter, clearer-looking skin",
    link: "https://puremed.ae"
  },
  {
    name: "Pure B+ Syrup",
    img: imgPureB,
    category: "Pure Cure",
    desc: "Vitamin B complex syrup — supports energy metabolism, nerve function and heart health",
    link: "https://puremed.ae"
  },
  {
    name: "Epishine serum",
    img: imgVitaminC,
    category: "UBiK",
    desc: "Vitamin C serum to brighten dull skin and support a radiant, even-toned complexion",
    link: "https://puremed.ae"
  },
  {
    name: "Yourgain Pro-Hair",
    img: imgYourgain,
    category: "UBiK",
    desc: "Advanced nutrition formula with plant protein for hair health and growth support",
    link: "https://puremed.ae"
  },
  {
    name: "Tricholys Grey Hair Serum",
    img: imgTricholys,
    category: "UBiK",
    desc: "Intensive grey hair serum (30ml) — helps reverse greying and regain natural hair colour",
    link: "https://puremed.ae"
  },

  // Pure Cure Range
  { name: "Pure Biotin", img: imgPureBiotin, category: "Pure Cure", desc: "High-potency hair, skin & nail structural support (30 tablets)", link: "https://puremed.ae/product/pure-cure-pure-biotin-tablets-30-tablets/" },
  { name: "Pure D3 Drop", img: imgPureD3Drop, category: "Pure Cure", desc: "Essential Vitamin D3 liquid drops for rapid absorption (30 ml)", link: "https://puremed.ae/product/pure-cure-pure-d3-drops-30-ml/" },
  { name: "Pure Fert", img: imgPureFert, category: "Pure Cure", desc: "Advanced fertility & antioxidant support complex (60 tablets)", link: "https://puremed.ae/product/pure-cure-pure-fert-tablets-60-tablets/" },
  { name: "Pure Iron", img: imgPureIron, category: "Pure Cure", desc: "Gentle, non-constipating essential iron & red blood cell support (30 tablets)", link: "https://puremed.ae/product/pure-cure-pure-iron-tablets-30-tablets/" },
  { name: "Pure Omega D3", img: imgPureOmegaD3, category: "Pure Cure", desc: "Pure Omega-3 fatty acids enriched with Vitamin D3 (30 softgels)", link: "https://puremed.ae/product/pure-cure-pure-omega-d3-softgel-capsules-30-softgels/" },
  { name: "Pure B Syrup", img: imgPureD3Drop, category: "Pure Cure", desc: "Vitamin B-complex liquid tonic for energy & nerve health (200 ml)", link: "https://puremed.ae/product/pure-cure-pure-b-syrup-200-ml/" },

  // Vox Dei Labs Range
  { name: "Voxrol D3", img: imgVoxrolD3, category: "Vox Dei Labs", desc: "Vitamin D3 1000 IU for immune and bone health (30 tablets)", link: "https://puremed.ae/product/voxrol-d3-tablets-vitamin-d3-1000-iu-30-tablets/" },
  { name: "Vox C", img: imgVoxC, category: "Vox Dei Labs", desc: "Chewable Vitamin C + Zinc + Vitamin D3 triple immune boost (30 tablets)", link: "https://puremed.ae/product/vox-c-chewable-tablets-vitamin-c-zinc-vitamin-d3-30-tablets/" },
  { name: "Ocal D3", img: imgOcalD3, category: "Vox Dei Labs", desc: "Synergistic Calcium + Vitamin D3 clinical formulation (30 tablets)", link: "https://puremed.ae/product/o-cal-d3-tablets-30-tablets/" },
  { name: "Vox B", img: imgVoxB, category: "Vox Dei Labs", desc: "High potency Vitamin B-Forte nerve & vitality tablets (30 tablets)", link: "https://puremed.ae/product/vox-b-forte-tablets-30-tablets/" },
  { name: "Uro Cran", img: imgUroCran, category: "Vox Dei Labs", desc: "Ellirose & D-Mannose urinary tract health protection (30 tablets)", link: "https://puremed.ae/product/uro-cran-tablets-ellirose-d-mannose-cranberry-30-tablets/" },
  { name: "Lacto Vox", img: imgLactoVox, category: "Vox Dei Labs", desc: "Multi-strain probiotic capsules for balanced digestive gut health (30 capsules)", link: "https://puremed.ae/product/lacto-vox-digestive-health-supplement-capsules-30-capsules/" },
];

const Products = () => {
  const [selectedBrand, setSelectedBrand] = useState(null);
  const productsSectionRef = useRef(null);

  const handleBrandClick = (brandId) => {
    if (selectedBrand === brandId) {
      // Clicking the already active brand deselects it
      setSelectedBrand(null);
    } else {
      setSelectedBrand(brandId);
      // Smooth scroll to products section
      setTimeout(() => {
        if (productsSectionRef.current) {
          const yOffset = -100;
          const y = productsSectionRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }, 100);
    }
  };

  const filteredProducts = selectedBrand
    ? products.filter((p) => p.category === selectedBrand)
    : [];

  const activeBrandObj = brands.find((b) => b.id === selectedBrand);

  return (
    <main className="w-full bg-white overflow-x-hidden pt-32 pb-24">
      {/* Header Section */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-12 text-center mb-12">
        <FadeIn>
          <Eyebrow text="Our Offerings" />
          <h1 className="text-4xl lg:text-6xl mb-5 leading-tight max-w-3xl mx-auto">
            Healthcare & Wellness Brands
          </h1>
          <p className="text-charcoal/60 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            We partner with leading pharmaceutical and wellness innovators. Select a brand below to explore their specialized product catalogue.
          </p>
        </FadeIn>

        {/* Brand Logos Grid */}
        <FadeIn delay={0.15} className="mt-12 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {brands.map((brand) => {
              const isSelected = selectedBrand === brand.id;
              const count = products.filter((p) => p.category === brand.id).length;

              return (
                <button
                  key={brand.id}
                  onClick={() => handleBrandClick(brand.id)}
                  type="button"
                  className={`group relative text-left rounded-3xl p-6 lg:p-7 transition-all duration-300 flex flex-col items-center cursor-pointer border ${
                    isSelected
                      ? "bg-white border-medical-teal shadow-[0_16px_40px_rgba(26,117,150,0.18)] ring-4 ring-medical-teal/20 -translate-y-1.5"
                      : "bg-off-white/60 border-gray-200/90 hover:bg-white hover:border-medical-teal/60 hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1"
                  }`}
                >
                  {/* Active Indicator Badge */}
                  {isSelected && (
                    <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-medical-teal text-white text-xs font-semibold shadow-sm">
                      <Check className="w-3.5 h-3.5" />
                      Active
                    </span>
                  )}

                  {/* Brand Logo Container */}
                  <div className="w-full h-32 bg-white rounded-2xl flex items-center justify-center p-5 mb-5 shadow-[0_2px_10px_rgb(0,0,0,0.02)] border border-gray-100 group-hover:border-medical-teal/30 transition-colors">
                    <img
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      className={`max-h-24 max-w-[85%] object-contain transition-transform duration-300 ${
                        isSelected ? "scale-105" : "group-hover:scale-105"
                      }`}
                    />
                  </div>

                  {/* Brand Information */}
                  <h3 className="text-2xl font-bold text-charcoal mb-1 text-center group-hover:text-medical-teal transition-colors">
                    {brand.name}
                  </h3>
                  <p className="text-xs font-semibold text-medical-teal tracking-wide uppercase mb-2 text-center">
                    {brand.subtitle}
                  </p>
                  <p className="text-xs text-charcoal/65 text-center leading-relaxed font-light mb-5 line-clamp-2">
                    {brand.description}
                  </p>

                  {/* Action Bar */}
                  <div className="mt-auto w-full pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs font-medium px-3 py-1 bg-gray-100 rounded-full text-charcoal/70">
                      {count} Products
                    </span>
                    <span
                      className={`text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                        isSelected
                          ? "text-medical-teal"
                          : "text-charcoal/60 group-hover:text-medical-teal"
                      }`}
                    >
                      {isSelected ? "Viewing" : "Explore"}
                      <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? "rotate-90" : "group-hover:translate-x-1"}`} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </FadeIn>
      </section>

      {/* Products Display Section */}
      <section ref={productsSectionRef} className="max-w-[1440px] mx-auto px-4 lg:px-12 pt-4">
        <AnimatePresence mode="wait">
          {selectedBrand && (
            /* Selected Brand Products View */
            <motion.div
              key={selectedBrand}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="w-full"
            >
              {/* Active Brand Bar */}
              <div className="mb-10 p-6 rounded-2xl bg-off-white border border-gray-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4 text-center sm:text-left">
                  <div className="w-14 h-14 bg-white rounded-xl p-2 border border-gray-200 flex items-center justify-center shrink-0">
                    <img
                      src={activeBrandObj?.logo}
                      alt={selectedBrand}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 justify-center sm:justify-start">
                      <span className="text-xs uppercase tracking-wider text-medical-teal font-bold">
                        Filtered By Brand
                      </span>
                      <span className="text-gray-300">•</span>
                      <span className="text-xs text-charcoal/60">
                        {filteredProducts.length} {filteredProducts.length === 1 ? "Product" : "Products"}
                      </span>
                    </div>
                    <h2 className="text-2xl lg:text-3xl font-bold text-charcoal">
                      {selectedBrand} Range
                    </h2>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedBrand(null)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white border border-gray-200 text-charcoal/70 hover:text-medical-teal hover:border-medical-teal transition-all cursor-pointer shadow-sm"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Clear Filter
                  </button>
                </div>
              </div>

              {/* Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {filteredProducts.map((prod, i) => (
                  <motion.div
                    key={`${prod.name}-${selectedBrand}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.04 * (i % 8) }}
                    className="group"
                  >
                    <a
                      href={prod.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white rounded-[24px] p-8 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.04)] hover:shadow-[0_14px_40px_rgba(26,117,150,0.12)] hover:border-medical-teal/40 transition-all flex flex-col items-center h-full block cursor-pointer"
                    >
                      <div className="h-48 w-full bg-off-white rounded-xl mb-6 flex items-center justify-center overflow-hidden p-4">
                        <img
                          src={prod.img}
                          className="h-36 object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                          alt={prod.name}
                        />
                      </div>
                      <h4 className="text-xl font-bold text-center w-full text-charcoal mb-2 group-hover:text-medical-teal transition-colors">
                        {prod.name}
                      </h4>
                      {prod.desc && (
                        <p className="text-xs text-charcoal/60 text-center mb-5 font-light leading-relaxed line-clamp-2">
                          {prod.desc}
                        </p>
                      )}
                      <div className="mt-auto w-full pt-4 border-t border-gray-50 flex items-center justify-between">
                        <span className="px-3 py-1 bg-medical-teal/10 text-medical-teal text-[11px] font-semibold rounded-full uppercase tracking-wider">
                          {prod.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-charcoal/50 group-hover:text-medical-teal transition-colors font-medium">
                          Details
                          <ExternalLink className="w-3 h-3" />
                        </span>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
      {/* PureMed Online Store CTA Banner */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-12 mt-20 mb-8">
        <FadeIn delay={0.15}>
          <div className="relative rounded-[36px] overflow-hidden bg-gradient-to-r from-medical-blue via-medical-teal to-[#12d287] p-10 md:p-16 text-white shadow-2xl">
            <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-white/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur text-white text-xs font-semibold mb-6">
                <ShoppingBag className="w-3.5 h-3.5 text-white" />
                <span>Official Online Pharmacy Store</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-bold mb-5 text-white leading-tight">
                Shop Our Complete Healthcare & Wellness Catalogue Online
              </h2>
              
              <p className="text-white/95 text-base md:text-lg font-light leading-relaxed mb-8 max-w-2xl">
                Looking to order directly? PureMed is our certified online pharmacy platform. Explore thousands of genuine pharmaceutical medicines, clinical dermatology ranges (UBiK, Pure Cure, Vox Dei), and health supplements with express UAE delivery.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://puremed.ae"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-white text-medical-blue font-bold px-9 py-4 rounded-full text-sm hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] hover:-translate-y-1 transition-all duration-300"
                >
                  <span>Visit puremed.ae Online Store</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-medium px-7 py-4 rounded-full text-sm transition-all duration-300"
                >
                  <span>Inquire for Bulk Orders</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Trust highlights */}
              <div className="mt-10 pt-8 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-medium text-white/90">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-white" />
                  <span>Express UAE Doorstep Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-white" />
                  <span>100% Genuine Certified Products</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-white" />
                  <span>Exclusive Partner Brand Lines</span>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </main>
  );
};

export default Products;
