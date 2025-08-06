import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { Card } from '@/components/ui/card';
import { 
  Globe, 
  Code2, 
  Smartphone, 
  Palette, 
  TrendingUp, 
  ShoppingCart,
  ArrowRight,
  Zap
} from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    subtitle: 'SEO-Optimized | Responsive | Conversion-Focused',
    description: 'We build modern, fast, and mobile-friendly websites that work like a 24/7 sales team. From business websites to custom web portals, we combine speed, security, and search visibility to help you stand out and scale online.',
    gradient: 'from-blue-500 to-cyan-500',
    delay: 0
  },
  {
    icon: Code2,
    title: 'Software Development',
    subtitle: 'Scalable | Secure | Tailor-Made for You',
    description: 'We develop bespoke software solutions that streamline operations, automate tasks, and boost ROI. From ERP systems to SaaS platforms, we turn your workflow challenges into powerful tools—designed to grow with your business.',
    gradient: 'from-purple-500 to-pink-500',
    delay: 0.2
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    subtitle: 'iOS | Android | Cross-Platform Experts',
    description: 'Build mobile apps that users love and businesses need. Whether you need a sleek startup MVP or a full-fledged enterprise app, we deliver high-performance, user-friendly apps that shine in app stores.',
    gradient: 'from-green-500 to-emerald-500',
    delay: 0.4
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    subtitle: 'User-Centered | Intuitive | Beautifully Functional',
    description: 'We design with empathy and engineer with clarity. From wireframes to prototypes, our design team creates digital experiences that are both intuitive and conversion-driven.',
    gradient: 'from-orange-500 to-red-500',
    delay: 0.6
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    subtitle: 'SEO | Social Media | Performance Marketing',
    description: 'We don\'t just grow followers—we grow revenue. Through data-driven SEO, strategic content, and paid campaigns, we help brands increase visibility, engagement, and sales across digital channels.',
    gradient: 'from-indigo-500 to-purple-500',
    delay: 0.8
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Solutions',
    subtitle: 'Online Stores | POS Systems | Shopify & WooCommerce',
    description: 'We build fast, secure, and scalable online stores that convert browsers into buyers. Whether it\'s Shopify, WooCommerce, or a custom solution, we help you sell smarter—across devices and geographies.',
    gradient: 'from-pink-500 to-rose-500',
    delay: 1
  }
];

const ServicesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  useEffect(() => {
    if (isInView && titleRef.current) {
      gsap.fromTo(titleRef.current.querySelectorAll('.service-title-char'),
        {
          y: 50,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.05,
          ease: "power3.out"
        }
      );
    }
  }, [isInView]);

  const splitText = (text: string) => {
    return text.split('').map((char, index) => (
      <span key={index} className="service-title-char inline-block">
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  return (
    <section id="services" ref={sectionRef} className="py-24 px-6 bg-gradient-dark relative overflow-hidden">
      {/* Office Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1920&q=80"
          alt="Creative office workspace with team collaboration"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background/90" />
      </div>
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background" />
      
      <motion.div
        className="absolute top-0 left-1/3 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 border border-primary/20 backdrop-blur-sm mb-6">
            <Zap className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-medium text-muted-foreground">
              Our Services
            </span>
          </div>

          <div ref={titleRef} className="mb-6">
            <h2 className="text-4xl md:text-6xl font-bold">
              <div className="animate-text-gradient bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto]">
                {splitText('Smart Tech.')}
              </div>
              <div className="text-foreground mt-2">
                {splitText('Sharp Growth.')}
              </div>
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            We craft digital experiences that go beyond the ordinary. Every service is 
            engineered for results, powered by code, and designed for impact.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.8, 
                delay: service.delay,
                ease: "easeOut"
              }}
              className="group"
              whileHover={{ scale: 1.03, rotateY: 5 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Card className="relative h-full p-8 bg-card/50 border-primary/10 backdrop-blur-sm hover:border-primary/30 hover:shadow-premium transition-all duration-500 overflow-hidden transform-gpu">
                {/* Gradient Background Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                {/* Floating Animation Effect */}
                <motion.div
                  className="absolute top-4 right-4 w-2 h-2 bg-primary/30 rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.8, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.3
                  }}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    className="mb-6"
                    whileHover={{ scale: 1.1, rotate: 5, rotateY: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div className="w-16 h-16 rounded-2xl bg-gradient-primary p-4 shadow-glow group-hover:shadow-premium transition-all duration-300">
                      <service.icon className="w-full h-full text-primary-foreground" />
                    </div>
                  </motion.div>

                  {/* Content */}
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm font-medium text-primary/80 mb-3">
                        {service.subtitle}
                      </p>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>

                    {/* Learn More Link */}
                    <motion.div
                      className="flex items-center text-primary font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
                      whileHover={{ x: 5 }}
                    >
                      <span className="mr-2">Learn More</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
                     style={{ padding: '1px' }}>
                  <div className="w-full h-full rounded-lg bg-card/80 backdrop-blur-sm" />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;