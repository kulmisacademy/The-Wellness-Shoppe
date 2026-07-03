export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  benefits: string[];
  price: string;
  image: string;
  flavor?: string;
  size?: string;
}

export const siteConfig = {
  name: "The Wellness Shoppe",
  tagline: "Your Journey to Better Health Starts Here",
  description:
    "Premium supplements, sports nutrition, vitamins, and wellness products designed to help you become stronger, healthier, and more confident.",
  whatsapp: "252614055054",
  phones: ["+252 614-05-50-54", "+252 614-05-50-57"],
  address: "Farah Ugaas Mall, Km4, Mogadishu",
  hours: "Sat – Thu: 9:00 AM – 9:00 PM | Fri: 2:00 PM – 9:00 PM",
  social: {
    whatsapp: "https://wa.me/252614055054",
    instagram: "#",
    facebook: "#",
  },
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Brands", href: "#brands" },
  { label: "Wellness", href: "#wellness" },
  { label: "Contact", href: "#contact" },
];

export const trustIndicators = [
  { value: "5000+", label: "Happy Customers" },
  { value: "100%", label: "Authentic Products" },
  { value: "50+", label: "Premium Brands" },
  { value: "24/7", label: "WhatsApp Support" },
];

export const trustBadges = [
  "Thousands of Happy Customers",
  "Premium Imported Products",
  "Authentic Supplements",
  "Professional Customer Service",
  "Fast Delivery",
];

export const categories = [
  {
    name: "Protein",
    description: "Build lean muscle with premium whey & isolate formulas.",
    icon: "Dumbbell",
    gradient: "from-blue-600 to-sky-400",
  },
  {
    name: "Mass Gainer",
    description: "High-calorie blends for serious size and strength gains.",
    icon: "TrendingUp",
    gradient: "from-emerald-600 to-green-400",
  },
  {
    name: "Creatine",
    description: "Pure creatine monohydrate for power and performance.",
    icon: "Zap",
    gradient: "from-violet-600 to-purple-400",
  },
  {
    name: "Pre Workout",
    description: "Explosive energy and focus for every training session.",
    icon: "Flame",
    gradient: "from-orange-600 to-amber-400",
  },
  {
    name: "Fat Burner",
    description: "Advanced thermogenic formulas for lean physique goals.",
    icon: "Target",
    gradient: "from-rose-600 to-pink-400",
  },
  {
    name: "Vitamins",
    description: "Essential micronutrients for daily health and immunity.",
    icon: "Pill",
    gradient: "from-teal-600 to-cyan-400",
  },
  {
    name: "Accessories",
    description: "Shakers, belts, gloves, and gym essentials.",
    icon: "ShoppingBag",
    gradient: "from-indigo-600 to-blue-400",
  },
  {
    name: "Healthy Snacks",
    description: "Protein bars, nut butters, and clean nutrition snacks.",
    icon: "Apple",
    gradient: "from-lime-600 to-green-400",
  },
];

export const whyChooseUs = [
  {
    title: "100% Authentic Products",
    description: "Every product is sourced directly from trusted international suppliers.",
  },
  {
    title: "Premium International Brands",
    description: "We carry world-renowned names in sports nutrition and wellness.",
  },
  {
    title: "Professional Customer Support",
    description: "Expert guidance to help you choose the right supplements.",
  },
  {
    title: "Affordable Prices",
    description: "Premium quality at competitive prices for every fitness goal.",
  },
  {
    title: "Expert Guidance",
    description: "Personalized recommendations based on your fitness journey.",
  },
  {
    title: "Quality Guaranteed",
    description: "We stand behind every product we sell with full confidence.",
  },
  {
    title: "Fast Response",
    description: "Quick replies on WhatsApp for orders, questions, and advice.",
  },
  {
    title: "Trusted by Customers",
    description: "Somalia's go-to destination for authentic supplements.",
  },
];

