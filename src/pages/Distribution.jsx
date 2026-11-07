import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Building2, CheckCircle2, TrendingUp, Globe2, ShoppingBag, ExternalLink, ArrowRight } from "lucide-react";
import heroMapImg from "../assets/images/uae_distribution_map.jpg";
import logisticsImg from "../assets/images/pharma_logistics.jpg";

import supplier1 from "../assets/suppliers/supplier-1.png";
import supplier2 from "../assets/suppliers/supplier-2.png";
import supplier3 from "../assets/suppliers/supplier-3.png";
import supplier4 from "../assets/suppliers/supplier-4.png";
import supplier5 from "../assets/suppliers/supplier-5.png";
import supplier6 from "../assets/suppliers/supplier-6.png";
import supplier7 from "../assets/suppliers/supplier-7.png";
import supplier8 from "../assets/suppliers/supplier-8.png";
import supplier9 from "../assets/suppliers/supplier-9.png";
import supplier10 from "../assets/suppliers/supplier-10.png";
import supplier12 from "../assets/suppliers/supplier-12.png";
import supplier13 from "../assets/suppliers/supplier-13.png";
import supplier14 from "../assets/suppliers/supplier-14.png";

import alkhawaneej from "../assets/customers/alkhawaneej.png";
import city from "../assets/customers/city.png";
import makkah from "../assets/customers/makkah.png";
import med7 from "../assets/customers/med7.png";
import mpc from "../assets/customers/mpc.png";
import rightHealth from "../assets/customers/right-health.png";
import sharq from "../assets/customers/sharq.png";
import shifa from "../assets/customers/shifa.png";
import thumbay from "../assets/customers/thumbay.png";

const customers = [
  alkhawaneej,
  city,
  makkah,
  med7,
  mpc,
  rightHealth,
  sharq,
  shifa,
  thumbay,
];

const suppliers = [
  supplier1,
  supplier2,
  supplier3,
  supplier4,
  supplier5,
  supplier6,
  supplier7,
  supplier8,
  supplier9,
  supplier10,
  supplier12,
  supplier13,
  supplier14,
];

