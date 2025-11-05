
import React from 'react';
import type { Service } from '../types';
import { OilIcon, DiagnosticsIcon, TireIcon, DetailingIcon, RepairIcon, BatteryIcon } from './icons/Icons';

const services: Service[] = [
  { title: 'Oil Change', description: 'Keep your engine running smoothly with premium oil.', Icon: OilIcon },
  { title: 'Diagnostics', description: 'Advanced tools to detect and resolve any issue.', Icon: DiagnosticsIcon },
  { title: 'Tire Services', description: 'Top brands for replacement, rotation, and alignment.', Icon: TireIcon },
  { title: 'Detailing', description: 'Restore your car’s shine, inside and out.', Icon: DetailingIcon },
  { title: 'Brake Repairs', description: 'Ensuring your safety with expert brake service.', Icon: RepairIcon },
  { title: 'Battery Check', description: 'Reliable battery testing and replacement.', Icon: BatteryIcon },
];

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
  <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2 text-center">
    <div className="mb-4 inline-block p-4 bg-amber-100 rounded-full">
      <service.Icon className="h-10 w-10 text-amber-500" />
    </div>
    <h3 className="text-2xl font-bold mb-2 text-gray-900">{service.title}</h3>
    <p className="text-gray-600">{service.description}</p>
  </div>
);

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900">Our Professional Services</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            We offer a comprehensive range of car care services to meet all your needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
