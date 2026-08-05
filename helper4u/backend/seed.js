// One-off script to populate the database with sample helpers.
// Run from the backend folder with: npm run seed
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Helper = require('./models/Helper');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/helper4u_db';

// Every sample helper account uses this password, in case you want to log in as one.
const SAMPLE_PASSWORD = 'helper123';

const sampleHelpers = [
  {
    name: 'Sunita Devi', email: 'sunita.devi@sample.com', phone: '9876500001', pincode: '400601',
    category: 'Maid', experienceYears: 5, perMinuteRate: 3, hourlyRate: 180, monthlyRate: 9500,
    shiftType: '8 Hours', skills: ['Deep Cleaning', 'Dusting', 'Laundry'],
    isVerified: true, verificationStatus: 'Approved', rating: 4.8, reviewCount: 34,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Rekha Sharma', email: 'rekha.sharma@sample.com', phone: '9876500002', pincode: '400602',
    category: 'Cook', experienceYears: 8, perMinuteRate: 4, hourlyRate: 220, monthlyRate: 12000,
    shiftType: '4 Hours', skills: ['North Indian Cuisine', 'South Indian Cuisine', 'Baking'],
    isVerified: true, verificationStatus: 'Approved', rating: 4.9, reviewCount: 58,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Priya Nair', email: 'priya.nair@sample.com', phone: '9876500003', pincode: '400601',
    category: 'Babysitter', experienceYears: 3, perMinuteRate: 3.5, hourlyRate: 200, monthlyRate: 10500,
    shiftType: 'Express (Per Minute)', skills: ['Infant Care', 'First Aid Certified', 'Child Safety'],
    isVerified: true, verificationStatus: 'Approved', rating: 4.7, reviewCount: 21,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Kavita Joshi', email: 'kavita.joshi@sample.com', phone: '9876500004', pincode: '400603',
    category: 'Nanny', experienceYears: 6, perMinuteRate: 3.2, hourlyRate: 190, monthlyRate: 11000,
    shiftType: '24 Hours Live-In', skills: ['Newborn Care', 'Toddler Care', 'Meal Prep'],
    isVerified: false, verificationStatus: 'Pending', rating: 4.6, reviewCount: 15,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Meena Patil', email: 'meena.patil@sample.com', phone: '9876500005', pincode: '400602',
    category: 'Caregiver', experienceYears: 10, perMinuteRate: 4.5, hourlyRate: 250, monthlyRate: 14000,
    shiftType: '10 Hours', skills: ['Elderly Care', 'Physiotherapy Support', 'Medication Management'],
    isVerified: true, verificationStatus: 'Approved', rating: 5.0, reviewCount: 47,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Rajesh Kumar', email: 'rajesh.kumar@sample.com', phone: '9876500006', pincode: '400604',
    category: 'Driver', experienceYears: 7, perMinuteRate: 2.8, hourlyRate: 160, monthlyRate: 13000,
    shiftType: '8 Hours', skills: ['City Driving', 'Highway Driving', 'Basic Vehicle Maintenance'],
    isVerified: true, verificationStatus: 'Approved', rating: 4.5, reviewCount: 29,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Anjali Verma', email: 'anjali.verma@sample.com', phone: '9876500007', pincode: '400601',
    category: 'Maid', experienceYears: 2, perMinuteRate: 2.5, hourlyRate: 150, monthlyRate: 8000,
    shiftType: '4 Hours', skills: ['Sweeping', 'Mopping', 'Utensil Cleaning'],
    isVerified: false, verificationStatus: 'Pending', rating: 4.3, reviewCount: 8,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Suresh Yadav', email: 'suresh.yadav@sample.com', phone: '9876500008', pincode: '400603',
    category: 'Cook', experienceYears: 4, perMinuteRate: 3.5, hourlyRate: 190, monthlyRate: 10000,
    shiftType: '8 Hours', skills: ['Continental Cuisine', 'Tiffin Service'],
    isVerified: true, verificationStatus: 'Approved', rating: 4.6, reviewCount: 19,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400'
  }
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB at', MONGO_URI);

  const hashedPassword = await bcrypt.hash(SAMPLE_PASSWORD, 10);
  let created = 0;
  let skipped = 0;

  for (const h of sampleHelpers) {
    const existingUser = await User.findOne({ email: h.email });
    if (existingUser) {
      console.log(`Skipping ${h.name} — a user with ${h.email} already exists.`);
      skipped++;
      continue;
    }

    const user = await User.create({
      name: h.name,
      email: h.email,
      password: hashedPassword,
      phone: h.phone,
      role: 'helper',
      pincode: h.pincode,
      address: 'Sample address, generated by seed script'
    });

    await Helper.create({
      userId: user._id,
      category: h.category,
      avatar: h.avatar,
      experienceYears: h.experienceYears,
      skills: h.skills,
      perMinuteRate: h.perMinuteRate,
      hourlyRate: h.hourlyRate,
      monthlyRate: h.monthlyRate,
      shiftType: h.shiftType,
      isVerified: h.isVerified,
      verificationStatus: h.verificationStatus,
      availability: 'Available',
      rating: h.rating,
      reviewCount: h.reviewCount
    });

    console.log(`Created helper: ${h.name} (${h.category})`);
    created++;
  }

  console.log(`\nDone. Created ${created}, skipped ${skipped} (already existed).`);
  console.log(`All sample helper accounts use the password: ${SAMPLE_PASSWORD}`);
  await mongoose.disconnect();
}

seed().catch(err => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
