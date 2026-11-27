import { Linkedin, Dribbble } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { ContraStar } from "./ContraStar";
const Footer = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth"
      });
    } else if (pathname !== "/") {
      navigate(`/#${id}`);
    }
  };
  return <footer className="glass border-t border-foreground/10 py-8 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Quick Links */}
          <div className="flex flex-wrap gap-6 justify-center md:justify-start">
            {["Skills", "Projects", "Case Studies", "About", "Contact"].map(item => <button key={item} onClick={() => scrollToSection(item === "Case Studies" ? "case-studies" : item.toLowerCase())} className="text-foreground/70 hover:text-foreground transition-colors font-medium">
                {item}
              </button>)}
            <a href="/framer-websites" className="text-foreground/70 hover:text-foreground transition-colors font-medium">Framer Websites</a>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-foreground/70">
            <span>© 2026 Priya Upadhyay</span>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            <a href="https://www.linkedin.com/in/priya-upadhyay68/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-foreground/10 rounded-full flex items-center justify-center hover:bg-foreground hover:text-background transition-all hover:scale-110">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://contra.com/priya_upadhyay_bkxvxwme?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=priya_upadhyay_bkxvxwme" target="_blank" rel="noopener noreferrer" aria-label="Contra profile" className="w-10 h-10 bg-foreground/10 rounded-full flex items-center justify-center hover:bg-foreground hover:text-background transition-all hover:scale-110">
              <ContraStar className="w-5 h-5" />
            </a>
            <a href="https://dribbble.com/priya0001" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-foreground/10 rounded-full flex items-center justify-center hover:bg-foreground hover:text-background transition-all hover:scale-110">
              <Dribbble className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;