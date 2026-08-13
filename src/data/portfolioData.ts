import { ServiceItem, FlyerCategory, ReasonItem, SkillItem, ProjectItem, TestimonialItem } from '../types';

import heroImg from '../assets/images/hero_illustration_1786619093096.jpg';
import flyerShowcaseImg from '../assets/images/flyer_showcase_1786619106630.jpg';
import aiImageEditImg from '../assets/images/ai_image_edit_1786619120024.jpg';
import profileLogoImg from '../assets/images/profile_logo_1786620404786.jpg';

export const PERSONAL_INFO = {
  fullName: 'Abdul-Rauf Zayd Wuni-nmi',
  brandName: 'Abdul-Rauf Zayd Wuni-nmi',
  businessName: 'Abdul-Rauf Tech Hub',
  title: 'Digital Skills Freelancer',
  tagline: 'Helping Local Businesses Grow with Fast, Affordable Digital Services.',
  email: 'wuninmizayd@gmail.com',
  phone: '0558242333',
  whatsappNumber: '233558242333',
  location: 'Ghana',
  heroHeadline: 'Helping Local Businesses Grow with Digital Solutions',
  heroSubtext: 'I create professional business flyers, edit photos, and use modern digital tools to help businesses promote their products and services faster.',
  aboutIntroduction: "Hi, I'm Abdul-Rauf Zayd Wuni-nmi, founder of Abdul-Rauf Tech Hub. I help small businesses create eye-catching marketing materials and use modern digital tools to improve their online presence. My goal is to deliver high-quality work quickly and affordably.",
  profilePic: profileLogoImg,
  heroImage: heroImg,
  flyerShowcaseImage: flyerShowcaseImg,
  aiImageEditImage: aiImageEditImg,
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'flyer-design',
    number: '01',
    title: 'Professional Flyer Design',
    badge: 'High Impact Graphics',
    shortDesc: 'Eye-catching custom business flyers tailored for local businesses to boost sales and attract new customers.',
    fullDesc: 'Stand out from competitors with custom-crafted promotional flyers designed specifically for your target audience. Whether opening a new location, launching a sale, or hosting an event, I deliver high-resolution printable and social-media ready flyer designs.',
    icon: 'Palette',
    features: [
      'Print-ready high-resolution files (300 DPI PDF/PNG)',
      'Optimized versions for WhatsApp Status, Instagram & Facebook',
      'Modern typography & custom business color themes',
      '24-48 Hour fast delivery with revisions included',
    ]
  },
  {
    id: 'ai-image-editing',
    number: '02',
    title: 'Photo Editing & Enhancement',
    badge: 'High Quality Retouching',
    shortDesc: 'Transform average photos into high-converting studio-quality visual assets using advanced photo enhancement tools.',
    fullDesc: 'Supercharge your product photos, social media images, and promotional posters. From flawless background removal and lighting correction to photo restoration and image upscaling, get studio-level image quality without expensive photo shoots.',
    icon: 'Wand2',
    features: [
      'Instant precise background removal & replacement',
      'Portrait retouching & lighting correction',
      'HD photo restoration for old or low-resolution images',
      'Product image enhancement for e-commerce & ads',
    ]
  },
  {
    id: 'ai-content-marketing',
    number: '03',
    title: 'Content & Business Marketing',
    badge: 'Business Growth',
    shortDesc: 'Persuasive sales copy, social media captions, graphics, and promotional ideas that get your business noticed.',
    fullDesc: 'Leverage modern digital tools to generate engaging business profiles, irresistible social media ads, search-optimized product descriptions, and promotional marketing strategies that convert viewers into loyal paying customers.',
    icon: 'Sparkles',
    features: [
      'High-converting social media captions & sales copy',
      'Professional business profiles & brand taglines',
      'Product descriptions tailored for maximum conversions',
      'Graphic concepts & simple promotional video concepts',
    ]
  }
];

