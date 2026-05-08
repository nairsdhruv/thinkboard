import React from "react";
import Navbar from "../components/Navbar.jsx";
import { ZapIcon, Clock3, ShieldAlert } from "lucide-react";

const RateLimitedUI = () => {
  const [isRateLimited, setIsRateLimited] = React.useState(true);

  return (
    <div className="min-h-screen bg-base-200 text-base-content overflow-hidden relative">

      {/* Coffee Theme Ambient Background */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/20 blur-3xl rounded-full"></div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.08)_1px,_transparent_1px)] bg-[size:30px_30px]"></div>

      <div className="relative flex items-center justify-center px-4 py-16">
        {isRateLimited && (
          <div className="w-full max-w-2xl animate-fadeIn">
            
            {/* Main Card */}
            <div className="card bg-base-100/80 backdrop-blur-xl border border-base-300 shadow-2xl rounded-3xl overflow-hidden">
              
              {/* Top Gradient Bar */}
              <div className="h-2 bg-gradient-to-r from-primary via-accent to-secondary"></div>

              <div className="card-body p-8 md:p-12">
                
                {/* Animated Icon */}
                <div className="flex justify-center mb-8">
                  <div className="relative">
                    
                    {/* Glow */}
                    <div className="absolute inset-0 rounded-full bg-warning/30 blur-2xl animate-pulse"></div>

                    {/* Ring */}
                    <div className="absolute -inset-2 rounded-full border-2 border-warning/30 animate-spin-slow"></div>

                    {/* Icon Container */}
                    <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-warning to-orange-500 shadow-xl shadow-warning/30">
                      <ZapIcon size={42} className="text-neutral" />
                    </div>
                  </div>
                </div>

                {/* Heading */}
                <div className="text-center">
                  <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
                    Slow Down ⚡
                  </h1>

                  <p className="text-base-content/70 text-lg leading-relaxed max-w-xl mx-auto">
                    You've made too many requests in a short period of time.
                    Please wait a bit before continuing.
                  </p>
                </div>

                {/* Info Cards */}
                <div className="grid md:grid-cols-2 gap-5 mt-10">
                  
                  {/* Cooldown Card */}
                  <div className="bg-base-200/70 border border-base-300 rounded-2xl p-5 hover:scale-[1.02] transition-all duration-300 hover:shadow-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-primary/20">
                        <Clock3 className="text-primary" size={22} />
                      </div>

                      <h3 className="font-bold text-lg">
                        Temporary Cooldown
                      </h3>
                    </div>

                    <p className="text-base-content/60 text-sm">
                      Wait a few minutes and try again once the cooldown resets.
                    </p>
                  </div>

                  {/* Protection Card */}
                  <div className="bg-base-200/70 border border-base-300 rounded-2xl p-5 hover:scale-[1.02] transition-all duration-300 hover:shadow-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-secondary/20">
                        <ShieldAlert className="text-secondary" size={22} />
                      </div>

                      <h3 className="font-bold text-lg">
                        Security Protection
                      </h3>
                    </div>

                    <p className="text-base-content/60 text-sm">
                      Rate limiting protects the platform from spam and abuse.
                    </p>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
                  
                  <button
                    onClick={() => window.location.reload()}
                    className="btn btn-primary rounded-xl text-base px-8 hover:scale-105 transition-transform duration-300"
                  >
                    Try Again
                  </button>

                  <button
                    onClick={() => setIsRateLimited(false)}
                    className="btn btn-outline rounded-xl text-base px-8 hover:scale-105 transition-transform duration-300"
                  >
                    Dismiss
                  </button>
                </div>

                {/* Footer */}
                <div className="divider mt-10 mb-4"></div>

                <p className="text-center text-base-content/40 text-sm tracking-wide">
                  ERROR 429 • TOO MANY REQUESTS
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Custom Animation */}
      <style>{`
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default RateLimitedUI;