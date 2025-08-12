import React from 'react';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Partners from '../components/Partners';
import Directors from '../components/Directors';
import ContactForm from '../components/ContactForm';

const HomePage = () => {
  return (
    <div>
      <Hero />
      <Stats />
      <Partners />
      <Directors />
      <ContactForm />
    </div>
  );
};

export default HomePage;