const FadeIn = ({ children, delay = 0, direction = "up", className = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const yOffset = direction === "up" ? 40 : direction === "down" ? -40 : 0;
  const xOffset = direction === "left" ? 40 : direction === "right" ? -40 : 0;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset, x: xOffset }}
      animate={
        isInView
          ? { opacity: 1, y: 0, x: 0 }
          : { opacity: 0, y: yOffset, x: xOffset }
      }
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const LogoSlider = ({ logos, altPrefix, highlightIndexes = [] }) => {
  const sliderRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    let animationFrameId;
    const scroll = () => {
      const el = sliderRef.current;
      if (el) {
        el.scrollLeft += 1;
        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft = 0;
        }
      }
      animationFrameId = requestAnimationFrame(scroll);
    };
    animationFrameId = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered]);

  return (
    <div className="relative -mx-4 px-4 lg:mx-0 lg:px-0">
      <div
        ref={sliderRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="flex space-x-6 overflow-x-auto pb-8 pt-4 items-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {[...logos, ...logos].map((logo, i) => (
          <div
            key={i}
            className={`w-[184px] min-w-[184px] md:w-[253px] md:min-w-[253px] h-32 md:h-40 bg-white rounded-2xl border transition-all flex items-center justify-center p-6 shrink-0 ${
              highlightIndexes.includes(i % logos.length)
                ? "border-medical-teal shadow-[0_8px_30px_rgba(18,210,135,0.25)] ring-2 ring-medical-teal/20 scale-105 z-10 relative"
                : "border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:border-medical-teal hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] hover:-translate-y-1"
            }`}
          >
            <img
              src={logo}
              alt={`${altPrefix} ${(i % logos.length) + 1}`}
              className="w-full h-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

const features = [
  {
    title: "Nationwide Coverage",
    desc: "Serving all 7 Emirates with an efficient, fast-acting logistical network.",
    icon: Globe2,
  },
  {
    title: "Trusted by Government",
    desc: "Proudly supplying to 19+ Government institutions and hospitals.",
    icon: Building2,
  },
  {
    title: "Assured Quality",
    desc: "Strict adherence to storage and transportation guidelines maintaining product integrity.",
    icon: CheckCircle2,
  },
  {
    title: "Scalable Operations",
    desc: "Fully equipped to handle wholesale distributions of any scale with precision.",
    icon: TrendingUp,
  },
];

const Distribution = () => {
  return (
    <main className="w-full bg-white overflow-x-hidden pb-20">
      {/* Hero */}
      <section className="relative w-full h-[65vh] min-h-[500px] lg:min-h-[600px] flex items-center overflow-hidden mb-20 bg-[#121212]">
        {/* Background Image (Right) */}
        <div className="absolute inset-0 z-0 flex justify-end">
          <div className="w-full lg:w-[60%] h-full">
            <img
              src={heroMapImg}
              alt="Distribution Network"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Solid Color Overlay (Left) - Tablet & Desktop */}
        <div
          className="absolute inset-0 z-10 bg-medical-teal w-full md:w-[75%] lg:w-[65%] h-full hidden md:block"
          style={{ clipPath: "polygon(0 0, 100% 0, 85% 100%, 0% 100%)" }}
        ></div>

        {/* Mobile Gradient Overlay */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-medical-teal via-medical-teal/80 to-transparent md:hidden"></div>
        {/* Desktop Overlay */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-medical-teal from-50% via-medical-teal/80 via-60% to-transparent hidden md:block"></div>

        {/* Content */}
        <div className="relative z-30 max-w-[1440px] mx-auto px-6 lg:px-12 w-full mt-16 lg:mt-0">
          <div className="max-w-xl text-white">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl lg:text-7xl font-bold mb-6 font-display text-white"
            >
              Distribution
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/90 text-lg md:text-xl font-light leading-relaxed"
            >
              All divisions strive to deliver the best healthcare products and
              services from around the world into the dynamic and fast-growing
              UAE healthcare ecosystem.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Empowering Healthcare Providers */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-12 mb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn
            direction="right"
            className="rounded-[32px] overflow-hidden shadow-2xl h-[500px]"
          >
            <img
              src={logisticsImg}
              alt="Pharmaceutical Logistics Center"
              className="w-full h-full object-cover"
            />
          </FadeIn>

          <FadeIn direction="left">
            <h2 className="text-3xl lg:text-4xl mb-8">
              Empowering Healthcare Providers
            </h2>
            <div className="space-y-6">
              {features.map((item, i) => (
                <div key={i} className="flex items-start">
                  <div className="w-12 h-12 rounded-xl bg-medical-teal/10 flex items-center justify-center shrink-0 mr-5 mt-1">
                    <item.icon className="w-6 h-6 text-medical-teal" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-1">{item.title}</h4>
                    <p className="text-charcoal/60 font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Suppliers */}
      <section className="bg-off-white py-24">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-12">
          <div className="text-center mb-16">
            <FadeIn>
              <h2 className="text-3xl lg:text-5xl mb-6">Our Suppliers</h2>
              <p className="text-charcoal/60 text-lg max-w-2xl mx-auto font-light">
                We exclusively distribute products from world-renowned brands
                and our trusted in-house labels.
              </p>
            </FadeIn>
          </div>

          <FadeIn>
            <LogoSlider
              logos={suppliers}
              altPrefix="Supplier"
              highlightIndexes={[4, 5]}
            />
          </FadeIn>
        </div>
      </section>

      {/* Customers */}
      <section className="bg-off-white py-24">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-12">
          <div className="text-center mb-16">
            <FadeIn>
              <h2 className="text-3xl lg:text-5xl mb-6">Our Customers</h2>
              <p className="text-charcoal/60 text-lg max-w-2xl mx-auto font-light">
                Trusted by leading hospitals, clinics, and healthcare providers
                across the region.
              </p>
            </FadeIn>
          </div>

          <FadeIn>
            <LogoSlider logos={customers} altPrefix="Customer" />
          </FadeIn>
        </div>
      </section>

      {/* PureMed CTA Section */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-12 mt-12 mb-8">
        <FadeIn>
          <div className="relative rounded-[36px] overflow-hidden bg-gradient-to-r from-medical-blue via-medical-teal to-[#12d287] p-10 md:p-16 text-white shadow-2xl">
            <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-white/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur text-white text-xs font-semibold mb-6">
                <ShoppingBag className="w-3.5 h-3.5 text-white" />
                <span>Shop Distributed Brands</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-bold mb-5 text-white leading-tight">
                Order Authentic Products from Our Distributed Brands Online
              </h2>
              
              <p className="text-white/95 text-base md:text-lg font-light leading-relaxed mb-8 max-w-2xl">
                Looking for individual or wholesale products from our trusted partner brands like UBiK, Pure Cure, and Vox Dei Labs? Access our full portfolio available for instant delivery across the UAE at <span className="font-semibold underline decoration-white/40">puremed.ae</span>.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://puremed.ae"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-white text-medical-blue font-bold px-9 py-4 rounded-full text-sm hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] hover:-translate-y-1 transition-all duration-300"
                >
                  <span>Shop Distributed Brands on puremed.ae</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-medium px-7 py-4 rounded-full text-sm transition-all duration-300"
                >
                  <span>Wholesale Inquiries</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </main>
  );
};

export default Distribution;
