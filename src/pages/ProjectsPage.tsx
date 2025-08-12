import React from 'react';
import { MapPin, Calendar, Home, DollarSign, Star } from 'lucide-react';

const ProjectsPage = () => {
  const projects = [
    {
      id: 1,
      name: 'M3M Golfestate',
      developer: 'M3M',
      location: 'Sector 65, Gurugram',
      price: '₹1.2 Cr onwards',
      status: 'Ready to Move',
      type: '3/4 BHK Apartments',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Swimming Pool', 'Gym', 'Club House', 'Security', 'Power Backup']
    },
    {
      id: 2,
      name: 'BPTP Verti Green',
      developer: 'BPTP',
      location: 'Sector 102, Gurugram',
      price: '₹3 Cr onwards',
      status: 'Under Construction',
      type: '2/3 BHK Apartments',
      rating: 4.6,
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Garden', 'Parking', 'Modern Kitchen', 'Balcony', 'Security']
    },
    {
      id: 3,
      name: 'Smart World Orchard',
      developer: 'Smart World',
      location: 'Sector 61, Gurugram',
      price: '₹1.5 Cr onwards',
      status: 'Ready to Move',
      type: '3/4 BHK Apartments',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Rooftop Garden', 'Spa', 'Business Center', 'Kids Play Area', 'Concierge']
    },
    {
      id: 4,
      name: 'Hero Homes',
      developer: 'Hero Homes',
      location: 'Sector 88, Gurugram',
      price: '₹80 Lac onwards',
      status: 'Launching Soon',
      type: '2/3 BHK Apartments',
      rating: 4.7,
      image: 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Green Spaces', 'Clubhouse', '24/7 Security', 'Gym', 'Swimming Pool']
    },
    {
      id: 5,
      name: 'HCBS Sports Ville',
      developer: 'HCBS',
      location: 'Sector 1, Gurugram',
      price: '₹1.8 Cr onwards',
      status: 'Ready to Move',
      type: '4/5 BHK Villas',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Private Garden', 'Sports Facilities', 'Premium Interiors', 'Gated Community', 'Maintenance']
    },
    {
      id: 6,
      name: 'M3M Golf Hills',
      developer: 'M3M',
      location: 'Sector 79, Gurugram',
      price: '₹2.2 Cr onwards',
      status: 'Under Construction',
      type: '3/4 BHK Apartments',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Golf Course View', 'Luxury Amenities', 'Valet Parking', 'Concierge', 'Spa & Wellness']
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ready to Move':
        return 'bg-green-100 text-green-800';
      case 'Under Construction':
        return 'bg-yellow-100 text-yellow-800';
      case 'Launching Soon':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Premium Projects in Gurugram
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover luxury living with our curated selection of premium properties from 
            top developers in Gurugram's most sought-after locations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="relative">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 bg-white rounded-lg px-2 py-1 flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium">{project.rating}</span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{project.name}</h3>
                  <span className="text-sm text-blue-600 font-medium">{project.developer}</span>
                </div>
                
                <div className="flex items-center text-gray-600 mb-3">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span className="text-sm">{project.location}</span>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-gray-600">
                    <Home className="h-4 w-4 mr-2" />
                    <span className="text-sm">{project.type}</span>
                  </div>
                  <div className="flex items-center text-green-600 font-semibold">
                    <span className="text-sm">{project.price}</span>
                  </div>
                </div>
                
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Features:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((feature, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-50 text-blue-700 rounded-md text-xs"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
                
                <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our team of experts can help you find the perfect property that matches your requirements and budget.
            </p>
          </div>
          
          <div className="max-w-md mx-auto">
            <form className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Your Phone"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <textarea
                  placeholder="Your Requirements"
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
              >
                Get Expert Assistance
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;