export const FLYER_CATEGORIES: FlyerCategory[] = [
  {
    id: 'restaurants',
    name: 'Restaurants & Cafes',
    iconName: 'Utensils',
    description: 'Mouth-watering food menus, grand opening banners, special weekend combo discounts, and delivery promo flyers.',
    sampleImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    tags: ['Food Menu', 'Grand Opening', 'Delivery Promo']
  },
  {
    id: 'schools',
    name: 'Schools & Academies',
    iconName: 'GraduationCap',
    description: 'Admission announcement flyers, graduation ceremonies, holiday camps, and educational workshop posters.',
    sampleImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    tags: ['Admissions Open', 'Graduation', 'School Events']
  },
  {
    id: 'churches',
    name: 'Churches & Religious Groups',
    iconName: 'Building2',
    description: 'Sunday service posters, conference banners, gospel crusades, prayer retreats, and special worship night flyers.',
    sampleImage: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=800&q=80',
    tags: ['Worship Night', 'Conferences', 'Crusades']
  },
  {
    id: 'mosques',
    name: 'Mosques & Islamic Events',
    iconName: 'Moon',
    description: 'Ramadan Mubarak announcements, Eid celebration posters, Islamic lectures, and community charity event flyers.',
    sampleImage: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=800&q=80',
    tags: ['Eid Mubarak', 'Ramadan Kareem', 'Community Lectures']
  },
  {
    id: 'pharmacies',
    name: 'Pharmacies & Health Clinics',
    iconName: 'HeartPulse',
    description: 'Health screening alerts, medicine discount promos, wellness packages, and local pharmacy announcements.',
    sampleImage: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80',
    tags: ['Health Check', 'Medicine Sale', 'Wellness Days']
  },
  {
    id: 'salons',
    name: 'Salons & Barber Shops',
    iconName: 'Scissors',
    description: 'Hair styling price charts, special beauty package deals, seasonal discounts, and social media promo cards.',
    sampleImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
    tags: ['Hair Styling', 'Beauty Deals', 'Price List']
  },
  {
    id: 'fashion',
    name: 'Fashion Shops & Boutiques',
    iconName: 'ShoppingBag',
    description: 'New arrivals lookbooks, clearance sales, boutique launches, custom tailor promos, and trend showcases.',
    sampleImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    tags: ['New Arrivals', 'Boutique Sale', 'Trendy Looks']
  },
  {
    id: 'supermarkets',
    name: 'Supermarkets & Marts',
    iconName: 'Store',
    description: 'Weekly grocery discount flyers, holiday sale catalogues, price drop posters, and shop anniversary banners.',
    sampleImage: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=800&q=80',
    tags: ['Weekly Discounts', 'Grocery Deals', 'Mega Sale']
  },
  {
    id: 'real-estate',
    name: 'Real Estate Companies',
    iconName: 'Home',
    description: 'Property for sale showcases, apartment rental listings, land sale banners, and open house invitation flyers.',
    sampleImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    tags: ['Property Sale', 'Rentals Available', 'Land Promo']
  },
  {
    id: 'events',
    name: 'Events & Concerts',
    iconName: 'Calendar',
    description: 'Music concert posters, wedding invitations, birthday party flyers, business summits, and sports tournament banners.',
    sampleImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
    tags: ['Live Concert', 'Business Summit', 'Special Party']
  }
];

export const REASONS: ReasonItem[] = [
  {
    id: 'affordable',
    title: 'Affordable Pricing',
    description: 'Top-tier digital designs and marketing content crafted to fit local business budgets without compromising on quality.',
    icon: 'DollarSign'
  },
  {
    id: 'fast-delivery',
    title: 'Fast Delivery',
    description: 'Quick turnaround time. Get your completed flyer designs or edited images in as little as 24 hours.',
    icon: 'Zap'
  },
  {
    id: 'high-quality',
    title: 'High Quality Designs',
    description: 'Modern, crisp, high-resolution visuals that immediately grab attention and elevate your brand image.',
    icon: 'Award'
  },
  {
    id: 'customer-service',
    title: 'Friendly Customer Service',
    description: 'Direct, clear, and prompt communication via WhatsApp, phone, or email to bring your exact vision to life.',
    icon: 'Smile'
  },
  {
    id: 'digital-solutions',
    title: 'Modern Digital Solutions',
    description: 'Leveraging smart digital software to edit photos faster and craft compelling sales content.',
    icon: 'Cpu'
  },
  {
    id: 'mobile-friendly',
    title: 'Mobile Friendly Designs',
    description: 'Optimized dimensions and high readability for WhatsApp Status, Facebook, Instagram, and phone screens.',
    icon: 'Smartphone'
  }
];

export const SKILLS: SkillItem[] = [
  {
    id: 'flyer-design-skill',
    name: 'Flyer Design',
    level: 95,
    category: 'Design & Graphics',
    icon: 'Layout',
    experience: 'Expert typography, color harmony & brand layout'
  },
  {
    id: 'content-creation',
    name: 'Copywriting & Content',
    level: 92,
    category: 'Design & Graphics',
    icon: 'Bot',
    experience: 'Precision sales messaging for promo ads & copywriting'
  },
  {
    id: 'photo-editing-skill',
    name: 'Photo Editing & Retouching',
    level: 90,
    category: 'Design & Graphics',
    icon: 'Sparkles',
    experience: 'Background removal, upscaling, restoration & lighting'
  },
  {
    id: 'video-creation',
    name: 'Video Creation',
    level: 85,
    category: 'Design & Graphics',
    icon: 'Video',
    experience: 'Short promotional clips for social media ads'
  },
  {
    id: 'internet-research',
    name: 'Internet Research',
    level: 95,
    category: 'Tech & Communication',
    icon: 'Search',
    experience: 'Market trend analysis, competitor research & insights'
  },
  {
    id: 'google-workspace',
    name: 'Google Workspace',
    level: 92,
    category: 'Productivity & Workspace',
    icon: 'FolderKanban',
    experience: 'Docs, Sheets, Slides, Drive & Forms setup'
  },
  {
    id: 'email-setup',
    name: 'Email Setup',
    level: 88,
    category: 'Tech & Communication',
    icon: 'Mail',
    experience: 'Professional domain email & EmailJS setup'
  },
  {
    id: 'file-management',
    name: 'File Management',
    level: 94,
    category: 'Productivity & Workspace',
    icon: 'HardDrive',
    experience: 'Organized cloud storage & asset archiving'
  },
  {
    id: 'microsoft-word',
    name: 'Microsoft Word',
    level: 90,
    category: 'Productivity & Workspace',
    icon: 'FileText',
    experience: 'Document formatting, business proposals & reports'
  },
  {
    id: 'digital-collaboration',
    name: 'Digital Collaboration',
    level: 92,
    category: 'Tech & Communication',
    icon: 'Users',
    experience: 'Smooth communication & file sharing with clients'
  }
];

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-restaurant-flyer',
    title: 'Restaurant Grand Opening Flyer',
    category: 'Flyer Design',
    clientType: 'Food & Dining',
    description: 'Vibrant promotional flyer for a local eatery featuring combo deals, WhatsApp ordering info, and appetizing food visuals.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    tags: ['Restaurant', 'Promo Flyer', 'WhatsApp Ready'],
    features: ['WhatsApp Status aspect ratio', 'Custom discount badge', 'High-res printable version']
  },
  {
    id: 'proj-school-flyer',
    title: 'Academy Admission Open Flyer',
    category: 'Flyer Design',
    clientType: 'Education',
    description: 'Professional educational flyer highlighting school facilities, academic excellence, and registration contact details.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
    tags: ['Education', 'Admissions', 'Trust Building'],
    features: ['Clean institutional color palette', 'Clear bullet points', 'Phone & address highlighted']
  },
  {
    id: 'proj-church-poster',
    title: 'Gospel Conference Worship Poster',
    category: 'Poster Design',
    clientType: 'Church & Religious',
    description: 'Inspiring graphic poster for a weekend worship conference featuring guest ministers, venue details, and thematic typography.',
    image: 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=800&q=80',
    tags: ['Church Poster', 'Worship Event', 'Gold Accents'],
    features: ['Royal Gold design theme', 'Speaker portrait frames', 'Social media banner set']
  },
  {
    id: 'proj-business-flyer',
    title: 'Tech Hub Corporate Business Flyer',
    category: 'Flyer Design',
    clientType: 'Corporate & Tech',
    description: 'Sleek glassmorphism style corporate flyer detailing IT support, email setup, and digital services offered.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    tags: ['Business', 'Tech Services', 'Modern Glass'],
    features: ['Icon list of services', 'QR code inclusion', 'A4 & Social media sizes']
  },
  {
    id: 'proj-product-advertisement',
    title: 'Product Image & Ad Campaign',
    category: 'Photo Editing',
    clientType: 'E-Commerce & Retail',
    description: 'Before & after photo restoration and background enhancement for a local fashion brand product line.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    tags: ['Product Ad', 'Photo Retouch', 'Studio Quality'],
    features: ['Background cleanup', 'Shadow generation', 'Color vibrancy boost']
  },
  {
    id: 'proj-social-media-design',
    title: 'Pharmacy Health Week Social Pack',
    category: 'Digital Marketing',
    clientType: 'Healthcare',
    description: 'Complete promotional graphic pack with engaging health tips and promotional captions for Facebook and Instagram.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    tags: ['Social Media', 'Marketing Captions', 'Health Promo'],
    features: ['6 Instagram post designs', 'Ready-to-use captions', 'Engaging promo copy']
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testi-1',
    name: 'Alhassan Ibrahim',
    role: 'Managing Director',
    businessName: 'Royal Savanna Restaurant',
    quote: 'Professional work delivered on time. The food flyer Abdul-Rauf designed brought in over 40 new customers on our reopening weekend. Highly recommended!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    date: 'August 2026'
  },
  {
    id: 'testi-2',
    name: 'Fatima Abubakar',
    role: 'Founder & Head Stylist',
    businessName: 'Glamour Beauty Salon',
    quote: 'Very creative and affordable! He enhanced our product photos and designed our price list. Our WhatsApp status posts get so many compliments now.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    date: 'July 2026'
  },
  {
    id: 'testi-3',
    name: 'Pastor David Mensah',
    role: 'Lead Pastor',
    businessName: 'Grace & Victory Ministries',
    quote: 'My business and ministry now get more visitors because of the amazing flyer design. Fast response time and polite, professional customer service every time.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    date: 'August 2026'
  }
];

