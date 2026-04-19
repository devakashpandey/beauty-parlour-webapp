import { Service, ServiceCategoryInfo } from "@/types";

export const serviceCategories: ServiceCategoryInfo[] = [
  {
    name: "Hair",
    description: "Transform your look with our expert hair artistry",
    icon: "✦",
    image: "/images/hair.png",
  },
  {
    name: "Skin",
    description: "Reveal your natural radiance with clinical precision",
    icon: "◈",
    image: "/images/skin.png",
  },
  {
    name: "Spa",
    description: "Surrender to serenity with our luxury spa rituals",
    icon: "❖",
    image: "/images/spa.png",
  },
  {
    name: "Bridal",
    description: "Your most beautiful day deserves the finest artistry",
    icon: "♔",
    image: "/images/bridal.png",
  },
  {
    name: "Nails",
    description: "Exquisite nail artistry for the discerning individual",
    icon: "◆",
    image: "/images/nails.png",
  },
  {
    name: "Makeup",
    description: "Flawless finishes crafted by master makeup artists",
    icon: "✧",
    image: "/images/makeup.png",
  },
];

export const services: Service[] = [
  // Hair Services
  {
    id: "h1",
    name: "Signature Blowout",
    category: "Hair",
    description:
      "A luxurious blowout experience with premium products for voluminous, salon-perfect hair.",
    duration: "45 min",
    price: 1500,
    image: "/images/hair.png",
    popular: true,
  },
  {
    id: "h2",
    name: "Balayage & Highlights",
    category: "Hair",
    description:
      "Hand-painted highlights for a sun-kissed, natural dimension that grows out beautifully.",
    duration: "3 hrs",
    price: 8000,
    image: "/images/hair.png",
  },
  {
    id: "h3",
    name: "Keratin Smoothing",
    category: "Hair",
    description:
      "Advanced keratin treatment for silky-smooth, frizz-free hair that lasts up to 6 months.",
    duration: "2.5 hrs",
    price: 6500,
    image: "/images/hair.png",
    popular: true,
  },
  {
    id: "h4",
    name: "Precision Cut & Style",
    category: "Hair",
    description:
      "Expert haircut tailored to your face shape, lifestyle, and personal aesthetic.",
    duration: "1 hr",
    price: 2000,
    image: "/images/hair.png",
  },
  {
    id: "h5",
    name: "Hair Spa & Treatment",
    category: "Hair",
    description:
      "Deep conditioning hair spa with scalp massage and premium repair treatment.",
    duration: "1.5 hrs",
    price: 3000,
    image: "/images/hair.png",
  },

  // Skin Services
  {
    id: "s1",
    name: "Hydra-Glow Facial",
    category: "Skin",
    description:
      "Multi-step hydrating facial combining gentle exfoliation, infusion, and LED therapy.",
    duration: "75 min",
    price: 4500,
    image: "/images/skin.png",
    popular: true,
  },
  {
    id: "s2",
    name: "Anti-Aging Gold Facial",
    category: "Skin",
    description:
      "24K gold-infused facial to reduce fine lines and restore youthful luminosity.",
    duration: "90 min",
    price: 6000,
    image: "/images/skin.png",
  },
  {
    id: "s3",
    name: "Chemical Peel",
    category: "Skin",
    description:
      "Professional-grade peel to resurface skin, diminish pigmentation, and reveal fresh skin.",
    duration: "45 min",
    price: 3500,
    image: "/images/skin.png",
  },
  {
    id: "s4",
    name: "Microdermabrasion",
    category: "Skin",
    description:
      "Advanced exfoliation technique to smooth texture and refine pores for flawless skin.",
    duration: "60 min",
    price: 4000,
    image: "/images/skin.png",
  },

  // Spa Services
  {
    id: "sp1",
    name: "Royal Aromatherapy Massage",
    category: "Spa",
    description:
      "Full-body massage with essential oils tailored to your mood and needs.",
    duration: "90 min",
    price: 5000,
    image: "/images/spa.png",
    popular: true,
  },
  {
    id: "sp2",
    name: "Hot Stone Therapy",
    category: "Spa",
    description:
      "Heated basalt stones placed on key points to melt away tension and stress.",
    duration: "75 min",
    price: 4500,
    image: "/images/spa.png",
  },
  {
    id: "sp3",
    name: "Body Polish & Wrap",
    category: "Spa",
    description:
      "Full-body exfoliation followed by a nourishing wrap for silky-soft skin.",
    duration: "2 hrs",
    price: 5500,
    image: "/images/spa.png",
  },
  {
    id: "sp4",
    name: "Signature Wellness Ritual",
    category: "Spa",
    description:
      "Our ultimate spa experience combining massage, facial, and body treatment.",
    duration: "3 hrs",
    price: 9000,
    image: "/images/spa.png",
    popular: true,
  },

  // Bridal Services
  {
    id: "b1",
    name: "Bridal Luxury Package",
    category: "Bridal",
    description:
      "Complete bridal beauty — makeup, hair, draping, and pre-wedding skincare.",
    duration: "5 hrs",
    price: 25000,
    image: "/images/bridal.png",
    popular: true,
  },
  {
    id: "b2",
    name: "Pre-Wedding Glow Program",
    category: "Bridal",
    description:
      "6-session program including facials, peels, and body treatments for wedding-ready skin.",
    duration: "6 sessions",
    price: 18000,
    image: "/images/bridal.png",
  },
  {
    id: "b3",
    name: "Engagement Makeup",
    category: "Bridal",
    description:
      "Glamorous yet natural makeup for your engagement ceremony with hairstyling.",
    duration: "2.5 hrs",
    price: 8000,
    image: "/images/bridal.png",
  },

  // Nails Services
  {
    id: "n1",
    name: "Luxury Gel Manicure",
    category: "Nails",
    description:
      "Long-lasting gel polish with cuticle care, shaping, and hand massage.",
    duration: "60 min",
    price: 1500,
    image: "/images/nails.png",
    popular: true,
  },
  {
    id: "n2",
    name: "Spa Pedicure",
    category: "Nails",
    description:
      "Relaxing foot soak, exfoliation, massage, and premium polish application.",
    duration: "75 min",
    price: 2000,
    image: "/images/nails.png",
  },
  {
    id: "n3",
    name: "Nail Art & Extensions",
    category: "Nails",
    description:
      "Custom nail art designs with extensions for a statement look.",
    duration: "90 min",
    price: 3000,
    image: "/images/nails.png",
  },

  // Makeup Services
  {
    id: "m1",
    name: "Party Glam Makeup",
    category: "Makeup",
    description:
      "Show-stopping makeup look perfect for parties, events, and special occasions.",
    duration: "1.5 hrs",
    price: 4000,
    image: "/images/makeup.png",
    popular: true,
  },
  {
    id: "m2",
    name: "Editorial Makeup",
    category: "Makeup",
    description:
      "High-fashion, camera-ready makeup for photoshoots and editorial work.",
    duration: "2 hrs",
    price: 6000,
    image: "/images/makeup.png",
  },
  {
    id: "m3",
    name: "Natural Everyday Makeup",
    category: "Makeup",
    description:
      "Soft, enhanced makeup look for a polished everyday appearance with skincare benefits.",
    duration: "45 min",
    price: 2500,
    image: "/images/makeup.png",
  },
];
