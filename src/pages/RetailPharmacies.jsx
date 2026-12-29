import { useRef, useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const googleMapsMarkerHtml = `
  <svg viewBox="0 0 32 42" width="28" height="38" xmlns="http://www.w3.org/2000/svg">
    <path fill="#EA4335" stroke="#C5221F" stroke-width="1" d="M16 0C7.16 0 0 7.16 0 16c0 10.4 16 26 16 26s16-15.6 16-26C32 7.16 24.84 0 16 0zm0 21.6c-3.09 0-5.6-2.51-5.6-5.6s2.51-5.6 5.6-5.6 5.6 2.51 5.6 5.6-2.51 5.6-5.6 5.6z"/>
  </svg>
`;

const redIcon = new L.divIcon({
  html: googleMapsMarkerHtml,
  className: 'custom-google-marker',
  iconSize: [28, 38],
  iconAnchor: [14, 38],
  popupAnchor: [0, -38],
});
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Store, Play, Pause, ShieldCheck, Pill, Clock, HeartHandshake, Navigation, Zap, Truck, BadgeCheck, ExternalLink, Sparkles } from "lucide-react";
import promoVideo from "../assets/video.mp4";
import logo from "../assets/logo.png";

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

const Eyebrow = ({ text }) => (
  <div className="flex items-center space-x-3 mb-6">
    <div className="h-[2px] w-6 bg-medical-teal rounded-full" />
    <span className="text-xs font-bold tracking-[0.15em] capitalize text-charcoal/70">
      {text}
    </span>
  </div>
);

const features = [
  {
    icon: Zap,
    badge: "Express Delivery",
    title: "Ultra-Fast Delivery",
    description:
      "When health can't wait, enjoy rapid 25–45 minute delivery across Ajman and express doorstep delivery throughout the UAE via puremed.ae.",
  },
  {
    icon: ShieldCheck,
    badge: "100% Genuine",
    title: "MOH-Approved Genuine Medicines",
    description:
      "Every medication, supplement, and skincare item is directly sourced from licensed pharmaceutical manufacturers with strict temperature-controlled storage.",
  },
  {
    icon: HeartHandshake,
    badge: "Expert Care",
    title: "Licensed Pharmacists on Call",
    description:
      "Get personalized dosage advice, prescription verification, and friendly health consultations directly from our qualified in-store and online pharmacists.",
  },
  {
    icon: Pill,
    badge: "Full Range",
    title: "Comprehensive Health & Skincare",
    description:
      "From daily prescription treatments and pediatric formulas to exclusive clinical dermatology ranges including UBiK, Pure Cure, and Vox Dei.",
  },
  {
    icon: Store,
    badge: "Convenient",
    title: "Convenient Neighborhood Branches",
    description:
      "Strategically located pharmacies across Ajman with 24/7 service at key branches, dedicated parking, and easy click-and-collect options.",
  },
  {
    icon: BadgeCheck,
    badge: "Trusted Value",
    title: "Transparent & Affordable Pricing",
    description:
      "Honest pricing, regular wellness promotions, and a patient-first ethos that treats your family's health with the care and empathy it deserves.",
  },
];

const pharmacies = [
  {
    name: "Dar Al Shifa Pharmacy",
    address: "Liwara 2, 6355, Ajman, AE",
    phone: "+971 6 742 8119",
    mobile: "+971 50 246 1727",
  },
  {
    name: "Dar Al Sai Pharmacy",
    address: "Al Khartoum St, Rawdha 3, Ajman",
    phone: "+971 6 747 0590",
    mobile: "+971 58 535 2999",
  },
  {
    name: "Dar Al Mubarak Pharmacy",
    address: "Falcon Towers, Rashediya 2, Ajman",
    phone: "+971 6 747 7590",
    mobile: "+971 56 484 1909",
  },
  {
    name: "Dar Al Shifa (Br. 2)",
    address: "Al Owan, Al Nakhil 1, Ajman",
    phone: "+971 6 742 8119",
    mobile: "+971 50 246 1727",
  },
  {
    name: "Al Meydan Pharmacy",
    address: "Garden City, Al Hamidiya 1, Ajman",
    phone: "+971 6 742 0590",
    mobile: "+971 56 581 6233",
  },
  {
    name: "Dar Al Shifa Pharmacy (Br. 1)",
    address: "Al Bustan - Liwara 1, Ajman",
    phone: "+971 6 740 0590",
    mobile: "+971 54 547 4694",
  },
];

