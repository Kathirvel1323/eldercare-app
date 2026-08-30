import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Heart, 
  Pill, 
  Activity, 
  Calendar, 
  Users, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  Check, 
  Camera
} from 'lucide-react';

export function LandingPage() {
  const { setActivePage, setCurrentMode } = useApp();

  return (
    <div className="min-h-screen bg-transparent text-elder-text selection:bg-elder-teal selection:text-white">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-6 pb-12 lg:pt-12 lg:pb-16 border-b border-elder-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Hero Text */}
            <div className="lg:col-span-6 space-y-4 text-left">
              
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-elder-teal-soft border border-elder-teal/30 text-elder-teal-dark font-extrabold text-xs sm:text-sm">
                <Sparkles className="w-4 h-4 text-elder-teal" />
                <span>Designed with Care for People Aged 60+</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-elder-text leading-[1.12]">
                Live independently. <br />
                <span className="text-elder-coral underline decoration-elder-amber/50 decoration-wavy decoration-2">
                  Stay connected.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-elder-muted font-medium leading-relaxed max-w-lg">
                ElderCare makes everyday health, medicine schedules, doctor visits, and loving family communication simpler than ever.
              </p>

              {/* CTA Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    setCurrentMode('senior');
                    setActivePage('home');
                  }}
                  className="px-6 py-3.5 rounded-2xl bg-elder-teal hover:bg-elder-teal-dark text-white font-black text-base shadow-sm flex items-center justify-center space-x-2 active:scale-95 transition-all group"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                </button>

                <button
                  onClick={() => {
                    const el = document.getElementById('how-it-works');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3.5 rounded-2xl bg-white hover:bg-elder-cream border border-elder-border text-elder-text font-bold text-base flex items-center justify-center space-x-1.5 shadow-xs transition-all"
                >
                  <span>Explore Features</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-3 grid grid-cols-3 gap-2 border-t border-elder-border text-xs font-bold text-elder-muted">
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-elder-sage flex-shrink-0" />
                  <span>Readable Text</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-elder-sage flex-shrink-0" />
                  <span>Voice Assist</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-elder-sage flex-shrink-0" />
                  <span>1-Tap SOS</span>
                </div>
              </div>

            </div>

            {/* Right Hero Visual Showcase */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                
                <div className="relative rounded-3xl overflow-hidden border-2 border-white shadow-lg bg-stone-900">
                  <img 
                    src="https://images.unsplash.com/photo-1516307365426-bea591f05011?w=800&auto=format&fit=crop&q=80" 
                    alt="Senior enjoying morning coffee with peace of mind"
                    className="w-full h-[320px] sm:h-[360px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"></div>

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white font-bold text-[11px] flex items-center space-x-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                      <span>Ravi Shankar • Active</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-stone-950 font-black text-[11px] shadow-sm">
                      Sunday 10:30 AM
                    </span>
                  </div>

                  {/* Floating Pill Status Card Over Hero */}
                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-md border border-white/80 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </div>
                        <div>
                          <h4 className="font-bold text-elder-text text-sm">Morning Medicines Complete</h4>
                          <p className="text-xs font-semibold text-elder-sage">Metformin & Telmisartan taken</p>
                        </div>
                      </div>
                      <span className="text-[11px] font-black bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-full">
                        2/2 Taken ✓
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-1.5 border-t border-elder-border/60 text-xs font-semibold text-elder-muted">
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 text-elder-blue" />
                        <span>Dr. Kumar at 3:00 PM (Arun Driving)</span>
                      </span>
                      <button 
                        onClick={() => { setCurrentMode('senior'); setActivePage('home'); }}
                        className="text-elder-coral font-bold hover:underline"
                      >
                        Dashboard →
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. 4 CORE EXPERIENCES */}
      <section className="py-12 sm:py-16 bg-white/80 border-b border-elder-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-black uppercase tracking-wider text-elder-teal bg-elder-teal-soft px-2.5 py-0.5 rounded-full border border-elder-teal/20">
              Purpose-Built
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-elder-text tracking-tight">
              Calm, Warm & Easy to Use
            </h2>
            <p className="text-sm sm:text-base text-elder-muted font-medium">
              Every detail is engineered to make everyday living peaceful, dignified, and crystal clear.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            
            {/* Feature 1 */}
            <div className="bg-elder-bg border border-elder-border rounded-3xl overflow-hidden shadow-xs hover:border-elder-amber hover:shadow-sm transition-all flex flex-col group">
              <div className="relative h-36 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80" 
                  alt="Senior medication organizer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2 bg-elder-amber text-stone-950 font-bold text-[10px] px-2 py-0.5 rounded-full shadow-xs">
                  💊 Stress-Free Pills
                </div>
              </div>
              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-black text-elder-text">Pill Schedule</h3>
                  <p className="text-xs font-medium text-elder-muted leading-relaxed">
                    Organized by Morning, Afternoon, Evening, and Night with 1-tap "Taken" buttons.
                  </p>
                </div>
                <button
                  onClick={() => { setCurrentMode('senior'); setActivePage('medicines'); }}
                  className="text-xs font-extrabold text-elder-amber hover:underline flex items-center space-x-1 pt-1"
                >
                  <span>Open Medicines</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-elder-bg border border-elder-border rounded-3xl overflow-hidden shadow-xs hover:border-elder-sage hover:shadow-sm transition-all flex flex-col group">
              <div className="relative h-36 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&auto=format&fit=crop&q=80" 
                  alt="Doctor checking blood pressure"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2 bg-elder-sage text-white font-bold text-[10px] px-2 py-0.5 rounded-full shadow-xs">
                  🏥 Plain-Words Vitals
                </div>
              </div>
              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-black text-elder-text">Vitals & BP</h3>
                  <p className="text-xs font-medium text-elder-muted leading-relaxed">
                    No confusing medical graphs. Vitals are explained with simple reassurance.
                  </p>
                </div>
                <button
                  onClick={() => { setCurrentMode('senior'); setActivePage('health'); }}
                  className="text-xs font-extrabold text-elder-sage hover:underline flex items-center space-x-1 pt-1"
                >
                  <span>View Health Hub</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-elder-bg border border-elder-border rounded-3xl overflow-hidden shadow-xs hover:border-elder-coral hover:shadow-sm transition-all flex flex-col group">
              <div className="relative h-36 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1591035897819-f4bdf739f446?w=500&auto=format&fit=crop&q=80" 
                  alt="Family laughing together on video call"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2 bg-elder-coral text-white font-bold text-[10px] px-2 py-0.5 rounded-full shadow-xs">
                  👨‍👩‍👧 Family Touch
                </div>
              </div>
              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-black text-elder-text">1-Tap Family</h3>
                  <p className="text-xs font-medium text-elder-muted leading-relaxed">
                    Photos of children and grandkids. Instant phone calls, video calls, and voice notes.
                  </p>
                </div>
                <button
                  onClick={() => { setCurrentMode('senior'); setActivePage('family'); }}
                  className="text-xs font-extrabold text-elder-coral hover:underline flex items-center space-x-1 pt-1"
                >
                  <span>Connect Family</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="bg-elder-bg border border-elder-border rounded-3xl overflow-hidden shadow-xs hover:border-blue-400 hover:shadow-sm transition-all flex flex-col group">
              <div className="relative h-36 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1544717302-de2939b7ef71?w=500&auto=format&fit=crop&q=80" 
                  alt="Senior walking in lush sunlit park"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2 bg-elder-blue text-white font-bold text-[10px] px-2 py-0.5 rounded-full shadow-xs">
                  💧 Routine
                </div>
              </div>
              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-black text-elder-text">Daily Wellness</h3>
                  <p className="text-xs font-medium text-elder-muted leading-relaxed">
                    Interactive water counter, 20-min walking goal, and guided calming breathing.
                  </p>
                </div>
                <button
                  onClick={() => { setCurrentMode('senior'); setActivePage('wellness'); }}
                  className="text-xs font-extrabold text-elder-blue hover:underline flex items-center space-x-1 pt-1"
                >
                  <span>Open Routine</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. "MOMENTS OF JOY" GALLERY */}
      <section className="py-12 sm:py-16 border-b border-elder-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1 max-w-xl">
              <div className="inline-flex items-center space-x-1.5 text-xs font-extrabold text-elder-coral">
                <Camera className="w-4 h-4" />
                <span>Cherished Moments</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-elder-text tracking-tight">
                Empowering Seniors to Live Joyfully
              </h2>
              <p className="text-sm text-elder-muted font-medium">
                Real photos from senior citizens and their loved ones staying independent and connected every day.
              </p>
            </div>

            <button
              onClick={() => { setCurrentMode('senior'); setActivePage('family'); }}
              className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-elder-coral text-white font-bold text-sm shadow-xs hover:bg-elder-coral-dark transition-colors"
            >
              View Family Board →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            <div className="rounded-3xl overflow-hidden border border-elder-border shadow-xs relative group">
              <img 
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=500&auto=format&fit=crop&q=80" 
                alt="Grandfather smiling warmly at home"
                className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
                <span className="text-[11px] font-bold text-amber-300">Ravi Shankar, 71 • Bangalore</span>
                <h4 className="text-sm font-bold mt-0.5">"I feel completely in control of my daily health."</h4>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border border-elder-border shadow-xs relative group">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=80" 
                alt="Daughter checking parent's health from office"
                className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
                <span className="text-[11px] font-bold text-amber-300">Anitha • Daughter & Caregiver</span>
                <h4 className="text-sm font-bold mt-0.5">"Zero anxiety while working. I know Dad is well."</h4>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border border-elder-border shadow-xs relative group">
              <img 
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80" 
                alt="Granddaughter sharing painting with grandpa"
                className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
                <span className="text-[11px] font-bold text-amber-300">Maya, 9 • Granddaughter</span>
                <h4 className="text-sm font-bold mt-0.5">"I send Grandpa drawings every morning!"</h4>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section id="how-it-works" className="py-12 sm:py-16 bg-white/70 border-b border-elder-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
            <span className="text-xs font-black uppercase tracking-wider text-elder-teal bg-elder-teal-soft px-3 py-1 rounded-full border border-elder-teal/20">
              Zero Confusion
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-elder-text">
              How ElderCare Works
            </h2>
            <p className="text-sm sm:text-base text-elder-muted font-medium">
              Built so anyone from age 60 to 90 can navigate comfortably in seconds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-6 rounded-3xl bg-elder-bg border border-elder-border space-y-3">
              <div className="w-10 h-10 rounded-xl bg-elder-teal text-white font-black text-lg flex items-center justify-center shadow-xs">
                1
              </div>
              <h3 className="text-lg font-black text-elder-text">Open Your Daily Home</h3>
              <p className="text-xs sm:text-sm text-elder-muted font-medium leading-relaxed">
                See today's next medicine, doctor appointment, and comforting family messages immediately.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-elder-bg border border-elder-border space-y-3">
              <div className="w-10 h-10 rounded-xl bg-elder-coral text-white font-black text-lg flex items-center justify-center shadow-xs">
                2
              </div>
              <h3 className="text-lg font-black text-elder-text">Tap Clear Buttons</h3>
              <p className="text-xs sm:text-sm text-elder-muted font-medium leading-relaxed">
                Every action has tactile buttons and voice narration. No tiny text or confusing sub-menus.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-elder-bg border border-elder-border space-y-3">
              <div className="w-10 h-10 rounded-xl bg-elder-sage text-white font-black text-lg flex items-center justify-center shadow-xs">
                3
              </div>
              <h3 className="text-lg font-black text-elder-text">Stay Safe & In Touch</h3>
              <p className="text-xs sm:text-sm text-elder-muted font-medium leading-relaxed">
                Family members receive automatic reassurance when medicines are taken and vitals are logged.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 5. CALL TO ACTION FOOTER BANNER */}
      <section className="py-14 bg-gradient-to-br from-elder-teal via-elder-teal-light to-elder-teal-dark text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mx-auto shadow-sm">
            <Heart className="w-7 h-7 fill-white" />
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
            Ready to experience ElderCare?
          </h2>
          <p className="text-base sm:text-lg text-teal-100 font-medium max-w-xl mx-auto">
            Try the senior companion experience right now in your browser.
          </p>
          <div className="pt-1">
            <button
              onClick={() => {
                setCurrentMode('senior');
                setActivePage('home');
              }}
              className="px-8 py-3.5 rounded-2xl bg-white hover:bg-elder-cream text-elder-teal font-black text-lg shadow-lg active:scale-95 transition-all"
            >
              Launch ElderCare Experience →
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-elder-bg border-t border-elder-border py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-elder-teal flex items-center justify-center text-white">
              <Heart className="w-4 h-4 fill-white" />
            </div>
            <div>
              <span className="text-base font-black text-elder-text">ElderCare</span>
              <p className="text-[11px] font-semibold text-elder-muted">Live independently. Stay connected.</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-xs font-bold text-elder-muted">
            <button onClick={() => { setCurrentMode('senior'); setActivePage('home'); }} className="hover:text-elder-teal">Home</button>
            <button onClick={() => { setCurrentMode('senior'); setActivePage('medicines'); }} className="hover:text-elder-teal">Medicines</button>
            <button onClick={() => { setCurrentMode('senior'); setActivePage('health'); }} className="hover:text-elder-teal">Health</button>
            <button onClick={() => { setCurrentMode('senior'); setActivePage('family'); }} className="hover:text-elder-teal">Family</button>
            <button onClick={() => { setCurrentMode('caregiver'); setActivePage('caregiver'); }} className="hover:text-elder-teal">Caregiver</button>
            <button onClick={() => { setCurrentMode('senior'); setActivePage('emergency'); }} className="text-elder-emergency hover:underline font-black">SOS</button>
          </div>

          <p className="text-[11px] font-semibold text-elder-muted">
            © 2026 ElderCare. Accessibility Certified.
          </p>
        </div>
      </footer>

    </div>
  );
}
