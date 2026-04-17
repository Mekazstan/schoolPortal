import { 
  FaFacebookF, 
  FaTwitter, 
  FaGooglePlusG, 
  FaInstagram, 
  FaPinterestP, 
  FaLinkedinIn, 
  FaYoutube 
} from "react-icons/fa";

export default function Topbar() {
  return (
    <div className="bg-[#0F6CBD] text-white py-2 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-[11px] tracking-wider">
        <p className="mb-2 md:mb-0 opacity-90 hidden sm:block">Join with us and be a part of the success</p>
        <div className="flex items-center gap-4 ml-auto">
          <a href="#" className="text-white/80 hover:text-white transition-colors"><FaFacebookF /></a>
          <a href="#" className="text-white/80 hover:text-white transition-colors"><FaTwitter /></a>
          <a href="#" className="text-white/80 hover:text-white transition-colors"><FaGooglePlusG /></a>
          <a href="#" className="text-white/80 hover:text-white transition-colors"><FaInstagram /></a>
          <a href="#" className="text-white/80 hover:text-white transition-colors"><FaPinterestP /></a>
          <a href="#" className="text-white/80 hover:text-white transition-colors"><FaLinkedinIn /></a>
          <a href="#" className="text-white/80 hover:text-white transition-colors"><FaYoutube /></a>
        </div>
      </div>
    </div>
  );
}
