import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { learningResources, faqData } from '../mock';
import { BookOpen, TrendingUp, Shield, DollarSign, Briefcase, Brain, Clock, Star, CheckCircle2 } from 'lucide-react';

const iconMap = {
  BookOpen,
  TrendingUp,
  Shield,
  DollarSign,
  Briefcase,
  Brain
};

const Resources = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredResources = selectedCategory === 'All'
    ? learningResources
    : learningResources.filter(resource => resource.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section 
        className="relative py-32 overflow-hidden"
        style={{
          backgroundImage: 'url(https://customer-assets.emergentagent.com/job_vit-trading-experts/artifacts/497gui91_image.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-900/90 to-slate-950/95"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Learning <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Resources</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Comprehensive trading courses and educational materials for all skill levels
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-12 bg-slate-900 border-b border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/30'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResources.map((resource) => {
              const IconComponent = iconMap[resource.icon] || BookOpen;
              return (
                <Card key={resource.id} className="bg-slate-800/50 backdrop-blur-sm border-slate-700 overflow-hidden hover:border-orange-500/50 transition-all duration-300 group">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="bg-gradient-to-br from-orange-500 to-red-600 w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-7 h-7 text-white" />
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        resource.category === 'Beginner' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                        resource.category === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                        'bg-red-500/20 text-red-400 border border-red-500/30'
                      }`}>
                        {resource.category}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-3">{resource.title}</h3>
                    <p className="text-slate-400 mb-4 leading-relaxed">{resource.description}</p>
                    
                    <div className="flex items-center justify-between text-sm text-slate-400 mb-6">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {resource.duration}
                      </div>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-500 mr-1 fill-yellow-500" />
                        <span className="text-slate-300">4.8</span>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-slate-700 hover:bg-gradient-to-r hover:from-orange-500 hover:to-red-600 text-white font-semibold transition-all duration-300">
                      Start Learning
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Your Learning Journey
            </h2>
            <p className="text-xl text-slate-400">
              Follow our structured path from beginner to expert trader
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 to-red-600 hidden md:block"></div>
              
              {/* Steps */}
              <div className="space-y-8">
                {[
                  { step: 1, title: 'Foundation', description: 'Learn stock market basics and terminology', color: 'from-green-500 to-green-600' },
                  { step: 2, title: 'Technical Analysis', description: 'Master charts, patterns, and indicators', color: 'from-blue-500 to-blue-600' },
                  { step: 3, title: 'Strategy Development', description: 'Build and backtest trading strategies', color: 'from-purple-500 to-purple-600' },
                  { step: 4, title: 'Risk Management', description: 'Protect your capital and manage risks', color: 'from-yellow-500 to-yellow-600' },
                  { step: 5, title: 'Advanced Trading', description: 'Options, derivatives, and AI strategies', color: 'from-orange-500 to-red-600' }
                ].map((item) => (
                  <div key={item.step} className="relative flex items-start md:items-center">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-white font-bold text-xl shadow-lg z-10 flex-shrink-0`}>
                      {item.step}
                    </div>
                    <div className="ml-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 flex-1 hover:border-orange-500/50 transition-all duration-300">
                      <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-slate-400">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-slate-400">
                Everything you need to know about our platform
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {faqData.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={`item-${faq.id}`}
                  className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl px-6 hover:border-orange-500/50 transition-all duration-300"
                >
                  <AccordionTrigger className="text-white font-semibold hover:text-orange-400 text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-400 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Begin Your Trading Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Start with our free beginner courses today
          </p>
          <Button className="bg-white text-orange-600 hover:bg-slate-100 font-bold px-10 py-6 text-lg shadow-2xl transition-all duration-300 hover:scale-105">
            Browse All Courses
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Resources;