export const featuredProducts: Product[] = [
  {
    id: "whey-protein-chocolate",
    name: "Whey Protein Powder",
    brand: "Prime Nutrition",
    category: "Protein",
    description:
      "Premium whey protein at The Wellness Shoppe. Build muscle with 25g protein, 5.5g BCAA, and low fat — available in-store at Farah Ugaas Mall.",
    benefits: ["25g Protein", "5.5g BCAA", "Low Fat"],
    price: "$49.99",
    image: "/products/product-1.jpg",
    flavor: "Chocolate",
    size: "1KG · 33 Servings",
  },
  {
    id: "mass-gainer-3kg",
    name: "Mass Gainer",
    brand: "Prime Nutrition",
    category: "Mass Gainer",
    description:
      "High-calorie mass building formula with 71g protein and 1290 calories per serving for serious gains.",
    benefits: ["71g Protein", "1290 Calories", "13g BCAA"],
    price: "$54.99",
    image: "/products/product-2.jpg",
    flavor: "Chocolate",
    size: "3KG · 14 Servings",
  },
  {
    id: "creatine-monohydrate",
    name: "Creatine Monohydrate",
    brand: "Prime Nutrition",
    category: "Creatine",
    description:
      "Pure micronized creatine monohydrate for strength, power, and muscle performance.",
    benefits: ["5g Per Serving", "60 Servings", "Unflavoured"],
    price: "$29.99",
    image: "/products/product-3.jpg",
    flavor: "Unflavoured",
    size: "300g",
  },
  {
    id: "fat-loss-package",
    name: "Fat Loss Package",
    brand: "Prime Nutrition",
    category: "Bundles",
    description:
      "Complete fat loss stack with whey protein, creatine, fat burner, and pre-workout. Includes free shaker, diet plan, and workout plan.",
    benefits: ["4 Supplements", "Free Shaker", "Diet & Workout Plan"],
    price: "$144.00",
    image: "/products/product-4.jpg",
    size: "Bundle Deal",
  },
  {
    id: "prime-nutrition-official",
    name: "Prime Nutrition Official",
    brand: "Prime Nutrition",
    category: "Brands",
    description:
      "Official Prime Nutrition products available exclusively at The Wellness Shoppe in Mogadishu.",
    benefits: ["100% Authentic", "Official Brand", "Premium Quality"],
    price: "Ask Price",
    image: "/products/product-5.jpg",
    size: "Official Partner",
  },
  {
    id: "whey-protein-recovery",
    name: "Whey Protein Powder",
    brand: "Prime Nutrition",
    category: "Protein",
    description:
      "Essential protein for cell recovery, tissue repair, and faster muscle function after workouts.",
    benefits: ["25g Protein", "Fast Recovery", "Low Sugar"],
    price: "$49.99",
    image: "/products/product-6.jpg",
    flavor: "Chocolate",
    size: "2KG",
  },
  {
    id: "whey-shaker-set",
    name: "Whey Protein + Shaker",
    brand: "Prime Nutrition",
    category: "Protein",
    description:
      "Whey protein powder with a free Prime Nutrition shaker bottle. Perfect for gym and daily use.",
    benefits: ["25g Protein", "Free Shaker", "33 Servings"],
    price: "$52.99",
    image: "/products/product-7.jpg",
    flavor: "Chocolate",
    size: "1KG + Shaker",
  },
  {
    id: "creatine-5g",
    name: "Creatine Monohydrate",
    brand: "Prime Nutrition",
    category: "Creatine",
    description:
      "Pharmaceutical grade creatine with 5g per serving for maximum strength and power output.",
    benefits: ["5g Creatine", "Pure Formula", "60 Servings"],
    price: "$29.99",
    image: "/products/product-8.jpg",
    flavor: "Unflavoured",
    size: "300g",
  },
  {
    id: "mass-gainer-1kg",
    name: "Mass Gainer",
    brand: "Prime Nutrition",
    category: "Mass Gainer",
    description:
      "New arrival mass gainer with 25g protein, zero fat, and chocolate flavor for growth and recovery.",
    benefits: ["25g Protein", "Zero Fat", "33 Servings"],
    price: "$39.99",
    image: "/products/product-9.jpg",
    flavor: "Chocolate",
    size: "1KG",
  },
  {
    id: "whey-clean-strength",
    name: "Whey Protein Powder",
    brand: "Prime Nutrition",
    category: "Protein",
    description:
      "Build clean strength with high protein, low fat whey for growth, endurance, and fast recovery.",
    benefits: ["25g Protein", "Low Fat", "Fast Recovery"],
    price: "$49.99",
    image: "/products/product-10.jpg",
    flavor: "Chocolate",
    size: "1KG · 33 Servings",
  },
  {
    id: "mass-gainer-5kg",
    name: "Mass Gainer",
    brand: "Prime Nutrition",
    category: "Mass Gainer",
    description:
      "Large 5KG mass gainer with 71g protein and 1290 calories for muscle building and weight gain.",
    benefits: ["71g Protein", "1290 Calories", "Muscle Building"],
    price: "$64.99",
    image: "/products/product-11.jpg",
    flavor: "Chocolate",
    size: "5KG · 14 Servings",
  },
  {
    id: "whey-daily",
    name: "Whey Protein Powder",
    brand: "Prime Nutrition",
    category: "Protein",
    description:
      "Fill your daily protein needs with premium quality whey. High protein, low fat, fast recovery.",
    benefits: ["25g Protein", "5.5g BCAA", "Low Fat"],
    price: "$49.99",
    image: "/products/product-12.jpg",
    flavor: "Chocolate",
    size: "1KG · 33 Servings",
  },
  {
    id: "creatine-new-arrival",
    name: "Creatine Monohydrate",
    brand: "Prime Nutrition",
    category: "Creatine",
    description:
      "New arrival pure creatine monohydrate. 5g per serving, 60 servings, unflavoured for easy mixing.",
    benefits: ["5g Per Serving", "Unflavoured", "60 Servings"],
    price: "$29.99",
    image: "/products/product-13.jpg",
    flavor: "Unflavoured",
    size: "300g",
  },
];

