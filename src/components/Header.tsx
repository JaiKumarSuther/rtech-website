import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { Button } from '@/components/ui/button';
import { 
  Menu, 
  X, 
  Code2, 
  Smartphone, 
  Palette, 
  TrendingUp, 
  Users,
  Phone,
  ArrowRight
} from 'lucide-react';

const navigation = [
  { name: 'Home', href: '#home', icon: Code2 },
  { name: 'Services', href: '#services', icon: Smartphone },
  { name: 'About', href: '#about', icon: Users },
  { name: 'Why Choose Us', href: '#why-choose', icon: TrendingUp },
  { name: 'Contact', href: '#contact', icon: Phone }
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-background/80 backdrop-blur-lg border-b border-primary/10 shadow-premium' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-1 cursor-pointer"
              onClick={() => scrollToSection('#home')}
            >
              <div className="relative">
                <img
                  src="https://res.cloudinary.com/dw9f5quok/image/upload/v1754469302/rtech-logo_xzftmt.png"
                  alt="R Technologies Logo"
                  className="h-20 w-auto"
                />
                <motion.div
                  className="absolute -inset-2 bg-primary/20 rounded-full blur-md opacity-0"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <div className="hidden sm:block">
                <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  R Technologies
                </span>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navigation.map((item, index) => (
                <motion.button
                  key={item.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  onClick={() => scrollToSection(item.href)}
                  className="group relative px-4 py-2 rounded-xl text-muted-foreground hover:text-foreground transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10 font-medium">{item.name}</span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-primary/10 rounded-xl opacity-0 group-hover:opacity-100"
                    layoutId="navbar-hover"
                    transition={{ duration: 0.2 }}
                  />
                  <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-primary group-hover:w-3/4 group-hover:left-1/8 transition-all duration-300" />
                </motion.button>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center space-x-4">
              <Button
                className="group bg-gradient-primary hover:shadow-glow transition-all duration-300 transform-gpu"
                onClick={() => scrollToSection('#contact')}
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-xl bg-card/50 border border-primary/20 backdrop-blur-sm"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6 text-foreground" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6 text-foreground" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-16 left-0 right-0 z-40 lg:hidden"
          >
            <div className="bg-background/95 backdrop-blur-lg border-b border-primary/10 shadow-premium">
              <div className="max-w-7xl mx-auto px-6 py-6">
                <nav className="space-y-2">
                  {navigation.map((item, index) => (
                    <motion.button
                      key={item.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      onClick={() => scrollToSection(item.href)}
                      className="group flex items-center w-full px-4 py-3 rounded-xl text-left text-muted-foreground hover:text-foreground hover:bg-card/50 transition-all duration-300"
                      whileTap={{ scale: 0.95 }}
                    >
                      <item.icon className="w-5 h-5 mr-3 group-hover:text-primary transition-colors" />
                      <span className="font-medium">{item.name}</span>
                    </motion.button>
                  ))}
                </nav>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 }}
                  className="mt-6 pt-6 border-t border-primary/10"
                >
                  <Button
                    className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
                    onClick={() => scrollToSection('#contact')}
                  >
                    Get Started Today
                  </Button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;