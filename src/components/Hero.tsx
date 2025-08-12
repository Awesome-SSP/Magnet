import React from 'react';
import { ArrowRight, MapPin, Award, Users } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')"
        }}
      ></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Find Your Dream Home in
            <span className="block text-yellow-400">Gurugram</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
            Partner with Home Magnet for premium real estate investments. 
            We connect you with top developers like M3M, BPTP, Smart World, Hero Homes & HCBS.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2">
              <span>Explore Projects</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-blue-900 font-semibold px-8 py-4 rounded-lg transition-colors duration-200">
              Schedule Consultation
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-3">
              <div className="bg-yellow-500 p-3 rounded-full">
                <MapPin className="h-6 w-6 text-black" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-lg">Prime Locations</h3>
                <p className="text-blue-200">Gurugram's Best Areas</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-3">
              <div className="bg-yellow-500 p-3 rounded-full">
                <Award className="h-6 w-6 text-black" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-lg">Top Developers</h3>
                <p className="text-blue-200">Trusted Partners</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-3">
              <div className="bg-yellow-500 p-3 rounded-full">
                <Users className="h-6 w-6 text-black" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-lg">Expert Team</h3>
                <p className="text-blue-200">Founded in 2025</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;