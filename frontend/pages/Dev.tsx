import React from 'react';
import { AboutIT } from './About';
import { PortfolioIT } from './Portfolio';

export const Dev: React.FC = () => (
  <div className="bg-white text-gray-900">
    <AboutIT />
    <PortfolioIT />
  </div>
);
