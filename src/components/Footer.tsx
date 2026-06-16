import React from "react";

export function Footer() {
  return (
    <footer className="bg-transparent border-t border-white/10 py-12 text-center">
      <div className="container mx-auto px-6">
        <h2 className="text-2xl font-bold text-white mb-6">Precious Okoekian</h2>
        
        <div className="flex justify-center space-x-6 mb-8">
          <a href="https://www.instagram.com/proassist_ng/" className="text-white/60 hover:text-white transition-colors">
            Instagram
          </a>
          <a href="https://www.tiktok.com/@proassistng?_r=1&_t=ZS-97FuxP5LMQS" className="text-white/60 hover:text-white transition-colors">
            TikTok
          </a>
         
        </div>
        
        <p className="text-sm text-white/40">
          {new Date().getFullYear()} Precious Okoekian. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
