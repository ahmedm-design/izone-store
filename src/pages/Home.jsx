import React from 'react';
import Hero from '../components/sections/Hero.jsx';
import ProductsSection from '../components/sections/ProductsSection.jsx';
import CategoriesSection from '../components/sections/CategoriesSection.jsx';
import OffersSection from '../components/sections/OffersSection.jsx';
import BrandsSection from '../components/sections/BrandsSection.jsx';
import TestimonialsSection from '../components/sections/TestimonialsSection.jsx';

export default function Home() {
  return (
    <main>
      <Hero />
      <CategoriesSection />
      <ProductsSection />
      <OffersSection />
      <BrandsSection />
      <TestimonialsSection />
    </main>
  );
}
