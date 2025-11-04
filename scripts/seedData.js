// scripts/seedData.js
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBbg-EOlXOmqZTbi4MwMIrpWOrrXKaSdEU",
  authDomain: "hotel-booking-280d6.firebaseapp.com",
  projectId: "hotel-booking-280d6",
  storageBucket: "hotel-booking-280d6.firebasestorage.app",
  messagingSenderId: "813282521556",
  appId: "1:813282521556:web:85903079fcd3eb1a4ea641",
  measurementId: "G-8Z636ZMLPJ"
};

const app = initializeApp(firebaseConfig);
const firestore = getFirestore(app);

const sampleHotels = [
  {
    name: 'Luxury Resort & Spa',
    location: 'Bali, Indonesia',
    price: 299,
    rating: 4.8,
    description: 'Beautiful beachfront resort with spa and infinity pool',
    amenities: ['Pool', 'Spa', 'Restaurant', 'Beach Access'],
  },
  {
    name: 'City View Hotel',
    location: 'New York, USA',
    price: 189,
    rating: 4.5,
    description: 'Modern hotel in the heart of Manhattan',
    amenities: ['WiFi', 'Gym', 'Restaurant', 'Business Center'],
  },
  {
    name: 'Mountain Retreat',
    location: 'Swiss Alps, Switzerland',
    price: 349,
    rating: 4.9,
    description: 'Cozy retreat with stunning mountain views',
    amenities: ['Fireplace', 'Ski Access', 'Restaurant', 'Spa'],
  },
];

const seedData = async () => {
  try {
    for (const hotel of sampleHotels) {
      await addDoc(collection(firestore, 'hotels'), hotel);
      console.log(`Added hotel: ${hotel.name}`);
    }
    console.log('Sample data seeded successfully!');
  } catch (error) {
    console.error('Error seeding data:', error);
  }
};

seedData();