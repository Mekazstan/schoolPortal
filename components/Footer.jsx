"use client";

export default function Footer() {
  return (
    <footer className="bg-[#0A4275] text-white py-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center sm:text-left">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 opacity-60 text-[11px] tracking-wider uppercase font-bold">
          <p>© {new Date().getFullYear()} Education Web. All rights reserved.</p>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <a href="#" className="hover:opacity-100 hover:text-white transition-opacity">Privacy Policy</a>
            <a href="#" className="hover:opacity-100 hover:text-white transition-opacity">Terms of Service</a>
            <p className="border-t sm:border-t-0 sm:border-l border-white/20 pt-4 sm:pt-0 sm:pl-6">
              Designed & Developed by Qwantom Technologies
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
