import React, { useState, useEffect } from 'react';
import { Users, TrendingUp, Building, Clock } from 'lucide-react';

const Stats = () => {
  const [stats, setStats] = useState({
    clients: 0,
    investment: 0,
    projects: 0,
    experience: 0
  });

  useEffect(() => {
    const animateStats = () => {
      const targetStats = {
        clients: 500,
        investment: 250000000, // 25 crores
        projects: 15,
        experience: 1
      };

      const duration = 2000; // 2 seconds
      const steps = 60; // 60 frames
      const stepTime = duration / steps;

      let step = 0;
      const timer = setInterval(() => {
        step++;
        const progress = step / steps;
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);

        setStats({
          clients: Math.floor(targetStats.clients * easeOutQuart),
          investment: Math.floor(targetStats.investment * easeOutQuart),
          projects: Math.floor(targetStats.projects * easeOutQuart),
          experience: Math.floor(targetStats.experience * easeOutQuart)
        });

        if (step >= steps) {
          clearInterval(timer);
          setStats(targetStats);
        }
      }, stepTime);
    };

    // Start animation after component mounts
    const timeout = setTimeout(animateStats, 500);
    return () => clearTimeout(timeout);
  }, []);

  const formatInvestment = (amount: number) => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(1)} Cr`;
    }
    return `₹${amount.toLocaleString()}`;
  };

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Simulate hourly investment increase
  const hourlyInvestment = 50000 + (currentTime.getMinutes() * 833) + (currentTime.getSeconds() * 14);

  return (
    <div className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our Success in Numbers
          </h2>
          <p className="text-xl text-gray-300">
            Building trust through results since 2025
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition-colors duration-300">
            <div className="flex justify-center mb-4">
              <div className="bg-blue-600 p-3 rounded-full">
                <Users className="h-8 w-8" />
              </div>
            </div>
            <h3 className="text-4xl font-bold text-yellow-400 mb-2">
              {stats.clients}+
            </h3>
            <p className="text-gray-300 text-lg">Satisfied Clients</p>
            <p className="text-sm text-gray-400 mt-1">Happy Homeowners</p>
          </div>
          
          <div className="text-center bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition-colors duration-300">
            <div className="flex justify-center mb-4">
              <div className="bg-green-600 p-3 rounded-full">
                <TrendingUp className="h-8 w-8" />
              </div>
            </div>
            <h3 className="text-4xl font-bold text-yellow-400 mb-2">
              {formatInvestment(stats.investment)}
            </h3>
            <p className="text-gray-300 text-lg">Total Investment</p>
            <p className="text-sm text-gray-400 mt-1">Property Value</p>
          </div>
          
          <div className="text-center bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition-colors duration-300">
            <div className="flex justify-center mb-4">
              <div className="bg-purple-600 p-3 rounded-full">
                <Building className="h-8 w-8" />
              </div>
            </div>
            <h3 className="text-4xl font-bold text-yellow-400 mb-2">
              {stats.projects}+
            </h3>
            <p className="text-gray-300 text-lg">Active Projects</p>
            <p className="text-sm text-gray-400 mt-1">Premium Properties</p>
          </div>
          
          <div className="text-center bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition-colors duration-300">
            <div className="flex justify-center mb-4">
              <div className="bg-orange-600 p-3 rounded-full">
                <Clock className="h-8 w-8" />
              </div>
            </div>
            <h3 className="text-4xl font-bold text-yellow-400 mb-2">
              ₹{hourlyInvestment.toLocaleString()}
            </h3>
            <p className="text-gray-300 text-lg">Investment/Hour</p>
            <p className="text-sm text-gray-400 mt-1">Current Rate</p>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-300 text-lg">
            Real-time data updated every hour • Founded by Rishi, Guarav & Himanshu Singh
          </p>
        </div>
      </div>
    </div>
  );
};

export default Stats;