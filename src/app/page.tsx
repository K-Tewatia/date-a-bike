import Navbar from "@/components/Navbar";
import Scrollytelling from "@/components/Scrollytelling";
import { Bike, Map, Shield, Users, Clock, Globe } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-primary/30">
      <Navbar />
      
      {/* Scrollytelling Canvas Experience */}
      <Scrollytelling />

      {/* Topographic map overlay for subsequent sections */}
      <div className="relative bg-secondary-bg">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`
        }} />

        {/* Fleet Cards Grid */}
        <section id="fleet" className="py-32 px-6 max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h3 className="font-editorial text-4xl md:text-5xl text-white mb-4">Curated Fleet</h3>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6" />
            <p className="text-white/60 max-w-2xl mx-auto">From agile city scooters to heavy-duty adventure machines. Impeccably maintained for the Indian roads.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { category: "Scooters", name: "Honda Activa 6G", price: "₹400/day", image: "https://images.unsplash.com/photo-1579758629938-03607cc9aa44?auto=format&fit=crop&q=80&w=800", color: "from-blue-500/20" },
              { category: "Royal Enfield", name: "Classic 350 Reborn", price: "₹1,200/day", image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800", color: "from-primary/20" },
              { category: "Premium Touring", name: "Himalayan 450", price: "₹1,800/day", image: "https://images.unsplash.com/photo-1568772585407-9361f9bfce87?auto=format&fit=crop&q=80&w=800", color: "from-secondary/20" }
            ].map((bike, i) => (
              <div key={i} className="group relative bg-background/50 border border-white/5 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-500 hover:-translate-y-2">
                <div className={`absolute inset-0 bg-gradient-to-t ${bike.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="h-64 overflow-hidden">
                  <img src={bike.image} alt={bike.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out opacity-80 group-hover:opacity-100" />
                </div>
                <div className="p-8 relative">
                  <div className="text-secondary text-sm font-bold uppercase tracking-wider mb-2">{bike.category}</div>
                  <h4 className="font-editorial text-2xl text-white mb-2">{bike.name}</h4>
                  <div className="text-white/50 mb-6 font-light">Starts at <span className="text-white text-xl">{bike.price}</span></div>
                  <button className="w-full py-3 rounded border border-white/20 text-white hover:bg-white hover:text-background transition-colors font-medium">
                    Rent This Bike
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tour Destinations Strip */}
        <section id="tours" className="py-24 border-y border-white/5 bg-background relative z-10 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 mb-12">
            <h3 className="font-editorial text-4xl text-white mb-4">Epic Routes</h3>
            <p className="text-white/60">Curated journeys to India&apos;s most breathtaking landscapes.</p>
          </div>
          
          <div className="flex overflow-x-auto pb-12 px-6 gap-6 snap-x snap-mandatory hide-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {[
              { name: "Leh Ladakh", desc: "The ultimate Himalayan expedition.", img: "https://images.unsplash.com/photo-1626714485846-9af47990ef34?auto=format&fit=crop&q=80&w=800" },
              { name: "Kerala", desc: "Lush ghats and coastal highways.", img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=800" },
              { name: "Rajasthan", desc: "Desert trails and royal heritage.", img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&q=80&w=800" },
              { name: "Goa", desc: "Sun, sand, and winding coastal roads.", img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=800" },
            ].map((tour, i) => (
              <div key={i} className="min-w-[85vw] md:min-w-[400px] h-[500px] snap-center rounded-2xl overflow-hidden relative group cursor-pointer">
                <img src={tour.img} alt={tour.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h4 className="font-editorial text-4xl text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform">{tour.name}</h4>
                  <p className="text-white/70 opacity-0 group-hover:opacity-100 transition-all delay-75 transform translate-y-4 group-hover:translate-y-0">{tour.desc}</p>
                  <div className="mt-6 flex items-center text-primary opacity-0 group-hover:opacity-100 transition-all delay-150">
                    <span className="font-bold uppercase tracking-widest text-sm mr-2">Explore Route</span>
                    <Map size={16} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why Date A Bike */}
        <section className="py-32 px-6 max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="font-editorial text-4xl md:text-5xl text-white mb-8 leading-tight">
                The standard for <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">motorcycle rentals</span>.
              </h3>
              <p className="text-white/60 text-lg mb-8 font-light">
                Since 2015, we&apos;ve enabled over 50,000 riders to explore India. We don&apos;t just rent bikes; we engineer seamless adventures with uncompromising quality and support.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex items-start">
                  <div className="mt-1 mr-4 p-2 bg-white/5 rounded-lg text-primary"><Shield size={24} /></div>
                  <div>
                    <h5 className="text-white font-medium mb-1">Premium Fleet</h5>
                    <p className="text-white/50 text-sm">Maintained to agency standards. Zero compromises.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="mt-1 mr-4 p-2 bg-white/5 rounded-lg text-primary"><Clock size={24} /></div>
                  <div>
                    <h5 className="text-white font-medium mb-1">24/7 Support</h5>
                    <p className="text-white/50 text-sm">Roadside assistance anywhere in India.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="mt-1 mr-4 p-2 bg-white/5 rounded-lg text-primary"><Bike size={24} /></div>
                  <div>
                    <h5 className="text-white font-medium mb-1">Gear Included</h5>
                    <p className="text-white/50 text-sm">Helmets and basic riding gear with every rental.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="mt-1 mr-4 p-2 bg-white/5 rounded-lg text-primary"><Globe size={24} /></div>
                  <div>
                    <h5 className="text-white font-medium mb-1">Global Riders</h5>
                    <p className="text-white/50 text-sm">International licenses accepted. Multilingual team.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 blur-3xl rounded-full" />
              <img src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800" alt="Rider exploring" className="relative z-10 rounded-2xl border border-white/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" />
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-24 bg-[#0B0B0F]/80 border-t border-white/5 relative z-10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center mb-12">
              <Users className="text-primary mr-4" size={32} />
              <h3 className="font-editorial text-3xl text-white">Rider Stories</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { quote: "Rode an Interceptor 650 from Chennai to Kerala. The bike was flawless, and the team's route recommendations made the trip unforgettable.", author: "James T.", location: "UK" },
                { quote: "Best rental experience in India. Transparent pricing, no hidden fees, and the bikes feel brand new. The 24/7 support gave me complete peace of mind.", author: "Priya M.", location: "Bangalore" },
                { quote: "Date A Bike isn't just a rental company. They're a community of riders who genuinely care about your adventure. Highly recommend the Himalayan.", author: "Alex K.", location: "Germany" }
              ].map((review, i) => (
                <div key={i} className="p-8 border border-white/10 rounded-2xl bg-background/50 relative">
                  <div className="text-secondary text-6xl font-editorial absolute top-4 left-6 opacity-20">&quot;</div>
                  <p className="text-white/70 italic mb-6 relative z-10">&quot;{review.quote}&quot;</p>
                  <div className="flex items-center mt-auto">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white font-editorial mr-4">{review.author.charAt(0)}</div>
                    <div>
                      <div className="text-white font-medium">{review.author}</div>
                      <div className="text-white/40 text-sm">{review.location}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-white/10 bg-background relative z-10">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-6 md:mb-0">
              <Bike className="text-primary" />
              <span className="font-editorial text-xl text-white">Date A Bike</span>
            </div>
            
            <div className="flex space-x-8 text-white/50 text-sm">
              <a href="#" className="hover:text-primary transition-colors">Rentals</a>
              <a href="#" className="hover:text-primary transition-colors">Tours</a>
              <a href="#" className="hover:text-primary transition-colors">Terms</a>
              <a href="#" className="hover:text-primary transition-colors">Contact</a>
            </div>
            
            <div className="text-white/30 text-sm mt-6 md:mt-0">
              © {new Date().getFullYear()} Date A Bike. Cathedral Garden Road, Chennai.
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
