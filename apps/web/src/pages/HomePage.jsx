import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Sparkles, Zap, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const HomePage = () => {
  const features = [
    {
      icon: Sparkles,
      title: 'AI-powered creation',
      description: 'Describe your game idea in plain language and watch our AI bring it to life in seconds.',
      gradient: 'from-primary/10 to-primary/5'
    },
    {
      icon: Zap,
      title: 'Instant deployment',
      description: 'Your game goes live immediately. Share it with friends or publish to the world with one click.',
      gradient: 'from-secondary/10 to-secondary/5'
    },
    {
      icon: Rocket,
      title: 'Limitless possibilities',
      description: 'From puzzle games to adventures, create any genre you can imagine without writing a single line of code.',
      gradient: 'from-primary/10 to-primary/5'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Describe your game',
      description: 'Tell our AI what kind of game you want to create using natural language.'
    },
    {
      number: '02',
      title: 'AI generates',
      description: 'Watch as our advanced AI builds your game mechanics, visuals, and interactions.'
    },
    {
      number: '03',
      title: 'Customize',
      description: 'Fine-tune colors, characters, and gameplay to match your vision perfectly.'
    },
    {
      number: '04',
      title: 'Play & share',
      description: 'Launch your game instantly and share it with players around the world.'
    }
  ];

  const showcaseItems = [
    {
      title: 'Puzzle adventures',
      description: 'Create brain-teasing challenges with unique mechanics',
      color: 'bg-gradient-to-br from-primary/20 to-primary/5'
    },
    {
      title: 'Action platformers',
      description: 'Build fast-paced jumping and running experiences',
      color: 'bg-gradient-to-br from-secondary/20 to-secondary/5'
    },
    {
      title: 'Story-driven games',
      description: 'Craft narrative experiences with branching choices',
      color: 'bg-gradient-to-br from-primary/20 to-primary/5'
    },
    {
      title: 'Multiplayer battles',
      description: 'Design competitive games for friends to play together',
      color: 'bg-gradient-to-br from-secondary/20 to-secondary/5'
    },
    {
      title: 'Educational games',
      description: 'Make learning fun with interactive challenges',
      color: 'bg-gradient-to-br from-primary/20 to-primary/5'
    },
    {
      title: 'Endless runners',
      description: 'Generate infinite procedural gameplay experiences',
      color: 'bg-gradient-to-br from-secondary/20 to-secondary/5'
    }
  ];

  const thirdFeature = features[2];
  const ThirdFeatureIcon = thirdFeature.icon;

  return (
    <>
      <Helmet>
        <title>maz - Game creation made easy with AI</title>
        <meta name="description" content="Create amazing games with the power of AI. No coding required. Describe your idea and watch it come to life instantly." />
      </Helmet>

      <Header />

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Geometric Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight" style={{ letterSpacing: '-0.02em' }}>
              Game creation made easy with AI
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Turn your ideas into playable games in minutes. No coding skills needed, just your imagination and our AI.
            </p>
            <Button 
              size="lg" 
              className="text-base px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 active:scale-[0.98]"
            >
              Try now
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4 leading-snug">
              Why choose maz
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to create, customize, and share your games with the world.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {features.slice(0, 2).map((feature, index) => {
              const FeatureIcon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 border-border">
                    <CardContent className="p-8">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6`}>
                        <FeatureIcon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="hover:shadow-lg transition-all duration-300 border-border">
              <CardContent className="p-8">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${thirdFeature.gradient} flex items-center justify-center mb-6`}>
                  <ThirdFeatureIcon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {thirdFeature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {thirdFeature.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4 leading-snug">
              How it works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From idea to playable game in four simple steps.
            </p>
          </motion.div>

          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-8"
              >
                <div className="text-6xl font-bold text-primary/20 leading-none" style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {step.number}
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-2xl font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase Section */}
      <section id="showcase" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4 leading-snug">
              What you can create
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore the endless possibilities of AI-powered game creation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {showcaseItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-border overflow-hidden">
                  <div className={`h-32 ${item.color}`}></div>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default HomePage;