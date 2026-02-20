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
  Briefcase,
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
  Briefcase,
};

export type ServiceIconName = keyof typeof iconMap;

export function getServiceIcon(name: ServiceIconName): ComponentType<{ size?: number; color?: string }> {
  return iconMap[name] ?? iconMap.Plane;
}

// Service page images from https://www.miamilimousinenetwork.com/service/*
const CDN = 'https://irp.cdn-website.com/0a03089e/dms3rep/multi';

export type Service = {
  id: string;
  name: string;
  icon: ServiceIconName;
  description: string;
  longDescription: string;
  /** First image URL from this service's page on the website */
  image: string;
  /** Additional images from the same service page (for modal gallery) */
  gallery: string[];
  features: string[];
};

export const services: Service[] = [
  {
    id: 'airport',
    name: 'Airport Transfers',
    icon: 'Plane',
    description: 'Pickups & drop-offs at MIA, FLL, and PBI. Your driver meets you at baggage claim.',
    longDescription: 'From the arrival gate to your destination, we offer an airport car service with utmost attention to detail. Your driver will be waiting for you at baggage claim, holding a sign with your name, ready to assist you with your bags. You have only to enter the car and enjoy refreshments in the climate-controlled environment. For departures from Miami Airport (FLL), you need only provide the pick-up location and time; your driver will arrive on time, ready to load up all your baggage. Once at the airport, the driver will also assist with drop-off and directions to the security gate.',
    image: `${CDN}/022515453_prevstill-ff01dc1b.jpeg`,
    gallery: [`${CDN}/LINE+UP+JET.jpg`, `${CDN}/VIP-Travel.png`, `${CDN}/pexels-photo-4914158.jpeg`],
    features: ['Meet & greet at baggage claim', 'Flight tracking', 'All major & private airports', 'MIA, FLL, PBI'],
  },
  {
    id: 'hourly',
    name: 'Hourly as Directed',
    icon: 'Clock',
    description: 'Flexible hourly service — meetings, events, or a carefree evening on the town.',
    longDescription: 'Hiring Miami Limousine Network as an hourly service under your direction allows you to get from place to place with an experienced, courteous driver with insider knowledge of local roads. Hire us as an hourly/as directed service and leave the transportation to us and enjoy a carefree evening on the town. Hourly/as directed car service is the most convenient, reliable, comfortable way to do it. Our elegant fleet of top-of-the-line vehicles is here to make sure you are where you need to be and when you need to be. Our professional staff is available 24/7 to make a reservation for you.',
    image: `${CDN}/4S+.jpg`,
    gallery: [`${CDN}/ESC+IMiami.png`, `${CDN}/FBO-2.jpg`, `${CDN}/pexels-photo-13397275.jpeg`],
    features: ['Flexible scheduling', 'Insider knowledge of local roads', '24/7 reservations', 'Executive, sports & events'],
  },
  {
    id: 'point',
    name: 'Point to Point',
    icon: 'MapPin',
    description: 'Direct private transportation between any two locations in South Florida.',
    longDescription: "Our point to point limo transfers are offered to all clients that are in need of flexible private transportation services. Whether you need to be shuttled from your hotel to a convention, or picked up at the airport after a late arrival time, Miami Limousine Network is on the job – ready to safely, quickly and comfortably get you to any destination. Our professional chauffeurs have an uncanny ability to think quickly on their feet, know the best routes to drive and are very easy to communicate with. Your complete satisfaction is the mission at Miami Limousine Network. Our professional team of licensed and certified chauffeurs are always available – on your time table.",
    image: `${CDN}/iStock-1053484634.jpg`,
    gallery: [`${CDN}/pexels-photo-240524.jpeg`, `${CDN}/pexels-tima-miroshnichenko-5717573.jpg`],
    features: ['Any two locations', 'Best routes & communication', 'Licensed chauffeurs', 'Your time table'],
  },
  {
    id: 'seaport',
    name: 'Seaport Limo Service',
    icon: 'Ship',
    description: 'Port of Miami & Port Everglades. Family reunions, cruises — first class all the way.',
    longDescription: 'We specialize in transportation to and from the Port of Miami. Family Reunions, Honeymoon or Anniversary Cruises, we will get you and your family to and from the ship without a problem. First class all the way.',
    image: `${CDN}/pexels-photo-2678418.jpeg`,
    gallery: [`${CDN}/pexels-photo-813011.jpeg`, `${CDN}/pexels-photo-945177.jpeg`, `${CDN}/miami-d1b1842f.jpg`],
    features: ['Port of Miami & Port Everglades', 'Regent Seven Seas', 'Princess, Norwegian, Holland America', 'Disney, Carnival, Celebrity & more'],
  },
  {
    id: 'attractions',
    name: 'Attractions',
    icon: 'Camera',
    description: 'Everglades airboat tours, alligator tours & more. We pick you up and bring you back.',
    longDescription: 'Florida Airboat Rides and Everglades Alligator Tours. This River of Grass will show you some of the most diverse animal species, from alligators, birds that bravely sit perched on alligators, snakes, fish, as well as the elusive Florida panther. Miami Limousine Network can pick you up at your residence and drop you off at the tour provider of your choice, and then wait for you and get you safely home (or to your hotel) once you finish your air-boat experience. Opt for our hourly or point to point option to fit your schedule.',
    image: `${CDN}/Hardrock-7649fc4c.jpg`,
    gallery: [`${CDN}/everglades-df5062c6.jpg`, `${CDN}/pexels-photo-14146945.jpeg`, `${CDN}/pexels-photo-15643947.jpeg`],
    features: ['Everglades & airboat tours', 'Hotel or residence pickup', 'Hourly or point to point', 'Safe return'],
  },
  {
    id: 'business',
    name: 'Corporate & Business',
    icon: 'Briefcase',
    description: 'Conventions, meetings, VIP — we customize a limo solution that exceeds expectations.',
    longDescription: 'Miami Limousine Network was created to offer our corporate partners a quality-driven solution for all of their private transportation needs. Whether you require individual transportation or you have a large group traveling to a convention, Miami Limousine Network will customize a personal limo solution that exceeds your expectations. We offer corporate customers several private transportation services in the greater Miami area including: Special Occasions (business meetings, dinners, private parties and more), VIP Special Limo Services, Convention Transfers, Hotel Transfers, and Airport & Seaport Transfers.',
    image: `${CDN}/miami-d1b1842f.jpg`,
    gallery: [`${CDN}/pexels-photo-1098745.jpeg`, `${CDN}/pexels-photo-2413838.jpeg`],
    features: ['Convention transfers', 'VIP & special occasions', 'Hotel & airport transfers', 'Custom solutions'],
  },
  {
    id: 'shopping',
    name: 'Miami Shopping Tours',
    icon: 'Route',
    description: 'South Beach shopping, sightseeing & luxury vehicles for any sized party.',
    longDescription: "Miami is one of the most exciting cities in the United States. Whether you are looking to spend an afternoon with friends shopping in South Beach or tour the sights and sounds that make Miami a true destination resort, the professionals at Miami Limousine Network offer a customized package to suit any sightseeing and shopping limousine service. Our fleet is extensive — we have a luxury vehicle for virtually any sized party, taste or situation. We offer Executive SUV, Executive Sedan such as the Cadillac Escalade, Super Stretch limousines, Mercedes Executive Sprinter, stylish vans and mini buses.",
    image: `${CDN}/pexels-photo-298863.jpeg`,
    gallery: [`${CDN}/pexels-photo-318236.jpeg`, `${CDN}/pexels-photo-974911.jpeg`],
    features: ['South Beach & sightseeing', 'Any sized party', 'Executive SUV & Sedan', 'Sprinter & limos'],
  },
  {
    id: 'sports',
    name: 'Miami Sports & Clubs',
    icon: 'PartyPopper',
    description: 'Heat, Dolphins, Marlins, Panthers, UM — we get you to the game in style.',
    longDescription: 'Miami is home to the multiple-time NBA World Champions Miami Heat. If you want to travel to any sporting event in South Florida, the experts and professional chauffeurs at Miami Limousine Network are on standby to set up a package that fits your needs. Our courteous team knows the best places to visit before and after any sporting event. We offer customized sporting event limo services to Miami Heat Games, Miami Dolphins Games, University of Miami Games, Miami Marlins Games, Florida Panthers NHL Hockey Games, Chase Stadium and more.',
    image: `${CDN}/6210ea7972ed05321a3adc6279b6f87c.jpg`,
    gallery: [`${CDN}/LINE+UP.jpg`, `${CDN}/pexels-photo-139762.jpeg`, `${CDN}/pexels-photo-167491.jpeg`],
    features: ['Miami Heat, Dolphins, Marlins', 'Florida Panthers, Chase Stadium', 'University of Miami', 'Pre- & post-game'],
  },
  {
    id: 'concerts',
    name: 'Concert Venues',
    icon: 'PartyPopper',
    description: 'Concert limo package: dinner, venue, nightclubs — we customize your evening.',
    longDescription: 'Miami is a destination for some of the hottest musical acts across the globe. The Miami-Dade County area is also home to some of the best and most luxurious concert venues for classical, jazz, ballet, and all performing arts. Miami Limousine Network will customize a concert limo service package that provides direct transportation to and from the best venues in town. A popular package is an entire evening of professional limo service: enjoyable dinner, head to the concert, then travel to some of the most exclusive night clubs that Miami has to offer.',
    image: `${CDN}/pexels-photo-1105666.jpeg`,
    gallery: [`${CDN}/pexels-photo-1190297.jpeg`, `${CDN}/pexels-photo-167491.jpeg`, `${CDN}/pexels-photo-976866.jpeg`],
    features: ['Classical, jazz, ballet & more', 'Dinner + concert + nightlife', 'Direct to venue', 'Custom packages'],
  },
  {
    id: 'hotels',
    name: 'Hotel Arrivals & Departures',
    icon: 'MapPin',
    description: 'Boutique to opulent resorts — stylish, discreet pickup and drop-off.',
    longDescription: "Miami hotels may come in every size and price point, but they stand on a class all their own. Stylish boutique properties offer seductive details and intimate comfort while meticulously opulent resorts defy and elevate the very concept of luxury. Some hotels are discreetly tucked away in Miami's most intriguing neighborhoods, while other iconic properties are known for legendary amenities. We provide reliable, elegant transportation for hotel arrivals, departures, and night out or dinner reservations.",
    image: `${CDN}/hotel-miami-2.jpg`,
    gallery: [`${CDN}/hotel-miami.jpg`, `${CDN}/pexels-photo-11457818.jpeg`, `${CDN}/pexels-photo-16619346.jpeg`],
    features: ['Boutique to luxury resorts', 'Arrivals & departures', 'Night out & dinner', 'Discreet & on time'],
  },
  {
    id: 'concierge',
    name: 'Concierge & Security',
    icon: 'FileText',
    description: 'Personal assistance, travel, events — and top-notch security when you need it.',
    longDescription: 'Concierge Services: At MLN we provide personal assistance and support. Services can include making restaurant reservations, booking travel arrangements, managing event planning, and organizing personal errands like shopping. Security Services: In an ever-changing world, your peace of mind is priceless. Whether protecting your family, celebrities, or VIPs, we offer personal protection and top-notch security solutions tailored to your needs. Our team of highly trained professionals is equipped with the latest technology and practices to ensure your safety 24/7. Services include personal bodyguards and security officers for an extra layer of protection.',
    image: `${CDN}/Concierge-6c479e11.jpg`,
    gallery: [`${CDN}/BODYG-5b2ed7e9.jpg`, `${CDN}/Bizcard.jpg`, `${CDN}/SEC1-1c8d66b2.jpg`],
    features: ['Restaurant & travel booking', 'Event planning', 'Personal protection & bodyguards', '24/7 security solutions'],
  },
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
  /** Full description for modal (from website fleet pages) */
  longDescription: string;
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
    longDescription: 'The Cadillac Escalade is a full-size luxury SUV with stunning craftsmanship and all the safety features that should be standard. It gives up to 6 passengers and 6 pieces of luggage all the comfort for short or long trips. You will make a statement arriving at your destination in this vehicle.',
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
    longDescription: 'With affordable pricing and a beautiful exterior design, our new model sedans and executive sedans deliver high-end luxury without the high-end price. The Cadillac CT5 or similar is ideal for corporate travel and airport transfers.',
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
    longDescription: 'Our luxury SUV fleet offers full-size comfort with stunning craftsmanship and standard safety features. Spacious and refined for discerning travelers, ideal for executive travel and group rides.',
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
    longDescription: 'The Mercedes-Benz S-Class with Maybach package represents the pinnacle of luxury ground transportation. Executive sedan excellence for the most discerning clients.',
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
    longDescription: 'Mercedes-Benz Sprinter and the Executive Edition conversion vans provide the perfect travel environment for business and private use with an open-concept interior. A perfect vehicle for road shows, sport events, night-out groups, corporate transportation, or family reunions.',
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
    longDescription: 'The Chevrolet Suburban is our standard SUV for comfortable everyday transportation. Spacious and reliable for up to 7 passengers with room for luggage, ideal for family and group travel.',
    features: ['Leather interior', 'Climate control', 'Wi-Fi', 'USB ports'],
    gallery: [
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/suburban4.webp',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/suburban3.webp',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/suburban2.jpg',
      'https://irp.cdn-website.com/0a03089e/dms3rep/multi/suburban1.png',
    ],
  },
];
