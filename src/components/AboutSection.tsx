import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Target, 
  Users, 
  Award, 
  Rocket,
  ArrowRight,
  Zap
} from 'lucide-react';

const stats = [
  { icon: Target, label: 'Projects Delivered', value: '500+' },
  { icon: Users, label: 'Happy Clients', value: '200+' },
  { icon: Award, label: 'Years Experience', value: '5+' },
  { icon: Rocket, label: 'Success Rate', value: '99%' }
];

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section id="about" ref={sectionRef} className="py-24 px-6 bg-background relative overflow-hidden">
      {/* Office Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1920&q=80"
          alt="Professional team working in modern office"
          className="w-full h-full object-cover opacity-5"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background" />
      </div>
      {/* Background Effects */}
      <motion.div
        className="absolute top-1/2 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 border border-primary/20 backdrop-blur-sm mb-6">
                <Zap className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-sm font-medium text-muted-foreground">
                  About R Technologies
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                We Don't Just Build Software.{' '}
                <span className="animate-text-gradient bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto]">
                  We Build What's Next.
                </span>
              </h2>

              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  At <span className="text-foreground font-semibold">R TECHNOLOGIES</span>, we turn ideas into high-impact digital products. 
                  Based in Pakistan, we're a next-gen software development company delivering custom solutions in web 
                  development, mobile app development, UI/UX design, and digital transformation.
                </p>
                
                <p>
                  We're the team brands call when they're tired of the slow, the sloppy, and the same-old.
                </p>
                
                <p className="font-medium text-foreground">
                  No tech jargon. No bloated processes. Just clean code, smart design, and solutions that scale.
                </p>
                
                <p>
                  <span className="text-primary font-semibold">Startups trust us.</span>{' '}
                  <span className="text-accent font-semibold">Enterprises grow with us.</span>{' '}
                  <span className="text-foreground font-semibold">Users love what we build.</span>
                </p>
                
                <p className="text-xl font-bold text-foreground">
                  And you? You're next.
                </p>
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.05, rotateX: 5 }}
              whileTap={{ scale: 0.95 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Button
                size="lg"
                className="group bg-gradient-primary hover:shadow-glow transition-all duration-300 px-8 py-4 transform-gpu"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Start Your Journey
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + (index * 0.1) }}
                className="group"
                whileHover={{ scale: 1.05, rotateY: 5 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <Card className="p-6 bg-card/50 border-primary/10 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 text-center group-hover:shadow-card transform-gpu">
                  <motion.div
                    className="mb-4"
                    whileHover={{ scale: 1.1, rotate: 5, rotateY: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-primary p-3 shadow-glow">
                      <stat.icon className="w-full h-full text-primary-foreground" />
                    </div>
                  </motion.div>
                  
                  <div className="text-3xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {stat.value}
                  </div>
                  
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;