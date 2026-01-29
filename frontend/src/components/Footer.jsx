import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-to-br from-orange-500 to-red-600 p-2 rounded-lg">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">VIT TRADING EXPERTS</h3>
                <p className="text-xs text-slate-400">VIT Vellore</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Empowering VIT students with cutting-edge trading education and AI-powered strategies.
            </p>
            <div className="flex space-x-3 mt-4">
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-orange-500 text-slate-400 hover:text-white transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-orange-500 text-slate-400 hover:text-white transition-all duration-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-orange-500 text-slate-400 hover:text-white transition-all duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-orange-500 text-slate-400 hover:text-white transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-slate-400 hover:text-orange-500 text-sm transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-orange-500 text-sm transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/resources" className="text-slate-400 hover:text-orange-500 text-sm transition-colors duration-300">
                  Learning Resources
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-orange-500 text-sm transition-colors duration-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-slate-400 hover:text-orange-500 text-sm transition-colors duration-300">
                  Trading Calculator
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-orange-500 text-sm transition-colors duration-300">
                  Beginner Courses
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-orange-500 text-sm transition-colors duration-300">
                  Advanced Strategies
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-orange-500 text-sm transition-colors duration-300">
                  Market Analysis
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-orange-500 mt-1 flex-shrink-0" />
                <span className="text-slate-400 text-sm">
                  VIT University, Vellore<br />Tamil Nadu, India - 632014
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <a href="mailto:info@vittradingexperts.com" className="text-slate-400 hover:text-orange-500 text-sm transition-colors duration-300">
                  info@vittradingexperts.com
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-slate-400 hover:text-orange-500 text-sm transition-colors duration-300">
                  +91 98765 43210
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">
            © 2025 VIT Trading Experts. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-slate-400 hover:text-orange-500 text-sm transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-slate-400 hover:text-orange-500 text-sm transition-colors duration-300">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;