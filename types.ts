// Fix: Import `FC` type directly to avoid using the `React` namespace.
import type { FC, SVGProps } from 'react';

export interface Service {
  title: string;
  description: string;
  // Fix: Use the imported `FC` type instead of `React.FC`.
  Icon: FC<SVGProps<SVGSVGElement>>;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  image: string;
}

export interface NavLink {
    href: string;
    label: string;
}