
import { SiteContent, Category } from './types';

export const DEFAULT_CONTENT: SiteContent = {
  metaTitle: "TFA Signs | Custom Signs & Vehicle Wraps Chicago, IL",
  metaDescription: "TFA Signs is Chicago's premier custom sign manufacturer. Specializing in illuminated channel letters, vehicle wraps, and architectural signage for businesses throughout Chicagoland.",
  keywords: "sign company chicago, custom signs chicago, vehicle wraps chicago, illuminated signs, channel letters chicago, storefront signs, business signs chicago, TFA signs, 5500 N Kedzie Ave",
  
  heroTitle: "Elevating Chicago's Brands Through Superior Signage",
  heroSubtitle: "Based in the heart of Chicago, we design, manufacture, and install premium custom signs that make your business a landmark.",
  heroImageUrl: "https://res.cloudinary.com/dgi2ijauh/image/upload/v1767121595/bfjjfvz7htr0nfydi0wi.png",
  
  servicesHeading: "Our Expertise",
  servicesSubheading: "Providing high-impact visual communication solutions for Chicago businesses since 2001.",
  services: [
    { 
      id: 's1', 
      title: "Illuminated Signs", 
      description: "State-of-the-art LED channel letters and lightboxes that ensure your brand is seen 24/7.", 
      icon: "✨",
      images: [
        "https://res.cloudinary.com/dgi2ijauh/image/upload/v1767378207/ffs3y7um9ybqteficcxz.jpg"
      ]
    },
    { 
      id: 's2', 
      title: "Vehicle Wraps", 
      description: "Full and partial vinyl wraps that transform your vehicles into high-performing mobile billboards.", 
      icon: "🚐",
      images: [
        "https://res.cloudinary.com/dgi2ijauh/image/upload/v1767384263/qcomgnhs4ghgzedrvvlx.jpg"
      ]
    },
    { 
      id: 's3', 
      title: "Storefront Graphics", 
      description: "Engaging window vinyl, awnings, and door graphics that drive foot traffic and define your space.", 
      icon: "🏪",
      images: [
        "https://res.cloudinary.com/dgi2ijauh/image/upload/v1767373204/crb8vmybkmyyegclp2cq.png"
      ]
    },
    { 
      id: 's4', 
      title: "Architectural Signs", 
      description: "Dimensional lettering and custom fabrication using premium metals, acrylics, and woods.", 
      icon: "🏢",
      images: [
        "https://res.cloudinary.com/dgi2ijauh/image/upload/v1767806333/33_ufwxii.jpg"
      ]
    },
    { 
      id: 's5', 
      title: "Interior Signage", 
      description: "Wayfinding, lobby signs, and environmental graphics that enhance the customer experience.", 
      icon: "🗿",
      images: [
        "https://res.cloudinary.com/dgi2ijauh/image/upload/v1767378190/gu0x6x90nydogzyflztu.jpg"
      ]
    },
    { 
      id: 's6', 
      title: "Banner & Display", 
      description: "Large format printing and temporary signage for events, construction sites, and promotions.", 
      icon: "🚩",
      images: [
        "https://res.cloudinary.com/dgi2ijauh/image/upload/v1767806338/Boostmobile_Archer_Ave1_jpg6v2.jpg"
      ]
    }
  ],

  portfolioHeading: "Featured Work",
  portfolioSubheading: "Explore our recent installations across the city of Chicago.",

  contactHeading: "Let's Build Your Sign.",
  contactSubheading: "Ready to elevate your business presence? Contact our Chicago workshop for a custom quote and design consultation.",

  aboutText: "TFA Signs is a full-service sign company located in Chicago, Illinois. We handle everything from design and permitting to fabrication and installation.",
  contactEmail: "sales@tfasigns.com",
  contactPhone: "773-267-6007",
  address: "5500 N Kedzie Ave, Chicago, IL 60625",
  logoUrl: "https://res.cloudinary.com/dgi2ijauh/image/upload/v1767108774/ev5d7eiwrb7qa8namgoi.png",
  neighborhoods: [
    "Chicago", "Aurora", "Joliet", "Naperville", "Rockford"
  ],
  
  cloudinaryCloudName: "dgi2ijauh", 
  cloudinaryUploadPreset: "TFA SIgns."
};

export const INITIAL_GALLERY = [
  { id: '1', url: 'https://res.cloudinary.com/dgi2ijauh/image/upload/v1767373204/crb8vmybkmyyegclp2cq.png', title: 'Chicago Storefront Graphics', category: 'Outdoor' },
  { id: '2', url: 'https://res.cloudinary.com/dgi2ijauh/image/upload/v1767378207/ffs3y7um9ybqteficcxz.jpg', title: 'LED Illuminated Channel Letters', category: 'Illuminated' },
  { id: '3', url: 'https://res.cloudinary.com/dgi2ijauh/image/upload/v1767384263/qcomgnhs4ghgzedrvvlx.jpg', title: 'Premium Commercial Van Wrap', category: 'Vehicle Wraps' },
  { id: '4', url: 'https://res.cloudinary.com/dgi2ijauh/image/upload/v1767806333/33_ufwxii.jpg', title: 'Architectural Channel Letters', category: 'Outdoor' },
  { id: '5', url: 'https://res.cloudinary.com/dgi2ijauh/image/upload/v1767378190/gu0x6x90nydogzyflztu.jpg', title: 'Premium Interior Graphics', category: 'Indoor' },
  { id: '6', url: 'https://res.cloudinary.com/dgi2ijauh/image/upload/v1767806338/Boostmobile_Archer_Ave1_jpg6v2.jpg', title: 'Large Format Display', category: 'Outdoor' },
];

export const NEIGHBORHOODS = DEFAULT_CONTENT.neighborhoods;
