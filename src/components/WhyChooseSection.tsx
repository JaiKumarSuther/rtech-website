import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { 
  Zap, 
  Brain, 
  Code, 
  TrendingUp, 
  Users,
  Star
} from 'lucide-react';

const reasons = [
  {
    icon: Zap,
    title: 'Startup Energy, Enterprise Delivery',
    description: 'We move fast, adapt faster, and scale like pros. Whether you\'re an early-stage startup or an established enterprise, we bring the hustle.',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Brain,
    title: 'Tech Brains with Business Sense',
    description: 'We don\'t just speak code—we speak growth, ROI, user experience, and KPIs.',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    icon: Code,
    title: 'No Templates. No Shortcuts.',
    description: 'Every product we build is custom-coded, user-obsessed, and performance-driven. We don\'t believe in one-size-fits-all.',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    icon: TrendingUp,
    title: 'Built to Rank. Built to Convert.',
    description: 'Our solutions are SEO-friendly, mobile-first, lightning-fast, and conversion-optimized. Because pretty isn\'t enough—performance is power.',
    gradient: 'from-orange-500 to-red-500'
  },
  {
    icon: Users,
    title: 'We\'re Not Vendors. We\'re Partners.',
    description: 'We work with you, not for you. Transparent communication, agile methods, and support that goes beyond launch.',
    gradient: 'from-indigo-500 to-purple-500'
  }
];

const WhyChooseSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section id="why-choose" ref={sectionRef} className="py-24 px-6 bg-gradient-dark relative overflow-hidden">
      {/* Office Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1920&q=80"
          alt="Innovative office space with modern technology"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background/95" />
      </div>
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background" />
      
      <motion.div
        className="absolute bottom-0 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 7,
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
            <Star className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-medium text-muted-foreground">
              Why Choose Us
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Because You Don't Need Just{' '}
            <span className="animate-text-gradient bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto]">
              Developers
            </span>
            —<br />You Need{' '}
            <span className="animate-text-gradient bg-clip-text text-transparent bg-gradient-to-r from-accent via-primary to-accent bg-[length:200%_auto]">
              Disruptors.
            </span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed"
          >
            At R TECHNOLOGIES, we don't just write code—we solve business problems with clean logic, 
            bold ideas, and bulletproof execution.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg text-muted-foreground max-w-3xl mx-auto mt-4"
          >
            We're the tech team that gets business. The creative minds that get metrics. 
            And the development partners who deliver—every time.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-lg font-semibold text-foreground max-w-2xl mx-auto mt-6"
          >
            Here's why ambitious startups and scaling businesses choose us and stay with us.
          </motion.p>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.8, 
                delay: 0.2 + (index * 0.1),
                ease: "easeOut"
              }}
              className="group"
              whileHover={{ scale: 1.03, rotateY: 5 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Card className={`relative h-full p-8 bg-card/50 border-primary/10 backdrop-blur-sm hover:border-primary/30 hover:shadow-premium transition-all duration-500 overflow-hidden transform-gpu ${index === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}>
                {/* Gradient Background Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${reason.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                {/* Animated Corner Accent */}
                <motion.div
                  className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  animate={{
                    rotate: [0, 5, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    className="mb-6"
                    whileHover={{ scale: 1.1, rotate: 10, rotateY: 15 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div className="w-16 h-16 rounded-2xl bg-gradient-primary p-4 shadow-glow group-hover:shadow-premium transition-all duration-300">
                      <reason.icon className="w-full h-full text-primary-foreground" />
                    </div>
                  </motion.div>

                  {/* Content */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors leading-tight">
                      {reason.title}
                    </h3>

                    <p className="text-muted-foreground leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Gradient Line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center mt-16"
        >
          <div className="inline-block p-8 rounded-3xl bg-gradient-primary/10 border border-primary/20 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to disrupt your industry?
            </h3>
            <p className="text-muted-foreground mb-6">
              Let's build something extraordinary together.
            </p>
            <motion.button
              className="px-8 py-3 bg-gradient-primary text-primary-foreground rounded-xl font-semibold hover:shadow-glow transition-all duration-300 transform-gpu"
              whileHover={{ scale: 1.05, rotateX: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              style={{ transformStyle: 'preserve-3d' }}
            >
              Get Started Today
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseSection;