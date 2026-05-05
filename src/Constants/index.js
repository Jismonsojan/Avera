import hero from "../assets/hero-Inner-screen.png";                             
import amplifyInsights from "../assets/icon-1.svg";              
import EarthIcon from "../assets/Earth-icon.svg";
import languageBarrier from "../assets/icon-3.svg";
import visualGrowth from "../assets/icon-4.svg";  

import hills from "../assets/Sandy-hills.jpg";

import companyLogo_1 from "../assets/Logo-icon-1.png";
import companyLogo_2 from "../assets/Logo-icon-2.png";
import companyLogo_3 from "../assets/Logo-icon-3.png";
import companyLogo_4 from "../assets/Logo-icon-4.png";
import companyLogo_5 from "../assets/Logo-icon-5.png";
import companyLogo_6 from "../assets/Logo-icon-6.png";

import tableCheck from "../assets/Check-icon.svg";
import tableClose from "../assets/table-close.svg";

export const LINKS = [
  {
    name: "Benefits",
    link: "#benefits",
  },
  {
    name: "Specifications",
    link: "#specifications",
  },
  {
    name: "How To",
    link: "#how-to",
  },
  {
    name: "Contact Us",
    link: "#contact",
  },
];

export const HERO_CONTENT = {
  title: "Browse everything.",
  subtitle: "Area provides real insights, without the data overload.",
  image: hero,
};

export const COMPANY_LOGOS = {
  subHead: "Trusted By:",
  images: [
    companyLogo_1,
    companyLogo_2,
    companyLogo_3,
    companyLogo_4,
    companyLogo_5,
    companyLogo_6,
  ],
};

export const BENEFITS_CONTENT = {
  subHead: "Benefits",
  title: "We’ve cracked the code.",
  subtitle: "Area provides real insights, without the data overload.",
  image:hills,
  gridSection: [
    {
      icon: amplifyInsights,
      title: "Amplify Insights",
      para: "Unlock data-driven decisions with comprehensive analytics, revealing key opportunities for strategic regional growth.",
    },
    {
      icon: EarthIcon,
      title: "Control Your Global Presence",
      para: "Manage and track satellite offices, ensuring consistent performance and streamlined operations everywhere.",
    },
    {
      icon: languageBarrier,
      title: "Remove Language Barriers",
      para: "Adapt to diverse markets with built-in localization for clear communication and enhanced user experience.",
    },
    {
      icon: visualGrowth,
      title: "Visualize Growth",
      para: "Generate precise, visually compelling reports that illustrate your growth trajectories across all regions.",
    },
  ],
};

export const SPECS = {
  subtitle: "Specs",

  title: "Why Choose Area?",

  para:
    "You need a solution that keeps up. That’s why we developed Area. A developer-friendly approach to streamline your business.",

  buttonText: "Discover More",

  table: [
    {
      heading: "Area",
      rows: [
        { icon: tableCheck, text: "Ultra-fast browsing" },
        { icon: tableCheck, text: "Advanced AI insights" },
        { icon: tableCheck, text: "Seamless integration" },
        { icon: tableCheck, text: "Advanced AI insights" },
        { icon: tableCheck, text: "Ultra-fast browsing" },
        { icon: tableCheck, text: "Full UTF-8 support" },
      ],
    },

    {
      heading: "WebSurge",
      rows: [
        { icon: tableCheck, text: "Fast browsing" },
        { icon: tableCheck, text: "Basic AI recommendations" },
        { icon: tableCheck, text: "Restricts customization" },
        { icon: tableClose, text: "Basic AI insights" },
        { icon: tableCheck, text: "Fast browsing" },
        { icon: tableClose, text: "Potential display errors" },
      ],
    },

    {
      heading: "HyperView",
      rows: [
        { icon: tableClose, text: "Moderate speeds" },
        { icon: tableClose, text: "No AI assistance" },
        { icon: tableClose, text: "Steep learning curve" },
        { icon: tableClose, text: "No AI assistance" },
        { icon: tableClose, text: "Moderate speeds" },
        { icon: tableClose, text: "Partial UTF-8 support" },
      ],
    },
  ],
};

export const TESTIMONIALS = [
  {
    name: "John Smith",
    domain: "Head of Data",
    testimonial:
      "I was skeptical, but Area has completely transformed the way I manage my business. The data visualizations are so clear and intuitive, and the platform is so easy to use. I can't imagine running my company without it.",
  },
  {
    name: "Sarah Johnson",
    domain: "Marketing Director",
    testimonial:
      "Area has helped our team make smarter decisions faster. The dashboard is clean, powerful, and incredibly user-friendly. It has become an essential part of our workflow.",
  },
  {
    name: "Michael Brown",
    domain: "CEO",
    testimonial:
      "Since using Area, we've improved efficiency across multiple departments. The insights we gain every day have made a huge difference in our business growth.",
  },
  {
    name: "Emily Davis",
    domain: "Product Manager",
    testimonial:
      "What I love most about Area is how simple it makes complex data. Our team can now track progress, identify trends, and collaborate more effectively than ever before.",
  },
  {
    name: "David Wilson",
    domain: "Operations Manager",
    testimonial:
      "Area is exactly what modern businesses need. Reliable, intuitive, and packed with useful features. It has saved us countless hours of manual reporting.",
  },
];