const mapLocations = [
  {
    name: "Dar Al Shifa Pharmacy (Liwara 2)",
    address: "Liwara 2, عجمان, 6355, إمارة عجمان, AE",
    url: "https://www.google.com/maps/search/Dar%20Al%20Shifa%20Pharmacy/@25.40896987915039,55.44704818725586,17z?hl=en",
    coords: [25.408970, 55.447048],
    phone: "+971 6 742 8119",
    hours: "8:00 AM - 12:00 AM"
  },
  {
    name: "Dar Al Sai Pharmacy (Puremed)",
    address: "Al Khartoum St, Al Rawda 3, Ajman, UAE",
    url: "https://maps.app.goo.gl/2Gp3BXUBsj1TQv988",
    coords: [25.42304015290062, 55.53713521298135],
    phone: "+971 6 747 0590",
    hours: "8:00 AM - 12:00 AM"
  },
  {
    name: "Dar Al Mubarak Pharmacy",
    address: "Falcon Towers - A5 - B1 1st Floor, Al Rashidiya 2, Ajman, UAE",
    url: "https://maps.app.goo.gl/eKZsYJJN2NhjELZeA?g_st=iw",
    coords: [25.39881382884625, 55.44887631929309],
    phone: "+971 6 747 7590",
    hours: "8:30 AM - 11:30 PM"
  },
  {
    name: "Dar Al Shifa (Br. 2)",
    address: "Al Owan - Al Nakhil 1, Ajman, UAE",
    url: "https://maps.app.goo.gl/81Uuz8smvCgiEAcY8?g_st=iwb",
    coords: [25.41544745531094, 55.44390004298807],
    phone: "+971 6 742 8119",
    hours: "8:00 AM - 12:00 AM"
  },
  {
    name: "Al Meydan Pharmacy",
    address: "J2 Building, Garden City, Al Jerf Gardens Area, Al Hamidiya 1, Ajman, UAE",
    url: "https://maps.app.goo.gl/Vek5rNGoqDHRmPKm8?g_st=awb",
    coords: [25.403867200064443, 55.508433709917334],
    phone: "+971 6 742 0590",
    hours: "8:00 AM - 11:00 PM"
  },
  {
    name: "Dar Al Shifa Pharmacy (Br. 1)",
    address: "Al Bustan - Liwara 1, Ajman, UAE",
    url: "https://maps.app.goo.gl/cMyh3yYZejXJpuTBA",
    coords: [25.414798024341202, 55.44570475594864],
    phone: "+971 6 740 0590",
    hours: "Open 24 Hours"
  }
];

const MapUpdater = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, 15, { animate: true, duration: 1.5 });
  }, [center, map]);
  return null;
};

