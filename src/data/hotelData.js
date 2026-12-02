import airoLogoImg from '../assets/images/LOGO.svg';
import mainLandingImg from '../assets/images/main-landing.jpg';
import landingSubPic1 from '../assets/images/landing-sub-pic-1.jpg';
import landingSubPic2 from '../assets/images/landing-sub-pic-2.jpg';
import landingSubPic3 from '../assets/images/landing-sub-pic-3.jpg';
import landingSubPic4 from '../assets/images/landing-sub-pic-4.jpg';

import standardSingleImg from '../assets/images/standard-single.png';
import standardDoubleImg from '../assets/images/standard-double.jpg';
import deluxDoubleImg from '../assets/images/delux-double.jpg';
import deluxTwinImg from '../assets/images/delux-twin.jpg';
import economyBundleImg from '../assets/images/economy-bundle.jpg';

import estoriaImg1 from '../assets/images/estoria-1.jpg';
import estoriaImg2 from '../assets/images/estoria-2.jpg';

import galImg1 from '../assets/images/gal-1.jpg';
import galImg2 from '../assets/images/gal-2.jpg';
import galImg3 from '../assets/images/gal-3.jpg';
import galImg4 from '../assets/images/gal-4.jpg';
import galImg5 from '../assets/images/gal-5.jpg';
import galImg6 from '../assets/images/gal-6.jpg';
import galImg7 from '../assets/images/gal-7.jpg';
import galImg8 from '../assets/images/gal-8.jpg';
import galImg9 from '../assets/images/gal-9.jpg';

import usEmbassyImg from '../assets/images/us-embassy.jpg';
import manilaBayImg from '../assets/images/manila-bay.jpg';
import rizalParkImg from '../assets/images/rizal-park.png';
import robinsonsImg from '../assets/images/robinsons.jpg';
import manilaMedImg from '../assets/images/manilamed.jpg';
import maritimeCompaniesImg from '../assets/images/maritime-companies.jpg';

export const hotelBrandAssets = {
  logoSrc: airoLogoImg,
  mainLandingSrc: mainLandingImg,
  landingSubHighlights: [
    {
      highlightId: 'sub-lobby',
      title: '24/7 Front Desk & Reception',
      caption: 'Warm, attentive check-in experience at Airo Hotel Manila.',
      imageSrc: landingSubPic1
    },
    {
      highlightId: 'sub-elevator',
      title: 'Modern Elevator Access',
      caption: 'Clean, well-lit hallways and convenient floor access.',
      imageSrc: landingSubPic2
    },
    {
      highlightId: 'sub-neighborhood',
      title: 'Prime Ermita & Malate Location',
      caption: 'Walking distance to Roxas Blvd, US Embassy, and Robinsons Manila.',
      imageSrc: landingSubPic3
    },
    {
      highlightId: 'sub-dining',
      title: 'Pinoy Breakfast by Estoria',
      caption: 'Authentic Filipino breakfast favorites served at sister property Estoria Manila.',
      imageSrc: landingSubPic4
    }
  ]
};

export const hotelInfo = {
  hotelName: 'Airo Hotel Manila',
  tagline: 'Boutique Hotel Strategically Located in the Heart of Manila',
  aboutParagraph:
    'Airo Hotel Manila is a boutique hotel strategically located in the heart of Manila. It is walking distance to US Embassy (Roxas Blvd), Dolomite Beach, and a hotel near Rizal Park Luneta and Intramuros, Manila—the historical capital of Philippines. Airo Hotel Manila boasts well-appointed air-conditioned rooms and clean bathrooms. Airo Hotel Manila also offers Pinoy Breakfast by Estoria Restaurant and Events Place (Estoria Manila), located in Anex Hotel, a brother hotel of Airo.',
  locationHighlights:
    'Airo Hotel Manila is also near different premium hospitals in Manila—Philippine General Hospital (PGH), Manila Doctors (MaDocs), and Manila Medical Center (ManilaMed). Just a walking distance from Robinsons Manila and near the busy streets of Mabini (Malate) and Roxas Boulevard. Airo Hotel is also a go-to-hotel of different maritime companies located in Ermita and Malate, Manila.',
  promoDeal: {
    title: '2-for-1 Promo & 50% Off',
    promoCode: 'ILOVEAIRO',
    description: 'Use promocode "ILOVEAIRO" when booking your stay at Airo Hotel Manila.'
  },
  diningPartner: {
    title: 'Pinoy Breakfast by Estoria Restaurant and Events Place',
    venueName: 'Estoria Manila (Located in Anex Hotel — Brother Hotel of Airo)',
    summary:
      'Enjoy hearty Filipino breakfast bowls, plated classics, and private event dining prepared fresh at our brother hotel, Estoria Manila.',
    featuredImages: [estoriaImg1, estoriaImg2, galImg5]
  },
  contactDetails: {
    address: '427 Antonio Flores corner L. Guerrero St, Ermita, Manila (near US Embassy)',
    email: 'reservations@airohotelmanila.com',
    phone: '+63 (02) 8521-4890',
    checkInTime: '2:00 PM',
    checkOutTime: '12:00 PM'
  }
};

