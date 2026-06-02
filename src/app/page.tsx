"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import RateCard from "@/components/RateCard";

export default function Home() {
  const marqueeText = "SOCIAL MEDIA MANAGEMENT AGENCY FOR F&B ENTERPRISES •";

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col font-sans overflow-x-hidden uppercase">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-between p-8 md:p-16 border-b border-muted">
        {/* Abstract Background Shapes (Simulated with simple SVG lines) */}
        <div className="absolute inset-0 pointer-events-none opacity-10 overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
             <path d="M120 0 L0 120 M80 -20 L-20 80 M100 40 L40 100" stroke="currentColor" strokeWidth="0.1" fill="none" />
             <polygon points="60,20 100,60 80,80 40,40" stroke="currentColor" strokeWidth="0.1" fill="none" />
          </svg>
        </div>

        {/* Top bar */}
        <div className="flex justify-end items-start relative z-10">
          <div className="flex items-center gap-6">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tighter flex items-center gap-3">
               <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M2 12l10-10 10 10-10 10z"/></svg> 
               SEKAVAL <span className="font-light">HUB</span>
            </h1>
            <Plus className="w-8 h-8 stroke-1 text-neutral-400" />
          </div>
        </div>

        {/* Center Text */}
        <div className="flex-1 flex items-center relative z-10 mt-12 md:mt-24">
          <motion.h2 
             initial={{ opacity: 0, y: 100 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
             className="text-6xl md:text-[9rem] leading-[0.9] font-medium tracking-tighter"
          >
            Creative<br/>
            Company<br/>
            Profile &<br/>
            Portfolio
          </motion.h2>
        </div>

        {/* Bottom bar */}
        <div className="flex justify-between items-end relative z-10 text-xs md:text-sm tracking-widest text-neutral-400 leading-relaxed">
           <div>
              FEBRUARY<br/>
              2025<br/>
              (UPDATED)
           </div>
           <div className="text-right">
              SOCIAL MEDIA<br/>
              CREATIVE AGENCY
           </div>
        </div>
      </section>

      {/* 2. About Section */}
      <section className="border-b border-muted bg-background">
        {/* Marquee */}
        <div className="border-b border-muted py-6 md:py-8 overflow-hidden flex bg-foreground text-background">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 25, repeat: Infinity }}
            className="flex whitespace-nowrap text-xl md:text-4xl font-medium tracking-tighter w-max"
          >
            {[...Array(10)].map((_, i) => (
              <span key={i} className="mr-8">{marqueeText}</span>
            ))}
          </motion.div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-asym-1">
          {/* Left Side */}
          <div className="p-8 md:p-16 border-b lg:border-b-0 lg:border-r border-muted flex flex-col gap-12 justify-center">
            <h3 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none">
               SOCIAL MEDIA<br/>
               MANAGEMENT<br/>
               AGENCY
            </h3>
            <div className="relative rounded-[2rem] overflow-hidden aspect-video bg-muted border border-muted">
               <img src="/images/fnb_photoshoot.png" alt="F&B Photoshoot" className="object-cover w-full h-full grayscale hover:grayscale-0 transition-smooth" />
            </div>
            <h4 className="text-5xl md:text-7xl font-bold tracking-tighter">About<br/>Us</h4>
          </div>

          {/* Right Side */}
          <div className="p-8 md:p-24 flex flex-col justify-center">
             <div className="w-24 h-1 bg-foreground mb-16"></div>
             <p className="text-3xl md:text-5xl font-medium leading-[1.1] mb-12 normal-case tracking-tight text-neutral-200">
               Welcome to Sekaval Hub, your ultimate partner in the vibrant world of social media management, catering specifically to the dynamic needs of F&B enterprises.
             </p>
             <p className="text-lg md:text-xl text-neutral-400 normal-case tracking-tight leading-relaxed">
               At Sekaval, we blend innovation with visually creative content, devising engaging campaigns, and leveraging strategic insights to captivate audiences. With a team deeply rooted in creativity and a passion for Art, we don't just manage social media; we craft immersive experiences that celebrate flavors, ignite conversations, and elevate brands to new heights.
             </p>
          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <section className="p-8 md:p-24 border-b border-muted">
         <div className="flex justify-end mb-16 md:mb-32">
            <ArrowUpRight className="w-12 h-12 md:w-16 md:h-16 text-muted stroke-1" />
         </div>
         
         <div className="border-t border-b border-muted py-8 md:py-12 mb-16 md:mb-32">
            <h2 className="text-6xl md:text-[8rem] font-bold tracking-tighter leading-none">OUR SERVICES</h2>
         </div>

         <div className="flex flex-col">
            {[
              {
                num: "1",
                title: "Social Media\nManagement",
                desc: "Our team curates compelling content, engages with your audience, and drives growth with data-driven strategies. From crafting captivating posts to analyzing performance metrics, we handle every aspect to ensure your brand stands out in the digital landscape."
              },
              {
                num: "2",
                title: "Product\nPhotography &\nVideography",
                desc: "We bring your products into the spotlight with our expert photography and videography services. Our team crafts stunning visuals that not only showcase your product's finest details but also tell its unique story. From the perfect shot to captivating video content, we ensure every angle highlights your product's strengths and appeals."
              },
              {
                num: "3",
                title: "Branding\n(Activation -\nAwareness)",
                desc: "Our approach blends strategic insight with creative flair to craft compelling brand narratives and dynamic activation campaigns. Whether you're launching a new brand or revitalizing an existing one, we ensure your story is told vividly and your presence is felt strongly."
              }
            ].map((service, idx) => (
              <div key={idx} className="relative group cursor-pointer border-b border-muted py-16 md:py-24 transition-colors duration-700 hover:bg-foreground hover:text-background px-8 -mx-8 md:px-24 md:-mx-24 overflow-hidden">
                {/* Expanding Horizontal Line on Hover */}
                <div className="absolute top-[-1px] left-0 h-[3px] bg-foreground w-full scale-x-0 group-hover:scale-x-100 origin-left transition-smooth z-10" />
                <div className="absolute bottom-[-1px] left-0 h-[3px] bg-foreground w-full scale-x-0 group-hover:scale-x-100 origin-right transition-smooth z-10" />
                
                <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_2fr] gap-8 lg:gap-24 items-start relative z-20">
                   <span className="text-4xl md:text-6xl font-bold font-mono group-hover:translate-x-6 transition-smooth">{service.num}</span>
                   <h3 className="text-4xl md:text-6xl font-bold tracking-tighter whitespace-pre-line group-hover:translate-x-6 transition-smooth leading-[1.1]">{service.title}</h3>
                   <p className="text-lg md:text-2xl normal-case tracking-tight text-neutral-400 group-hover:text-background/80 transition-smooth group-hover:-translate-y-2 leading-relaxed">{service.desc}</p>
                </div>
              </div>
            ))}
         </div>
      </section>

      {/* 4. Our Work Section */}
      <section className="border-b border-muted">
         {/* Title Area */}
         <div className="p-8 md:p-24 border-b border-muted">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-6">OUR WORK</h2>
            <p className="text-neutral-400 normal-case tracking-tight max-w-2xl text-lg md:text-xl">
               A curated selection of our most captivating and effective campaigns across the F&B landscape.
            </p>
         </div>

         {/* Portfolio Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2">
            {[
              {
                id: 1,
                name: "Resto Kebun Teduh",
                image: "/images/resto_kebun_teduh.png",
                category: "Photography & Social Media"
              },
              {
                id: 2,
                name: "Sarga Resort",
                image: "/images/sarga_resort.png",
                category: "Branding & Videography"
              }
            ].map((work) => (
              <div key={work.id} className="relative overflow-hidden group aspect-[4/5] md:aspect-square bg-muted cursor-pointer border-b md:border-b-0 md:border-r border-muted last:border-r-0">
                {/* Image with slow zoom on hover */}
                <img 
                  src={work.image} 
                  alt={work.name} 
                  className="w-full h-full object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110"
                />
                
                {/* Dark overlay that fades in */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                {/* Text Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 pointer-events-none">
                  {/* Category text sliding up slightly */}
                  <span className="text-xs md:text-sm tracking-widest text-neutral-300 uppercase mb-4 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 ease-out delay-100">
                    {work.category}
                  </span>
                  
                  {/* Elegant italic text sliding up */}
                  <h3 className="text-4xl md:text-6xl text-white font-serif italic normal-case opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 ease-out delay-150">
                    {work.name}
                  </h3>
                </div>
              </div>
            ))}
         </div>
      </section>

      {/* 5. Our Rate Section */}
      <section className="border-b border-muted">
         <div className="p-8 md:p-24 border-b border-muted">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-6">RATE CARD</h2>
            <p className="text-neutral-400 normal-case tracking-tight max-w-2xl text-lg md:text-xl">
               Transparent pricing for premium social media management and visual production.
            </p>
         </div>
         <RateCard />
      </section>

      {/* Footer */}
      <footer className="grid grid-cols-2 md:grid-cols-4 tracking-tight text-xs uppercase font-medium">
         <div className="p-8 border-r border-muted border-b md:border-b-0">Jakarta, ID</div>
         <div className="p-8 border-r md:border-r-0 lg:border-r border-muted border-b md:border-b-0">Est. 2026</div>
         <div className="p-8 border-r border-muted transition-smooth hover:bg-foreground hover:text-background cursor-pointer flex justify-center items-center">
            START A PROJECT
         </div>
         <div className="p-8 text-right flex items-center justify-end">© SEKAVAL</div>
      </footer>
    </main>
  );
}