const RetailPharmacies = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeLocation, setActiveLocation] = useState(0);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <main className="w-full bg-white overflow-x-hidden pt-32 pb-20">
      {/* Hero Section */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-12 text-center mb-16">
        <FadeIn>
          <h1 className="text-4xl lg:text-5xl mb-6 leading-tight max-w-4xl mx-auto text-charcoal font-bold">
            As the UAE's fastest-growing pharmacy chain, we don't just provide medicines
          </h1>
          <p className="text-charcoal/70 text-lg max-w-3xl mx-auto font-light mb-16">
            We deliver instant health solutions. With our ultra-fast 25-minute delivery and easy in-store pickup, your wellness is always within reach.
          </p>

          <div className="relative w-full max-w-5xl mx-auto rounded-[32px] overflow-hidden shadow-[0_12px_40px_rgb(0,0,0,0.12)] group">
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto"
            >
              <source src={promoVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={togglePlay}
                className="bg-white/90 backdrop-blur text-medical-teal p-3 rounded-full shadow-lg hover:bg-white hover:scale-105 transition-all flex items-center justify-center cursor-pointer"
                aria-label={isPlaying ? "Pause video" : "Play video"}
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 fill-current" />
                ) : (
                  <Play className="w-6 h-6 fill-current" />
                )}
              </button>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Pharmacy Branches Grid */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-12">
        <div className="flex overflow-x-auto snap-x snap-mandatory pb-8 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {pharmacies.map((pharmacy, i) => (
            <FadeIn
              key={i}
              delay={0.1 * i}
              className="group min-w-[85%] sm:min-w-[400px] md:min-w-0 snap-center snap-always"
            >
              <div className="bg-white rounded-[24px] p-8 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] transition-all h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 group-hover:-rotate-12 duration-500">
                  <Store className="w-32 h-32" />
                </div>

                <div className="relative z-10">
                  <div className="w-14 h-14 bg-medical-teal/10 rounded-2xl flex items-center justify-center mb-6">
                    <Store className="w-6 h-6 text-medical-teal" />
                  </div>

                  <h3 className="text-2xl font-bold mb-6 text-charcoal">
                    {pharmacy.name}
                  </h3>

                  <div className="space-y-4">
                    <div className="flex items-start">
                      <MapPin className="w-5 h-5 text-medical-teal mr-3 shrink-0 mt-0.5" />
                      <p className="text-charcoal/70 font-light">
                        {pharmacy.address}
                      </p>
                    </div>
                    <div className="flex items-start">
                      <Phone className="w-5 h-5 text-medical-teal mr-3 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-charcoal/70 font-light mb-1">
                          Landline:{" "}
                          <a
                            href={`tel:${pharmacy.phone.replace(/\s+/g, "")}`}
                            className="hover:text-medical-teal transition-colors"
                          >
                            {pharmacy.phone}
                          </a>
                        </p>
                        <p className="text-charcoal/70 font-light">
                          Mobile:{" "}
                          <a
                            href={`tel:${pharmacy.mobile.replace(/\s+/g, "")}`}
                            className="hover:text-medical-teal transition-colors"
                          >
                            {pharmacy.mobile}
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Mid-Page Quick PureMed CTA */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-12 mt-16">
        <FadeIn delay={0.2}>
          <div className="bg-gradient-to-r from-[#2b6ba1] to-[#12d287] rounded-[32px] p-8 md:p-12 text-center text-white shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-white/10 mix-blend-overlay"></div>
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/20 text-white text-xs font-semibold uppercase tracking-wider mb-4">
                <Truck className="w-3.5 h-3.5" /> Fast Delivery Across UAE
              </span>
              <h2 className="text-2xl md:text-4xl font-bold mb-4 text-white">
                Shop Online from Home on PureMed.ae
              </h2>
              <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8 font-light">
                Can't make it to one of our locations? Discover our complete
                range of healthcare and wellness products online and enjoy
                convenient home delivery across the UAE.
              </p>
              <a
                href="https://puremed.ae"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-[#2b6ba1] font-semibold rounded-full py-4 px-10 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:-translate-y-1 transition-all duration-300"
              >
                <span>Visit puremed.ae</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Map Section */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-12 mt-32">
        <FadeIn>
          <div className="text-center mb-10">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-charcoal">
              Our Locations
            </h2>
            <p className="text-charcoal/60 text-lg max-w-2xl mx-auto font-light">
              Find an Al Khaleej pharmacy branch near you
            </p>
          </div>
          
          <div className="w-full h-[650px] flex flex-col md:flex-row bg-white rounded-2xl overflow-hidden shadow-[0_8px_40px_rgb(0,0,0,0.08)] border border-gray-100 z-0 relative">
            {/* List side */}
            <div className="w-full md:w-1/3 lg:w-[400px] h-[400px] md:h-full overflow-y-auto border-r border-gray-100 p-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {mapLocations.map((loc, i) => (
                <div 
                  key={i} 
                  className={`p-6 mb-4 rounded-xl cursor-pointer transition-all border ${activeLocation === i ? 'border-medical-blue bg-medical-blue/5 shadow-sm' : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'}`}
                  onClick={() => setActiveLocation(i)}
                >
                  <div className="flex justify-between items-start">
                    <div className="pr-4">
                      <h4 className="font-bold text-[15px] text-[#1b3b5c] mb-1.5 uppercase leading-tight">{loc.name}</h4>
                      <p className="text-xs text-gray-500 mb-4">{loc.address}</p>
                      
                      <div className="flex flex-col space-y-2 mb-6">
                        <div className="flex items-center text-xs text-gray-500">
                          <Phone className="w-4 h-4 mr-2.5 text-medical-teal" />
                          <span>{loc.phone}</span>
                        </div>
                        <div className="flex items-center text-xs text-gray-500">
                          <Clock className="w-4 h-4 mr-2.5 text-medical-teal" />
                          <span className={loc.hours === "Open 24 Hours" ? "text-green-600 font-medium" : ""}>{loc.hours}</span>
                        </div>
                      </div>

                      <a href={loc.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-5 py-2.5 border border-gray-200 rounded-full text-xs text-medical-blue font-bold hover:border-medical-blue hover:bg-medical-blue/5 transition-colors" onClick={(e) => e.stopPropagation()}>
                        View details
                      </a>
                    </div>
                    <div className="text-medical-blue shrink-0 mt-1">
                      <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center bg-white shadow-sm">
                        <Navigation className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map side */}
            <div className="w-full md:w-2/3 lg:flex-1 h-[300px] md:h-full z-0 relative bg-gray-100">
              <MapContainer center={[25.40, 55.45]} zoom={12} scrollWheelZoom={false} className="w-full h-full z-0 relative">
                <TileLayer
                  attribution='&copy; Google Maps'
                  url="https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
                />
                <MapUpdater center={mapLocations[activeLocation].coords} />
                {mapLocations.map((loc, i) => (
                  <Marker key={i} position={loc.coords} icon={redIcon}>
                    <Popup>
                      <div className="font-sans">
                        <strong className="block mb-1 text-charcoal">{loc.name}</strong>
                        <span className="block text-xs text-gray-500 mb-2">{loc.address}</span>
                        <a 
                          href={loc.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-medical-teal hover:underline text-sm font-medium"
                        >
                          Open in Google Maps
                        </a>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Why Choose Us Section */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-12 mt-32">
        <div className="bg-medical-teal/[0.03] rounded-[40px] p-8 md:p-14 lg:p-20 border border-medical-teal/10">
          <div className="text-center mb-16">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-medical-teal/10 text-medical-teal text-xs font-bold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5" /> Patient-First Care
              </div>
              <h2 className="text-3xl lg:text-5xl mb-5 text-charcoal font-bold">
                Why Choose Us
              </h2>
              <p className="text-charcoal/65 text-lg max-w-2xl mx-auto font-light leading-relaxed">
                Combining prompt healthcare delivery, genuine medications, and certified pharmacist expertise to care for you and your family.
              </p>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <FadeIn
                  key={i}
                  delay={0.08 * i}
                  className="bg-white rounded-[24px] p-8 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all flex flex-col justify-between border border-gray-100 group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-14 h-14 bg-medical-teal/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-6 h-6 text-medical-teal" />
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-medical-teal bg-medical-teal/10 px-3 py-1 rounded-full">
                        {feature.badge}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-charcoal group-hover:text-medical-teal transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-charcoal/70 font-light leading-relaxed text-sm">
                      {feature.description}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* PureMed Conversion Banner (Final CTA) */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-12 mt-20">
        <FadeIn delay={0.15}>
          <div className="relative rounded-[36px] overflow-hidden bg-gradient-to-r from-medical-blue via-medical-teal to-[#12d287] p-10 md:p-16 text-white shadow-2xl">
            <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-white/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur text-white text-xs font-semibold mb-6">
                <Zap className="w-3.5 h-3.5 text-white" />
                <span>Need Medicines Now? Order Online in Minutes</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-bold mb-5 text-white leading-tight">
                Get Your Prescriptions & Healthcare Products Delivered Fast
              </h2>
              
              <p className="text-white/95 text-base md:text-lg font-light leading-relaxed mb-8 max-w-2xl">
                Skip the lines. Browse thousands of authentic medicines, clinical supplements, and personal care products on <span className="font-semibold text-white underline decoration-white/40">puremed.ae</span> with fast delivery straight to your doorstep across the UAE.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://puremed.ae"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-white text-medical-blue font-bold px-9 py-4 rounded-full text-sm hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] hover:-translate-y-1 transition-all duration-300"
                >
                  <span>Order Now on puremed.ae</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                
                <a
                  href="tel:+97167428119"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-medium px-7 py-4 rounded-full text-sm transition-all duration-300"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Pharmacy Directly</span>
                </a>
              </div>

              {/* Trust Badges */}
              <div className="mt-10 pt-8 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-medium text-white/90">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-white" />
                  <span>25–45 Min Express Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-white" />
                  <span>100% Genuine & MOH Approved</span>
                </div>
                <div className="flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4 text-white" />
                  <span>Certified Pharmacist Support</span>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </main>
  );
};

export default RetailPharmacies;
