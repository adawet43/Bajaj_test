import React from 'react';
import TradingCalculator from '../components/TradingCalculator';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { TrendingUp, Target, Users, Award, ArrowRight, BookOpen, Brain, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { testimonials } from '../mock';

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section with Background */}
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(https://customer-assets.emergentagent.com/job_vit-trading-experts/artifacts/497gui91_image.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-900/90 to-slate-950/95"></div>
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Side - Hero Text */}
            <div className="flex flex-col justify-center">
              <div className="inline-flex items-center bg-orange-500/10 border border-orange-500/30 rounded-full px-4 py-2 mb-6 w-fit">
                <span className="text-orange-400 text-sm font-medium">For VIT Vellore Students</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                Optimizing Stock Trading Strategy
                <span className="block mt-2 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                  With Reinforcement Learning
                </span>
              </h1>
              
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Master the art of trading with AI-powered strategies, real-time market analysis, and expert guidance tailored for VIT students.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-semibold px-8 py-6 text-lg shadow-lg shadow-orange-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/40">
                  Start Learning
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button variant="outline" className="border-2 border-slate-600 text-slate-200 hover:bg-slate-800 px-8 py-6 text-lg font-semibold transition-all duration-300">
                  Watch Demo
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div>
                  <p className="text-3xl font-bold text-orange-500">500+</p>
                  <p className="text-slate-400 text-sm">Active Students</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-orange-500">50+</p>
                  <p className="text-slate-400 text-sm">Courses</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-orange-500">95%</p>
                  <p className="text-slate-400 text-sm">Success Rate</p>
                </div>
              </div>
            </div>

            {/* Right Side - Trading Calculator */}
            <div className="lg:mt-0 mt-12">
              <TradingCalculator />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why Choose VIT Trading Experts?
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Comprehensive trading education designed specifically for VIT students
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: 'AI-Powered Learning',
                description: 'Learn trading strategies enhanced with machine learning and reinforcement learning algorithms.'
              },
              {
                icon: BookOpen,
                title: 'Comprehensive Courses',
                description: 'From basics to advanced techniques, structured learning paths for all skill levels.'
              },
              {
                icon: Target,
                title: 'Practice Simulator',
                description: 'Risk-free virtual trading environment to practice strategies before investing real money.'
              },
              {
                icon: Users,
                title: 'Expert Mentorship',
                description: 'Learn from experienced traders and industry professionals with personalized guidance.'
              },
              {
                icon: Shield,
                title: 'Risk Management',
                description: 'Master portfolio protection strategies and learn to minimize investment risks.'
              },
              {
                icon: Award,
                title: 'Certification',
                description: 'Earn recognized certificates upon course completion to boost your resume.'
              }
            ].map((feature, index) => (
              <Card key={index} className="bg-slate-800/50 backdrop-blur-sm border-slate-700 p-6 hover:border-orange-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/10 group">
                <div className="bg-gradient-to-br from-orange-500 to-red-600 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              What Our Students Say
            </h2>
            <p className="text-xl text-slate-400">
              Success stories from VIT students
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="bg-slate-800/50 backdrop-blur-sm border-slate-700 p-6 hover:border-orange-500/50 transition-all duration-300">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-orange-500"
                  />
                  <div className="ml-4">
                    <h4 className="text-white font-semibold">{testimonial.name}</h4>
                    <p className="text-slate-400 text-sm">{testimonial.course}</p>
                  </div>
                </div>
                <p className="text-slate-300 italic leading-relaxed">"{testimonial.text}"</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMS4xLS45LTItMi0ycy0yIC45LTIgMiAuOSAyIDIgMiAyLS45IDItMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Your Trading Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join hundreds of VIT students already mastering the stock market
          </p>
          <Button className="bg-white text-orange-600 hover:bg-slate-100 font-bold px-10 py-6 text-lg shadow-2xl transition-all duration-300 hover:scale-105">
            Enroll Now - It's Free!
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;