export const accommodationRooms = [
  {
    roomId: 'standard-single',
    roomTitle: 'Standard Single',
    bedType: '1 Single Bed',
    maxOccupancy: 1,
    ratePerNightPhp: 1850,
    isFeatured: true,
    description:
      'Well-appointed air-conditioned single room with warm wood headboard paneling, clean private bathroom, and fresh linens—ideal for solo travelers and maritime crew.',
    amenities: ['Air Conditioning', 'Clean Private Bathroom', 'Free Wi-Fi', 'Flat-Screen TV', 'Fresh Towels & Toiletries'],
    imageSrc: standardSingleImg
  },
  {
    roomId: 'standard-double',
    roomTitle: 'Standard Double',
    bedType: '1 Double Bed',
    maxOccupancy: 2,
    ratePerNightPhp: 2200,
    isFeatured: true,
    description:
      'Comfortable air-conditioned double room featuring natural window lighting, bedside tables, and a spotless private bathroom.',
    amenities: ['Air Conditioning', 'Clean Private Bathroom', 'Free Wi-Fi', 'Bedside Nightstands', 'Flat-Screen TV'],
    imageSrc: standardDoubleImg
  },
  {
    roomId: 'deluxe-double',
    roomTitle: 'Deluxe Double',
    bedType: '1 Queen / Double Bed',
    maxOccupancy: 2,
    ratePerNightPhp: 2650,
    isFeatured: true,
    description:
      'Spacious boutique double room with dedicated work desk and chair, recessed ceiling lighting, and modern en-suite bathroom.',
    amenities: ['Air Conditioning', 'Work Desk & Chair', 'Clean Private Bathroom', 'Free High-Speed Wi-Fi', 'Electric Kettle'],
    imageSrc: deluxDoubleImg
  },
  {
    roomId: 'deluxe-twin',
    roomTitle: 'Deluxe Twin',
    bedType: '2 Single Beds',
    maxOccupancy: 2,
    ratePerNightPhp: 2750,
    isFeatured: true,
    description:
      'Bright corner-window twin room equipped with two single beds, full-length desk console, and air conditioning for corporate or seafarer stays.',
    amenities: ['Air Conditioning', '2 Single Beds', 'Full Desk Console', 'Clean Private Bathroom', 'Free High-Speed Wi-Fi'],
    imageSrc: deluxTwinImg
  },
  {
    roomId: 'economy-double',
    roomTitle: 'Economy Double',
    bedType: '1 Double Bed',
    maxOccupancy: 2,
    ratePerNightPhp: 1950,
    isFeatured: false,
    description:
      'Practical, budget-friendly air-conditioned double room offering essential comfort and clean bathroom facilities steps from Roxas Blvd and Robinsons Manila.',
    amenities: ['Split-Type Air Conditioning', 'Clean Private Bathroom', 'Open Wardrobe Rack', 'Free Wi-Fi'],
    imageSrc: economyBundleImg
  }
];

export const galleryPhotos = [
  { photoId: 'gal-1', title: 'Boutique Guest Room Interior', category: 'Rooms', imageSrc: galImg1 },
  { photoId: 'gal-2', title: 'Twin Room Layout & Comfort', category: 'Rooms', imageSrc: galImg2 },
  { photoId: 'gal-3', title: 'Airo Hotel Manila Street Facade', category: 'Exterior', imageSrc: galImg3 },
  { photoId: 'gal-4', title: 'Elevator & Hallway Access', category: 'Facilities', imageSrc: galImg4 },
  { photoId: 'gal-5', title: 'Pinoy Breakfast Bowl — Estoria Manila', category: 'Dining', imageSrc: galImg5 },
  { photoId: 'gal-6', title: 'Airo Hotel Manila Front Architecture', category: 'Exterior', imageSrc: galImg6 },
  { photoId: 'gal-7', title: 'Air-Conditioned Twin Suite', category: 'Rooms', imageSrc: galImg7 },
  { photoId: 'gal-8', title: 'Bright City-View Window Room', category: 'Rooms', imageSrc: galImg8 },
  { photoId: 'gal-9', title: 'Clean & Cozy Double Bed Setup', category: 'Rooms', imageSrc: galImg9 }
];

export const nearbyLandmarks = [
  {
    landmarkId: 'us-embassy',
    name: 'U.S. Embassy (Roxas Blvd)',
    category: 'Embassy',
    proximity: 'Walking Distance',
    imageSrc: usEmbassyImg
  },
  {
    landmarkId: 'dolomite-beach',
    name: 'Manila Bay Dolomite Beach',
    category: 'Leisure',
    proximity: 'Walking Distance',
    imageSrc: manilaBayImg
  },
  {
    landmarkId: 'rizal-park-intramuros',
    name: 'Rizal Park (Luneta) & Intramuros',
    category: 'Historical Capital',
    proximity: 'Minutes Away',
    imageSrc: rizalParkImg
  },
  {
    landmarkId: 'robinsons-manila',
    name: 'Robinsons Place Manila',
    category: 'Shopping & Dining',
    proximity: 'Walking Distance',
    imageSrc: robinsonsImg
  },
  {
    landmarkId: 'manila-hospitals',
    name: 'PGH, Manila Doctors (MaDocs) & ManilaMed',
    category: 'Hospitals',
    proximity: 'Nearby',
    imageSrc: manilaMedImg
  },
  {
    landmarkId: 'maritime-hub',
    name: 'Ermita & Malate Maritime Companies',
    category: 'Corporate / Maritime',
    proximity: 'Walking Distance',
    imageSrc: maritimeCompaniesImg
  }
];

export const hotelTeam = [
  {
    staffId: 'staff-01',
    fullName: 'Maria Teresa Santos',
    positionTitle: 'Hotel Operations Manager',
    summary: 'Leads daily hospitality operations and corporate maritime group bookings in Ermita and Malate.'
  },
  {
    staffId: 'staff-02',
    fullName: 'John Paul Reyes',
    positionTitle: 'Front Desk & Reservations Supervisor',
    summary: 'Ensures smooth 24/7 check-ins, room readiness, and promo code redemptions.'
  },
  {
    staffId: 'staff-03',
    fullName: 'Chef Elena Cruz',
    positionTitle: 'Head Chef — Estoria Manila',
    summary: 'Prepares authentic Pinoy Breakfast meals at Anex Hotel for Airo Hotel Manila guests.'
  }
];

