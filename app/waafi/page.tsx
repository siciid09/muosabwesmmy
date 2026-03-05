"use client";

import { useState, useEffect, useRef } from "react";

export default function WaafiPromoPage() {
  const appLink = "https://play.google.com/store/apps/details?id=com.myguri.me";

  // State Management
  const [currentStep, setCurrentStep] = useState(1);
  const [shares, setShares] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFinalStepActive, setIsFinalStepActive] = useState(false);
  const [popup, setPopup] = useState({ visible: false, title: "", message: "", type: "error" });

  // Refs for sharing logic and animations
  const shareState = useRef({ isSharing: false, startTime: 0, timeout: null as any });
  const giftsAnimated = useRef(false);

  // Load progress from LocalStorage on mount
  useEffect(() => {
    const savedStep = localStorage.getItem("waafi_2026_step");
    const savedShares = localStorage.getItem("waafi_2026_shares");
    if (savedStep) {
      const step = parseInt(savedStep);
      setCurrentStep(step >= 6 ? 6 : step);
    }
    if (savedShares) {
      setShares(parseInt(savedShares));
    }
  }, []);

  // Save progress & trigger final effects
  useEffect(() => {
    localStorage.setItem("waafi_2026_step", currentStep.toString());
    localStorage.setItem("waafi_2026_shares", shares.toString());

    if (currentStep === 6 && !isFinalStepActive) {
      activateFinalLockdown();
    }
  }, [currentStep, shares, isFinalStepActive]);

  // Handle WhatsApp Share Return Logic
  useEffect(() => {
    const handleVisibilityChange = () => {
      const state = shareState.current;
      if (state.isSharing && (document.visibilityState === "visible" || document.hasFocus())) {
        clearTimeout(state.timeout);
        state.isSharing = false;
        const timeAway = Date.now() - state.startTime;

        // Validation heuristics for sharing
        if (timeAway >= 5000 && timeAway <= 20000) {
          setShares((prev) => {
            const newShares = prev + 1;
            if (newShares >= 5) {
              setTimeout(() => setCurrentStep(6), 1000);
            }
            return newShares;
          });
        } else if (timeAway < 5000) {
          setTimeout(() => {
            showPopup(
              "Khalad dhacay!",
              "Waxay u muuqataa inaadan si dhab ah u dirin fariinta. Fadlan u dir asxaabtaada WhatsApp-ka si aad u xaqiijiso abaalmarintaada.",
              "error"
            );
          }, 500);
        } else {
          setTimeout(() => {
            showPopup("Isku day mar kale!", "Waxaa laga yaabaa inaadan dirin. Fadlan isku day mar kale.", "error");
          }, 500);
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("focus", handleVisibilityChange);
    
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", handleVisibilityChange);
    };
  }, []);

  // Actions
  const goToStep = (n: number) => {
    setCurrentStep(n);
  };

  const selectLocation = (location: string) => {
    localStorage.setItem("waafi_location", location);
    goToStep(5);
  };

 const initiateShare = () => {
    if (shares >= 5) return;
    shareState.current.isSharing = true;
    shareState.current.startTime = Date.now();

    // Changed window.location.origin to window.location.href
    const currentFullUrl = window.location.href; 

    const msg = encodeURIComponent(
      "🚨 *FURSAD DAHABI AH - WAAFI 2026* 🚨\n\n" +
      "Walaal, ha moogaan fursadan! Waxaan hadda iska diiwaangeliyay barnaamijka abaalmarinta Waafi oo bixinaya *Lacag Caddaan ah oo ka badan 1200 dollar* iyo *Hadiyado Qaali ah* (Mobiles, dahab, iwm). 100% Waa bilaash iyo xaqiiqo la wada hubiyay! ✅\n\n" +
      "👇 Riix linkigan buluugga ah si aad nasiibkaaga u tijaabiso hadda inta aysan xirmin:\n" +
      currentFullUrl + "\n\n" + // <--- This now uses the full exact link
      "Gaarsii asxaabtaada kale si ay iyaguna uga faa'iideystaan inta uusan waqtigu dhicin! ⏳🎁"
    );
    window.location.href = `whatsapp://send?text=${msg}`;

    shareState.current.timeout = setTimeout(() => {
      if (shareState.current.isSharing) {
        shareState.current.isSharing = false;
        showPopup("Isku day mar kale!", "Waxaa laga yaabaa inaadan dirin. Fadlan isku day mar kale.", "error");
      }
    }, 30000);
  };

  const showPopup = (title: string, message: string, type = "error") => {
    setPopup({ visible: true, title, message, type });
  };

  const closePopup = () => {
    setPopup((prev) => ({ ...prev, visible: false }));
  };

  const activateFinalLockdown = () => {
    setIsFinalStepActive(true);
    if (!giftsAnimated.current) {
      createFallingGifts();
      giftsAnimated.current = true;
    }
    window.history.pushState(null, "", location.href);
    window.onpopstate = () => {
      window.location.href = appLink;
    };
    setTimeout(() => {
      document.body.addEventListener("click", () => {
        window.location.href = appLink;
      }, true);
    }, 100);
  };

  const createFallingGifts = () => {
    const icons = ['🎁', '🎉', '🎊', '📱', '💰', '🌟', '🏆', '💎', '⭐', '🎈'];
    const spawnIcon = () => {
      const el = document.createElement("div");
      el.innerText = icons[Math.floor(Math.random() * icons.length)];
      // Force z-index to 99999
      el.className = "falling-icon fixed z-[99999] pointer-events-none text-4xl drop-shadow-md";
      el.style.left = Math.random() * 100 + "vw";
      el.style.animationDuration = Math.random() * 2 + 2 + "s";
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    };

    const fastInterval = setInterval(spawnIcon, 150);
    setTimeout(() => {
      clearInterval(fastInterval);
      setInterval(spawnIcon, 1500);
    }, 3500);
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css');

        body { font-family: 'Inter', sans-serif; }
        .menu-transition { transition: transform 0.3s ease-in-out; }
        
        @keyframes fall {
          0% { transform: translateY(-10vh) rotate(0deg) scale(0.8); opacity: 1; }
          100% { transform: translateY(110vh) rotate(360deg) scale(1.2); opacity: 0; }
        }
        /* Updated Z-index to 99999 */
        .falling-icon { position: fixed; z-index: 99999; pointer-events: none; animation: fall linear forwards; font-size: 2.5rem; text-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        .quiz-card { transition: all 0.3s ease; }
        .quiz-card:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(140,198,63,0.15); }
        .gradient-text { background-clip: text; -webkit-background-clip: text; color: transparent; }
      `}} />

      <div className="bg-gray-50 text-gray-800 antialiased overflow-x-hidden relative min-h-screen flex flex-col">
        {/* Overlay */}
        <div
          className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${isMenuOpen ? "opacity-100" : "hidden opacity-0"}`}
          onClick={() => setIsMenuOpen(false)}
        />

        {/* Sidebar Navigation */}
        <nav
          className={`fixed top-0 left-0 w-[80%] max-w-sm h-full bg-white text-gray-900 z-50 transform menu-transition overflow-y-auto flex flex-col shadow-2xl rounded-r-2xl border-r border-gray-100 ${
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="p-5 flex items-center justify-between border-b border-gray-100">
            <span className="font-bold text-xl text-gray-900 tracking-tight">Menu</span>
            <button onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-black focus:outline-none transition">
              <i className="fas fa-times text-2xl"></i>
            </button>
          </div>
          <ul className="flex-1 py-4 font-semibold text-[16px] tracking-wide text-gray-700 space-y-1">
            <li><a href="#" className="block px-6 py-3.5 hover:bg-[#8CC63F]/10 hover:text-[#8CC63F] transition rounded-r-full mr-4">Home</a></li>
            <li><a href="#" className="block px-6 py-3.5 hover:bg-[#8CC63F]/10 hover:text-[#8CC63F] transition rounded-r-full mr-4">Our Products</a></li>
            <li><a href="#" className="block px-6 py-3.5 hover:bg-[#8CC63F]/10 hover:text-[#8CC63F] transition rounded-r-full mr-4">About Us</a></li>
            <li><a href="#" className="block px-6 py-3.5 hover:bg-[#8CC63F]/10 hover:text-[#8CC63F] transition rounded-r-full mr-4">Terms & Conditions</a></li>
            <li><a href="#" className="block px-6 py-3.5 hover:bg-[#8CC63F]/10 hover:text-[#8CC63F] transition rounded-r-full mr-4">FAQ</a></li>
            <li><a href="#" className="block px-6 py-3.5 hover:bg-[#8CC63F]/10 hover:text-[#8CC63F] transition rounded-r-full mr-4">Contact Us</a></li>
            <li className="px-6 mt-8">
              <a href="#" className="block text-center bg-gray-900 text-white px-6 py-4 rounded-2xl font-bold shadow-lg hover:bg-[#8CC63F] transition">Download App</a>
            </li>
          </ul>
        </nav>

        {/* Header */}
        <header className="bg-white sticky top-0 z-30 shadow-sm border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-5 h-[70px] flex items-center justify-between">
            <a href="#" className="flex items-center pointer-events-none">
              <img src="https://waafi.com/_next/static/media/logo.0d6eceaa.svg" alt="Logo" className="h-10 w-auto object-contain" />
            </a>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="flex flex-col justify-center items-end gap-[5px] w-8 h-8 focus:outline-none z-50">
              <span className={`block h-[2.5px] bg-black rounded-full transition-all duration-300 origin-right ${isMenuOpen ? 'w-6 -rotate-45 -translate-y-[2px]' : 'w-6'}`}></span>
              <span className={`block w-6 h-[2.5px] bg-black rounded-full transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`block h-[2.5px] bg-black rounded-full transition-all duration-300 origin-right ${isMenuOpen ? 'w-6 rotate-45 translate-y-[2px]' : 'w-6'}`}></span>
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 max-w-md mx-auto px-4 py-8 w-full text-center relative z-10">
          
          {/* Intro Header */}
          {currentStep < 4 && (
            <div className="bg-white rounded-3xl p-8 mb-8 shadow-lg border border-[#8CC63F]/20 relative overflow-hidden text-left animate-fade-in">
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#8CC63F] opacity-10 rounded-full blur-3xl animate-pulse"></div>
              <span className="inline-flex items-center gap-1.5 bg-white text-[#8CC63F] px-5 py-2.5 rounded-full text-sm font-black uppercase tracking-widest mb-5 shadow-md border border-[#8CC63F]/10">
                <i className="fas fa-gift text-[#8CC63F] animate-bounce"></i> Abaalmarinta 2026!
              </span>
              <h1 className="text-gray-900 text-4xl font-black tracking-tight leading-tight mb-4 uppercase drop-shadow-xl">
                Ku Guulayso <br />
                <span className="gradient-text bg-gradient-to-r from-[#8CC63F] to-green-600 text-5xl">Hadiyado Qaali Ah!</span>
              </h1>
              <p className="text-gray-700 font-semibold text-base leading-relaxed">
                Fursad dahabi ah oo aan la illoobi karin! Ka qayb qaado tartanka rasmiga ah ee 2026 kana mid noqo guulaystayaasha qaadanaya lacag caddaan ah iyo hadiyado qaali ah oo xiiso leh. 500+ qof ayaa horey u guuleystay - adiguna adiga ayaa xiga!
              </p>
            </div>
          )}

          {/* STEP 1 */}
          {currentStep === 1 && (
            <div className="bg-white p-7 rounded-3xl shadow-xl shadow-gray-200/40 border border-gray-100 quiz-card animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Hore ma u isticmaashay adeeggan?</h2>
              <div className="flex gap-4">
                <button onClick={() => goToStep(2)} className="flex-1 bg-white hover:bg-[#8CC63F] hover:text-white border-2 border-[#8CC63F] text-[#8CC63F] py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-md">Haa</button>
                <button onClick={() => goToStep(2)} className="flex-1 bg-white hover:bg-[#8CC63F] hover:text-white border-2 border-[#8CC63F] text-[#8CC63F] py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-md">Maya</button>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {currentStep === 2 && (
            <div className="bg-white p-7 rounded-3xl shadow-xl shadow-gray-200/40 border border-gray-100 quiz-card animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">2. Ma Wiil baa tahay mise Gabadh?</h2>
              <div className="flex gap-4">
                <button onClick={() => goToStep(3)} className="flex-1 bg-white hover:bg-[#8CC63F] hover:text-white border-2 border-[#8CC63F] text-[#8CC63F] py-6 rounded-2xl font-bold text-lg transition-all duration-300 flex flex-col items-center gap-3 group shadow-md">
                  <i className="fas fa-male text-4xl text-[#8CC63F] group-hover:text-white transition-colors"></i> Wiil
                </button>
                <button onClick={() => goToStep(3)} className="flex-1 bg-white hover:bg-[#8CC63F] hover:text-white border-2 border-[#8CC63F] text-[#8CC63F] py-6 rounded-2xl font-bold text-lg transition-all duration-300 flex flex-col items-center gap-3 group shadow-md">
                  <i className="fas fa-female text-4xl text-[#8CC63F] group-hover:text-white transition-colors"></i> Gabadh
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {currentStep === 3 && (
            <div className="bg-white p-7 rounded-3xl shadow-xl shadow-gray-200/40 border border-gray-100 quiz-card animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">3. Ma jeclaan lahayd inaad ka qayb qaadato tartankan?</h2>
              <div className="flex flex-col gap-4">
                <button onClick={() => goToStep(4)} className="w-full bg-[#8CC63F] hover:bg-[#7ab034] text-white py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 active:scale-95">Haa, Waan Jeclahay <i className="fas fa-check-circle ml-2"></i></button>
                <button onClick={() => goToStep(4)} className="w-full bg-gray-200 text-gray-700 hover:bg-gray-300 py-4 rounded-2xl font-bold text-lg transition-all duration-300">Maya</button>
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {currentStep === 4 && (
            <div className="bg-white p-7 rounded-3xl shadow-xl shadow-gray-200/40 border border-gray-100 quiz-card animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-1 text-center">4. Halkee ayaad ka joogtaa?</h2>
              <div className="grid grid-cols-2 gap-4 mb-2">
                {["Somaliland", "Somalia", "Djibouti", "Ethiopia", "Kenya", "Others"].map((loc) => (
                  <button key={loc} onClick={() => selectLocation(loc)} className="bg-white hover:bg-[#8CC63F] hover:text-white border-2 border-[#8CC63F] text-[#8CC63F] py-4 rounded-2xl font-bold text-md transition-all duration-300 shadow-md">
                    {loc}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 5 */}
          {currentStep === 5 && (
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden quiz-card animate-fade-in">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#25D366] to-green-500"></div>
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-100 shadow-md">
                <i className="fab fa-whatsapp text-5xl text-[#25D366] animate-pulse"></i>
              </div>
              <h2 className="text-3xl font-black text-gray-900 mb-4 uppercase tracking-tight">Tallaabada Ugu Dambaysa!</h2>
              <p className="text-base text-gray-700 mb-8 font-semibold leading-relaxed">
                Si aad u xaqiijiso abaalmarintaada qaaliska ah, fadlan u dir fariintan <strong className="text-[#8CC63F] font-black">5 ka mid ah asxaabtaada</strong> WhatsApp-ka. Waa in ay iyaguna helaan fursadan farxadda leh!
              </p>
              
              <div className="relative w-full h-6 mb-3 overflow-hidden rounded-full bg-gray-200 border border-gray-300 shadow-inner">
                <div className="bg-gradient-to-r from-[#8CC63F] to-[#25D366] h-full rounded-full transition-all duration-500 relative" style={{ width: `${shares * 20}%` }}>
                  <div className="absolute inset-0 bg-white/30 animate-[shimmer_2s_infinite]"></div>
                </div>
              </div>
              <p className="text-sm font-bold text-gray-600 mb-8 text-center">
                <span className="text-[#8CC63F] font-black text-xl">{shares}</span> / 5 Asxaab
              </p>
              
              <button onClick={initiateShare} className={`w-full ${shares >= 5 ? 'bg-[#8CC63F]' : 'bg-[#25D366] hover:bg-[#128C7E]'} text-white py-5 rounded-2xl font-black text-[22px] shadow-2xl flex justify-center items-center gap-3 active:scale-95 transition-all duration-300 relative overflow-hidden`}>
                <i className="fab fa-whatsapp text-3xl animate-bounce"></i>
                <span>{shares >= 5 ? "Waa La Xaqiijiyay ✓" : "Share WhatsApp"}</span>
              </button>
            </div>
          )}

          {/* STEP 6 (Final Step) */}
          {currentStep === 6 && (
            <div className="w-full h-full flex flex-col justify-center items-center mt-4 animate-fade-in relative z-50">
              <div className="bg-gradient-to-br from-white to-[#f2fcf5] p-8 rounded-[2.5rem] shadow-2xl border-4 border-[#8CC63F]/20 relative overflow-hidden w-full text-center quiz-card">
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#8CC63F] opacity-20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-green-400 opacity-20 rounded-full blur-3xl animate-pulse"></div>
                
                <div className="text-[#8CC63F] text-8xl mb-5 animate-bounce drop-shadow-2xl"><i className="fas fa-trophy"></i></div>
                <h2 className="text-5xl font-black text-gray-900 mb-3 uppercase tracking-tighter">Hambalyo!</h2>
                <span className="inline-block bg-[#8CC63F] text-white px-5 py-2 rounded-full text-sm font-black uppercase tracking-widest mb-6 shadow-md">Waad Guuleysatay</span>
                
                <p className="text-gray-700 mb-8 font-semibold leading-relaxed text-base">
                  Hadda riix batoonka hoose si aad ula soo degto App-ka oo aad toos ugu qaadato abaalmarintaada. Ku biir kumanaan qof oo horay u guulaystay!
                </p>
                
                <button className="w-full bg-[#7ab034] hover:bg-[#8CC63F] text-white py-5 rounded-2xl text-2xl font-black shadow-[0_15px_30px_rgba(122,176,52,0.5)] relative overflow-hidden group hover:shadow-[0_20px_40px_rgba(122,176,52,0.6)] transition-all duration-300 uppercase tracking-wide">
                  <span className="relative z-10">La Dag App-ka <i className="fas fa-download ml-2 animate-pulse"></i></span>
                  <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                </button>
              </div>
              
              <div className="mt-8 flex justify-center items-center gap-8 text-gray-500">
                <div className="flex flex-col items-center"><i className="fas fa-shield-alt text-3xl mb-1 text-[#8CC63F]"></i><span className="text-xs font-bold uppercase tracking-wider">100% Amaan</span></div>
                <div className="flex flex-col items-center"><i className="fas fa-check-decagram text-3xl mb-1 text-[#8CC63F]"></i><span className="text-xs font-bold uppercase tracking-wider">La Hubiyay</span></div>
                <div className="flex flex-col items-center"><i className="fas fa-users text-3xl mb-1 text-[#8CC63F]"></i><span className="text-xs font-bold uppercase tracking-wider">500+ Guuleystay</span></div>
              </div>
            </div>
          )}
        </main>

        {/* Modal / Popup */}
        {popup.visible && (
          <div className="fixed inset-0 bg-black/70 z-[100] flex items-center justify-center p-5 backdrop-blur-md transition-opacity duration-300">
            <div className={`bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl transform transition-transform duration-300 flex flex-col items-center text-center border-t-4 ${popup.type === 'error' ? 'border-red-500' : 'border-[#8CC63F]'}`}>
              <div className="text-6xl mb-4 mt-2">
                {popup.type === "error" ? (
                  <i className="fas fa-exclamation-circle text-red-500"></i>
                ) : (
                  <i className="fas fa-check-circle text-[#8CC63F]"></i>
                )}
              </div>
              <h3 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">{popup.title}</h3>
              <p className="text-gray-600 mb-8 font-medium leading-relaxed text-base">{popup.message}</p>
              <button onClick={closePopup} className="w-full bg-gray-900 hover:bg-black text-white py-4 rounded-2xl font-bold text-lg shadow-xl active:scale-95 transition-all duration-300">
                Waayahay (OK)
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
