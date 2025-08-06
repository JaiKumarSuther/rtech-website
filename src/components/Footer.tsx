import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Twitter, 
  Github,
  Facebook,
  Instagram,
  ArrowUp,
  Code2,
  Smartphone,
  Palette,
  TrendingUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Why Choose Us', href: '#why-choose' }
  ];

  const services = [
    { name: 'Web Development', icon: Code2 },
    { name: 'Mobile Apps', icon: Smartphone },
    { name: 'UI/UX Design', icon: Palette },
    { name: 'Digital Marketing', icon: TrendingUp }
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'Github', icon: Github, href: '#' },
    { name: 'Facebook', icon: Facebook, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' }
  ];

  return (
    <footer className="relative bg-gradient-dark border-t border-primary/10 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/50" />
      
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <div className="flex items-center space-x-3 mb-6">
                <img
                  src="https://res.cloudinary.com/dw9f5quok/image/upload/v1754469302/rtech-logo_xzftmt.png"
                  alt="R Technologies Logo"
                  className="h-12 w-auto"
                />
                <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  R Technologies
                </span>
              </div>
              
              <p className="text-muted-foreground text-lg leading-relaxed mb-6 max-w-md">
                We turn ideas into high-impact digital products. Custom software, websites, 
                and digital solutions that drive real growth for businesses worldwide.
              </p>

              <div className="space-y-3">
                <motion.div 
                  className="flex items-center space-x-3 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  <Mail className="w-5 h-5" />
                  <span>contact@rtechnologies.com</span>
                </motion.div>
                
                <motion.div 
                  className="flex items-center space-x-3 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  <Phone className="w-5 h-5" />
                  <span>+92 300 1234567</span>
                </motion.div>
                
                <motion.div 
                  className="flex items-center space-x-3 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  <MapPin className="w-5 h-5" />
                  <span>Islamabad, Pakistan</span>
                </motion.div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold text-foreground mb-6">Quick Links</h3>
              <nav className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.button
                    key={link.name}
                    onClick={() => scrollToSection(link.href)}
                    className="block text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1"
                    whileHover={{ scale: 1.05 }}
                  >
                    {link.name}
                  </motion.button>
                ))}
              </nav>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-lg font-semibold text-foreground mb-6">Services</h3>
              <div className="space-y-3">
                {services.map((service, index) => (
                  <motion.div
                    key={service.name}
                    className="flex items-center space-x-3 text-muted-foreground hover:text-primary transition-colors cursor-pointer group"
                    whileHover={{ x: 5 }}
                  >
                    <service.icon className="w-4 h-4 group-hover:text-accent transition-colors" />
                    <span>{service.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 pt-8 border-t border-primary/10"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h4 className="text-foreground font-semibold mb-4">Follow Us</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      className="p-3 rounded-xl bg-card/50 border border-primary/10 text-muted-foreground hover:text-primary hover:border-primary/30 hover:bg-card/80 transition-all duration-300"
                      whileHover={{ scale: 1.1, rotateY: 10 }}
                      whileTap={{ scale: 0.95 }}
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <social.icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Back to Top */}
              <motion.div whileHover={{ scale: 1.05 }}>
                <Button
                  onClick={scrollToTop}
                  className="group bg-gradient-primary hover:shadow-glow transition-all duration-300"
                >
                  <ArrowUp className="w-4 h-4 mr-2 group-hover:-translate-y-1 transition-transform" />
                  Back to Top
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="border-t border-primary/10 py-6"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
              <p>
                © {new Date().getFullYear()} R Technologies. All rights reserved.
              </p>
              <div className="flex space-x-6">
                <motion.a 
                  href="#" 
                  className="hover:text-primary transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  Privacy Policy
                </motion.a>
                <motion.a 
                  href="#" 
                  className="hover:text-primary transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  Terms of Service
                </motion.a>
                <motion.a 
                  href="#" 
                  className="hover:text-primary transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  Cookie Policy
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;