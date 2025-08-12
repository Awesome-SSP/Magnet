import React from 'react';
import { User, Award, Briefcase } from 'lucide-react';

const Directors = () => {
  const directors = [
    {
      name: 'Rishi',
      role: 'Co-Founder & Director',
      expertise: 'Real Estate Strategy',
      experience: '10+ Years',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400&h=400',
      description: 'Visionary leader with extensive experience in Gurugram real estate market.',
      achievements: ['Market Analysis Expert', 'Strategic Planning', 'Client Relations']
    },
    {
      name: 'Guarav',
      role: 'Co-Founder & Director',
      expertise: 'Business Development',
      experience: '8+ Years',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400&h=400',
      description: 'Dynamic professional specializing in developer partnerships and business growth.',
      achievements: ['Partnership Development', 'Sales Excellence', 'Team Leadership']
    },
    {
      name: 'Himanshu Singh',
      role: 'Co-Founder & Director',
      expertise: 'Operations & Finance',
      experience: '12+ Years',
      image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400&h=400',
      description: 'Finance expert ensuring smooth operations and strategic financial planning.',
      achievements: ['Financial Management', 'Operations Excellence', 'Risk Management']
    }
  ];

  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Meet Our Founding Directors
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Three visionary leaders who founded Home Magnet in 2025 with a mission to 
            revolutionize the real estate experience in Gurugram.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {directors.map((director, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="relative">
                <img
                  src={director.image}
                  alt={director.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <h3 className="text-xl font-bold text-white">{director.name}</h3>
                  <p className="text-blue-200">{director.role}</p>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Briefcase className="h-5 w-5 text-blue-600" />
                    <span className="text-sm font-medium text-gray-700">{director.expertise}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Award className="h-5 w-5 text-yellow-600" />
                    <span className="text-sm font-medium text-gray-700">{director.experience}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">{director.description}</p>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Key Achievements:</h4>
                  <ul className="space-y-1">
                    {director.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span className="text-sm text-gray-600">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 bg-blue-600 rounded-xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Founded on Vision, Built on Trust</h3>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            In 2025, three industry veterans came together with a shared vision to transform 
            the real estate landscape in Gurugram. Today, Home Magnet stands as a testament 
            to their commitment to excellence and client satisfaction.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Directors;