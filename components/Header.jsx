import { FaGraduationCap } from "react-icons/fa";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";

export default function Header() {
  return (
    <header className="bg-white text-gray-800 py-6 px-4 md:px-8 relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-6">
        
        {/* Brand */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="text-[#0F6CBD] text-4xl lg:text-5xl">
            <FaGraduationCap />
          </div>
          <div>
            <h1 className="text-2xl lg:text-3xl font-black tracking-tight text-[#0A4275]">Education Web</h1>
          </div>
        </div>

        {/* Contact Info (Hidden on very small screens for spacing) */}
        <div className="hidden sm:flex flex-col md:flex-row items-center gap-6 lg:gap-12">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#0F6CBD] shrink-0">
              <FiPhone size={18} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-[2px]">Call Us</p>
              <p className="text-sm font-semibold text-gray-700 whitespace-nowrap">+234 812 345 6789</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#0F6CBD] shrink-0">
              <FiMail size={18} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-[2px]">Email Us</p>
              <p className="text-sm font-semibold text-gray-700 whitespace-nowrap">support@educationweb.edu</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#0F6CBD] shrink-0">
              <FiMapPin size={18} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-[2px]">Locate Us</p>
              <p className="text-sm font-semibold text-gray-700 whitespace-nowrap">27 Alexandria Crescent, Wuse 2, Abuja 900108</p>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