export const testimonials = [
  {
    name: "Ahmed Hassan",
    role: "Fitness Enthusiast",
    quote:
      "The Wellness Shoppe changed my fitness journey. Authentic products, great prices, and amazing support on WhatsApp!",
    rating: 5,
  },
  {
    name: "Fatima Ali",
    role: "Health Coach",
    quote:
      "I recommend The Wellness Shoppe to all my clients. Premium brands, genuine products, and professional service every time.",
    rating: 5,
  },
  {
    name: "Omar Ibrahim",
    role: "Bodybuilder",
    quote:
      "Finally a trusted supplement store in Mogadishu. Prime Nutrition products are the real deal. Highly recommended!",
    rating: 5,
  },
  {
    name: "Amina Mohamed",
    role: "Wellness Advocate",
    quote:
      "From vitamins to protein, everything I need in one place. Fast delivery and always helpful advice from the team.",
    rating: 5,
  },
];

export const brands = [
  "Prime Nutrition",
  "Optimum Nutrition",
  "Applied Nutrition",
  "Kevin Levrone",
  "BioTech USA",
  "Dymatize",
  "More Coming Soon",
];

export const lifestylePillars = [
  {
    title: "Workout",
    description: "Fuel your training with the right pre-workout and recovery stack.",
    icon: "Dumbbell",
  },
  {
    title: "Nutrition",
    description: "Protein, vitamins, and supplements for a balanced daily diet.",
    icon: "Salad",
  },
  {
    title: "Health",
    description: "Support immunity, energy, and overall wellness every day.",
    icon: "Heart",
  },
  {
    title: "Recovery",
    description: "Rest, repair, and rebuild with premium recovery supplements.",
    icon: "Moon",
  },
];

export const aboutContent = {
  mission:
    "To empower every Somali to achieve their health and fitness goals with authentic, premium supplements and expert guidance.",
  vision:
    "To become East Africa's most trusted destination for sports nutrition, wellness products, and healthy living.",
  values: [
    "Authenticity",
    "Quality",
    "Trust",
    "Innovation",
    "Customer First",
    "Healthy Living",
  ],
};
