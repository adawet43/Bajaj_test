import React from 'react';
import { Card } from '../components/ui/card';
import { Target, Eye, Users, Award, TrendingUp } from 'lucide-react';
import { teamMembers } from '../mock';

const About = () => {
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
            About <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">VIT Trading Experts</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Empowering VIT Vellore students with world-class trading education and AI-powered strategies
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700 p-8 hover:border-orange-500/50 transition-all duration-300">
              <div className="bg-gradient-to-br from-orange-500 to-red-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
              <p className="text-slate-300 leading-relaxed text-lg">
                To democratize trading education for VIT students by providing accessible, cutting-edge learning resources that combine traditional trading wisdom with modern AI and machine learning techniques.
              </p>
            </Card>

            <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700 p-8 hover:border-orange-500/50 transition-all duration-300">
              <div className="bg-gradient-to-br from-orange-500 to-red-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">Our Vision</h2>
              <p className="text-slate-300 leading-relaxed text-lg">
                To become India's leading student-focused trading education platform, creating financially literate graduates who can confidently navigate the stock market and build long-term wealth.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-8 text-center">Our Story</h2>
            <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
              <p>
                VIT Trading Experts was founded in 2023 by a group of VIT alumni who recognized the growing interest among students in stock market investing and trading. Having experienced the challenges of learning trading without proper guidance, they decided to create a platform specifically designed for the VIT community.
              </p>
              <p>
                What started as weekend workshops in VIT's computer labs has now grown into a comprehensive online platform serving hundreds of students. Our unique approach combines traditional technical analysis with modern machine learning algorithms, giving students an edge in today's data-driven markets.
              </p>
              <p>
                We believe that financial literacy and trading skills are essential for the modern professional. Through our courses, students not only learn to trade but also develop critical thinking, risk management, and data analysis skills that serve them well in any career path.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Meet Our Experts
            </h2>
            <p className="text-xl text-slate-400">
              Learn from industry professionals with real-world experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {teamMembers.map((member) => (
              <Card key={member.id} className="bg-slate-800/50 backdrop-blur-sm border-slate-700 p-6 text-center hover:border-orange-500/50 transition-all duration-300 group">
                <div className="relative mb-6 inline-block">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full object-cover border-4 border-orange-500 mx-auto group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-gradient-to-br from-orange-500 to-red-600 w-10 h-10 rounded-full flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                <p className="text-orange-400 font-semibold mb-3">{member.role}</p>
                <p className="text-slate-400 text-sm leading-relaxed">{member.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-slate-950 to-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '500+', label: 'Active Students', icon: Users },
              { number: '50+', label: 'Courses Available', icon: Award },
              { number: '95%', label: 'Success Rate', icon: TrendingUp },
              { number: '1000+', label: 'Hours of Content', icon: Target }
            ].map((stat, index) => (
              <div key={index} className="group">
                <div className="bg-gradient-to-br from-orange-500 to-red-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <p className="text-4xl font-bold text-white mb-2">{stat.number}</p>
                <p className="text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;