import React from 'react';
import { Star, Award, Shield, CheckCircle, Building } from 'lucide-react';

const Partners = () => {
  const partners = [
    {
      name: 'M3M',
      logo: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
      description: 'Premium luxury developments with world-class amenities',
      rating: 4.9,
      projects: 8
    },
    {
      name: 'BPTP',
      logo: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
      description: 'Affordable luxury housing with modern designs',
      rating: 4.7,
      projects: 12
    },
    {
      name: 'Smart World',
      logo: 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
      description: 'Smart homes with cutting-edge technology',
      rating: 4.8,
      projects: 6
    },
    {
      name: 'Hero Homes',
      logo: 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
      description: 'Trusted name in quality construction',
      rating: 4.6,
      projects: 10
    },
    {
      name: 'HCBS',
      logo: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
      description: 'Premium residential and commercial spaces',
      rating: 4.8,
      projects: 5
    }
  ];

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Trusted Developer Partners
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We've partnered with Gurugram's most reputable developers to bring you 
            the finest selection of premium properties.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {partners.map((partner, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
              <div className="relative mb-4">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="w-full h-40 object-cover rounded-lg"
                />
                <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium">{partner.rating}</span>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{partner.name}</h3>
              <p className="text-gray-600 mb-4">{partner.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1 text-blue-600">
                  <Building className="h-4 w-4" />
                  <span className="text-sm font-medium">{partner.projects} Projects</span>
                </div>
                <div className="flex items-center space-x-1 text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm font-medium">Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="bg-blue-50 rounded-xl p-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-blue-600 p-3 rounded-full">
                <Award className="h-8 w-8 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Why Choose Our Partners?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="flex items-center space-x-3">
                <Shield className="h-6 w-6 text-blue-600" />
                <div className="text-left">
                  <h4 className="font-semibold text-gray-900">Quality Assurance</h4>
                  <p className="text-gray-600 text-sm">RERA approved projects</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-green-600" />
                <div className="text-left">
                  <h4 className="font-semibold text-gray-900">Timely Delivery</h4>
                  <p className="text-gray-600 text-sm">On-time project completion</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Award className="h-6 w-6 text-yellow-600" />
                <div className="text-left">
                  <h4 className="font-semibold text-gray-900">Award Winners</h4>
                  <p className="text-gray-600 text-sm">Industry recognition</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Partners;