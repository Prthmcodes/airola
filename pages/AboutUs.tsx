import React from 'react';
import { Sparkles, BedDouble, UtensilsCrossed, Package, Camera, Siren, ArrowRight, MapPin } from 'lucide-react';
import { Page } from '../types';
import RouteLink from '../components/RouteLink';
import IllustrativeLabel from '../components/IllustrativeLabel';
import SafeImage from '../components/SafeImage';
import { webpSet } from '../config/images';

interface AboutUsProps {
  onNavigate: (page: Page) => void;
}

const AboutUs: React.FC<AboutUsProps> = ({ onNavigate }) => {
  const features = [
    { icon: <Sparkles className="w-7 h-7" />, title: 'Professional Turnover Cleaning', desc: 'Full guest-ready reset between every check-out and check-in.' },
    { icon: <Camera className="w-7 h-7" />, title: 'Photo Proof After Every Clean', desc: 'Photos to your WhatsApp before your guest arrives. Always.' },
    { icon: <BedDouble className="w-7 h-7" />, title: 'Linen Change & Bed Staging', desc: 'Fresh linen and hotel-style beds.' },
    { icon: <UtensilsCrossed className="w-7 h-7" />, title: 'Dishwashing & Kitchen Reset', desc: 'Every dish, surface and appliance guest-ready.' },
    { icon: <Package className="w-7 h-7" />, title: 'Essentials Restocking', desc: 'Toilet paper, soap and basics topped up so guests never run out.' },
    { icon: <Siren className="w-7 h-7" />, title: 'Emergency Cleans', desc: 'Same-day rescue when plans fall apart. Subject to availability.' },
  ];

  return (
    <div className="bg-[rgb(249,239,239)]">
      {/* Hero */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <h1 className="text-[#2D6E5F] font-black tracking-[0.05em] uppercase text-sm mb-4">About Airola</h1>
              <p className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
                Built for Hosts Who Value <span className="text-[#2D6E5F]">Peace of Mind</span>
              </p>
              <p className="text-lg text-slate-600 leading-relaxed font-medium mb-6">
                Airola is a small London team that does one thing: turnover cleaning for Airbnb and short-let properties. Between one guest leaving and the next arriving, we clean, make the beds with your clean linen, check for damage and low stock, and send you photos on WhatsApp. We work across East and Central London.
              </p>
              <div className="flex items-center text-slate-600 font-bold text-sm mb-10">
                <MapPin className="w-4 h-4 mr-2 text-[rgb(61,141,122)]" /> Based in East London, covering East and Central London
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <RouteLink page={Page.QUOTE} onNavigate={onNavigate} className="px-8 py-4 bg-[#2D6E5F] text-white rounded-2xl font-bold text-lg hover:bg-[#245A4E] transition-all shadow-xl flex items-center justify-center">
                  Get a Quote <ArrowRight className="w-5 h-5 ml-2" />
                </RouteLink>
                <RouteLink page={Page.CONTACT} onNavigate={onNavigate} className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all">
                  Contact Us
                </RouteLink>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-[rgb(204,236,229)]/40 rounded-[3rem] blur-2xl"></div>
              <SafeImage
                src="/why-choose.jpg"
                webpSrcSet={webpSet('why-choose', [480, 800, 1200, 1600])}
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt="Two cleaners mopping the floor and wiping a window in a modern kitchen"
                width={1600}
                height={1066}
                loading="lazy"
                decoding="async"
                className="relative rounded-[2.5rem] shadow-2xl w-full object-cover h-[420px] border border-white"
              />
              <IllustrativeLabel />
            </div>
          </div>
        </div>
      </section>

      {/* Feature highlights */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 text-center">
            What We <span className="text-[#2D6E5F]">Do</span>
          </h2>
          <p className="text-slate-600 text-center font-medium mb-14 max-w-xl mx-auto">Everything a short-let host needs between guests, done by one reliable team.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:border-[rgb(172,216,206)]/60 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
                <div className="w-14 h-14 bg-gradient-to-br from-[rgb(235,247,244)] to-[rgb(204,236,229)] rounded-2xl flex items-center justify-center mb-6 group-hover:from-[rgb(61,141,122)] group-hover:to-[rgb(45,110,95)] transition-all duration-500 shadow-sm group-hover:scale-110">
                  <div className="text-[#2D6E5F] group-hover:text-white transition-colors duration-500">{f.icon}</div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-[rgb(45,110,95)] transition-colors">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
