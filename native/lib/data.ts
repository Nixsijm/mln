import type { ComponentType } from 'react';
import {
  Plane,
  MapPin,
  Clock,
  Ship,
  Camera,
  PartyPopper,
  RotateCcw,
  Route,
  FileText,
} from 'lucide-react-native';

const iconMap = {
  Plane,
  MapPin,
  Clock,
  Ship,
  Camera,
  PartyPopper,
  RotateCcw,
  Route,
  FileText,
};

export type ServiceIconName = keyof typeof iconMap;

export function getServiceIcon(name: ServiceIconName): ComponentType<{ size?: number; color?: string }> {
  return iconMap[name] ?? iconMap.Plane;
}

export const services = [
  { id: 'airport', name: 'Airport Transfers', icon: 'Plane' as const, description: 'Reliable pickups & drop-offs at MIA, FLL, and PBI airports.' },
  { id: 'hourly', name: 'Hourly / As Directed', icon: 'Clock' as const, description: 'Flexible hourly service for meetings, events, or city tours.' },
  { id: 'p2p', name: 'Point-to-Point', icon: 'MapPin' as const, description: 'Direct rides between any two locations in South Florida.' },
  { id: 'seaport', name: 'Seaport Transfers', icon: 'Ship' as const, description: 'Cruise port transfers at Port Miami and Port Everglades.' },
  { id: 'tours', name: 'City Tours', icon: 'Camera' as const, description: "Explore Miami's best attractions in luxury comfort." },
  { id: 'events', name: 'Special Events', icon: 'PartyPopper' as const, description: 'Weddings, proms, galas — arrive in style.' },
  { id: 'roundtrip', name: 'Round Trip', icon: 'RotateCcw' as const, description: 'Book your outbound and return in one easy reservation.' },
  { id: 'roadshow', name: 'Road Show', icon: 'Route' as const, description: 'Multi-stop corporate road shows with professional chauffeurs.' },
  { id: 'custom', name: 'Custom Itinerary', icon: 'FileText' as const, description: 'Tailor a unique travel plan to fit your exact needs.' },
  { id: 'birthday', name: 'Birthday Party', icon: 'PartyPopper' as const, description: 'Celebrate in style with a luxury ride for the birthday crew.' },
];

// First vehicle images use local assets from src/assets/vehicles (copied to native/assets/vehicles)
const escaladeImg = require('../assets/vehicles/escalade.png');
const executiveSedanImg = require('../assets/vehicles/executive-sedan.png');
const sClassImg = require('../assets/vehicles/s-class.png');
const sprinterImg = require('../assets/vehicles/sprinter.png');
const suvImg = require('../assets/vehicles/suv.png');

export type Vehicle = {
  id: string;
  name: string;
  type: string;
  passengers: number;
  luggage: number;
  /** Local asset (require) or remote URI string */
  image: number | string;
  description: string;
  features: string[];
  gallery: string[];
};

export const vehicles: Vehicle[] = [
  {
    id: 'ESC',
    name: 'Cadillac Escalade',
    type: 'SUV',
    passengers: 6,
    luggage: 6,
    image: escaladeImg,
    description: 'Cadillac Escalade ESV. Premium full-size SUV for executive travel and group rides.',
    features: ['Leather interior', 'Climate control', 'Wi-Fi', 'USB ports'],
    gallery: [
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/escalade3.jpg',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/escalade-2-da1a298d.jpg',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/escalade4.jpg',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/escalade5.jpg',
    ],
  },
  {
    id: 'EXESED',
    name: 'Executive Sedan',
    type: 'Sedan',
    passengers: 3,
    luggage: 3,
    image: executiveSedanImg,
    description: 'Cadillac CT5 or similar. Perfect for corporate travel and airport transfers.',
    features: ['Leather interior', 'Wi-Fi', 'Bottled water', 'Phone charger'],
    gallery: [
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/ct5-2.webp',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/ct5-1.webp',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/ct5-8.jpg',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/ct5-9.jpg',
    ],
  },
  {
    id: 'LUXSUV',
    name: 'Luxury SUV',
    type: 'SUV',
    passengers: 6,
    luggage: 6,
    image: escaladeImg,
    description: 'Premium luxury SUV. Spacious and refined for discerning travelers.',
    features: ['Premium leather', 'Climate control', 'Wi-Fi', 'Ambient lighting'],
    gallery: [
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/escalade3.jpg',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/escalade-2-da1a298d.jpg',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/escalade4.jpg',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/escalade5.jpg',
    ],
  },
  {
    id: 'LUXSED',
    name: 'S-Class Maybach Package',
    type: 'Sedan',
    passengers: 2,
    luggage: 3,
    image: sClassImg,
    description: 'Mercedes-Benz S-Class with Maybach package. The pinnacle of luxury ground transportation.',
    features: ['Maybach interior', 'Rear recliners', 'Champagne cooler', 'Partition'],
    gallery: [
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/s-class-4.webp',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/s-class-1-e5aa01d8.jpg',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/s-class-3.webp',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/s-class-2.webp',
    ],
  },
  {
    id: 'SPR14',
    name: 'Sprinter',
    type: 'Sprinter Van',
    passengers: 6,
    luggage: 6,
    image: sprinterImg,
    description: 'Mercedes-Benz Sprinter. Ideal for group travel, events, and corporate shuttles.',
    features: ['Conference seating', 'LED lighting', 'Luggage space', 'Premium audio'],
    gallery: [
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/sprinter-int1.webp',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/MERCEDESSPRINTER-3-cb92c705.jpg',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/MERCEDESSPRINTER-2-b450c509.jpg',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/MERCEDESSPRINTER-1-84a5fd60.jpg',
    ],
  },
  {
    id: 'SUV',
    name: 'SUV',
    type: 'SUV',
    passengers: 7,
    luggage: 6,
    image: suvImg,
    description: 'Chevrolet Suburban. Standard SUV for comfortable everyday transportation.',
    features: ['Leather interior', 'Climate control', 'Wi-Fi', 'USB ports'],
    gallery: [
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/suburban4.webp',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/suburban3.webp',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/suburban2.jpg',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/suburban1.png',
    ],
  },
];