export const AI_MARKETING_PRESETS = [
  {
    id: 'rest-promo',
    businessType: 'Restaurant / Eatery',
    tagline: 'Delicious meals served hot & fresh daily!',
    caption: '🍔 Hungry? Treat yourself to the richest flavors in town! Order our special Lunch Combo today and get free delivery on orders over GHS 50. Call or WhatsApp us now to place your order! 🚀🔥',
    hashtags: '#Foodie #LocalEats #LunchSpecial #TastyMeals'
  },
  {
    id: 'school-promo',
    businessType: 'School / Academy',
    tagline: 'Building tomorrow leaders through quality education.',
    caption: '🎓 Admissions are officially OPEN for the upcoming academic term! Give your child the gift of excellence with modern learning facilities and experienced teachers. Visit us today to register!',
    hashtags: '#QualityEducation #SchoolAdmissions #FutureLeaders'
  },
  {
    id: 'salon-promo',
    businessType: 'Beauty Salon & Barber',
    tagline: 'Look confident, feel magnificent.',
    caption: '✨ Upgrade your look this weekend! Enjoy 20% OFF all hair styling, braids, and grooming packages. Walk-ins and bookings are welcome. Tap the link in bio or WhatsApp us to lock in your spot! 💅💇‍♂️',
    hashtags: '#GlowUp #SalonDeals #HairStyling #FreshFade'
  },
  {
    id: 'fashion-promo',
    businessType: 'Fashion Shop / Boutique',
    tagline: 'Trending styles for every occasion.',
    caption: '🛍️ NEW ARRIVALS ALERT! Step out in style with our latest exclusive fashion collection. High quality fabrics, elegant fits, and unbeatable prices. DM us or visit our store today before stock runs out!',
    hashtags: '#FashionTrends #NewArrivals #StyleInspiration #BoutiqueShopping'
  }
];
