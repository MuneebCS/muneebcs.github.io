
import { PortfolioData } from './types';

export const portfolioData: PortfolioData = {
  name: "Muhammad Muneeb Iftikhar",
  title: "Software Engineer — Android & Flutter",
  contacts: [
    { type: 'location', value: 'Lahore, Pakistan' },
    { type: 'email', value: 'mmuneebiftikhar131@gmail.com', url: 'mailto:mmuneebiftikhar131@gmail.com' },
    { type: 'phone', value: '+92 306 5914420', url: 'tel:+923065914420' },
    { type: 'github', value: 'MuneebCS', url: 'https://github.com/MuneebCS' },
    { type: 'linkedin', value: 'muhammad-muneeb-iftikhar-cs648', url: 'https://linkedin.com/in/muhammad-muneeb-iftikhar-cs648/' },
  ],
  profile: "Android & Flutter Developer with 2+ years of professional experience in building scalable, high-performance mobile applications. Skilled in Kotlin, Flutter, KMM, and Android SDK with a strong understanding of MVVM, Clean Architecture, and Jetpack components. Experienced in developing offline-first, real-time, and cross-platform apps with seamless API integration. Adept at using Retrofit, Hilt, Dagger, Firebase, and Realm DB for efficient mobile development. Collaborative team player experienced in Agile/Scrum, CI/CD pipelines, and clean, maintainable code.",
skills: [
  { category: "Languages", skills: ["Kotlin", "Dart", "Java", "Python", "SQL", "C++"] },
  { category: "Mobile", skills: ["Android SDK", "Jetpack Compose", "Kotlin Multiplatform", "Flutter", "Firebase", "Google Maps API"] },
  { category: "Architectures", skills: ["MVVM", "MVI", "Clean Architecture", "Dependency Injection (Hilt, Dagger, Koin)"] },
  { category: "Tools", skills: ["Android Studio", "Gradle", "Git", "CI/CD", "WorkManager", "Navigation Component"] },
  { category: "Testing", skills: ["JUnit", "Espresso", "Unit/Integration Testing"] },
  { category: "Core Skills", skills: ["RESTful APIs", "Offline Apps", "Cloud Sync", "Version Control", "Debugging", "Optimization"] },
  { category: "AI Tools / Technologies", skills: ["ChatGPT / OpenAI API", "Copilot", "Cursor", "ML Kit", "Google AI Studio", "Prompt Engineering"] },
  { category: "Soft Skills", skills: ["Communication", "Collaboration", "Agile/Scrum", "Release Management", "Problem Solving"] }
],
  experience: [
    {
      role: "Associate Software Engineer",
      company: "Netsol Technologies Inc.",
      period: "Apr 2024 – Present",
      location: "Lahore, Pakistan",
      description: [
        "Contributed to enterprise-grade digital finance and leasing apps — serving global automotive and financial clients.",
        "Engineered scalable Android apps using Kotlin, Jetpack Compose, MVVM, and Clean Architecture, integrating workflows for onboarding, audits, payments, and account management via Retrofit APIs, Realm caching, and secure sync, while improving UI/UX performance and contributing to Agile/Scrum, code reviews, and CI/CD pipelines."
      ]
    },
    {
      role: "Freelance Mobile Developer",
      company: "Self-employed",
      period: "Jun 2022 – Apr 2024",
      location: "Remote",
      description: [
        "Delivered production-ready cross-platform apps using Flutter and Kotlin, integrating Google Maps, Firebase, and background services for real-time and offline-first functionality.",
        "Managed complete app lifecycles — from development to publishing, versioning, and performance optimization — while collaborating remotely with design and backend teams to ensure scalable, maintainable, and high-quality mobile solutions."
      ]
    }
  ],
  projects: [
    {
      name: "mDaaS / mDealer",
      technologies: ["Android", "Kotlin", "Jetpack Compose"],
      description: "A digital dealer management system for automotive clients helping dealerships manage inventory, sales, financing, and customer interactions. Features include onboarding new dealers, managing leads, vehicle details, and real-time dashboards for streamlined operations."
    },
    {
      name: "mAuditor",
      technologies: ["Android", "Offline-First", "Realm DB"],
      description: "An enterprise audit and compliance application used by finance and automotive companies for on-site or remote audits. Includes checklists, digital forms, photo attachments, and offline-first support with secure backend synchronization."
    },
    {
      name: "mPOS",
      technologies: ["Android", "Payment Integration"],
      description: "Mobile Point of Sale app for retail and finance-related transactions. Allows processing payments, issuing invoices, and managing sales through a mobile device. Integrates with card readers, digital wallets, and backend financial systems."
    },
    {
      name: "mAccount",
      technologies: ["Android", "Biometrics", "Financial APIs"],
      description: "A mobile account management app letting users check balances, transaction history, transfer funds, and manage subscriptions. Features secure authentication, real-time notifications, and seamless integration with financial APIs."
    },
    {
      name: "DonationNOW",
      technologies: ["Kotlin", "Jetpack Compose", "MVVM", "Hilt", "Retrofit", "Realm DB"],
      description: "Built a secure donation and fundraising platform supporting offline transactions, user authentication, and API caching. Integrated CI/CD for automated testing and deployment, and designed a clean, responsive UI using Jetpack Compose.",
    },
      {
      name: "PropIQ",
      technologies: ["Flutter"],
      description: "Developed a comprehensive property management app for dealers to list, manage, and explore multiple properties. Users can add detailed property information, set pricing, and utilize advanced filtering and sorting to find specific listings. Implemented a detailed pricing workflow allowing dynamic calculations, comparisons, and easy selection of properties. Designed for scalability, real-time updates, and seamless user experience using Flutter and Firebase integration."
    },
    {
      name: "TourMate",
      technologies: ["Flutter", "Google Maps API", "WorkManager", "Firebase"],
      description: "Developed a real-time travel companion app enabling route tracking, geolocation sharing, and offline itinerary access. Utilized Firebase for user data sync and WorkManager for reliable background location updates.",
    },
    {
      name: "University Vehicle Tracker",
      technologies: [".NET Core", "Entity Framework", "REST APIs"],
      description: "Designed and implemented a vehicle monitoring system with real-time location tracking and role-based access. Improved API response time by 30% through backend optimization and data caching.",
    },
    {
      name: "Driver Drowsiness Detection",
      technologies: ["Python", "OpenCV", "AI Integration"],
      description: "Created an AI-powered driver safety system detecting fatigue using computer vision and mobile alerts. Integrated with a native Android module to provide instant notifications and performance analytics.",
    }
  ],
  education: [
        {
      degree: "FSC Pre Engineering",
      institution: "Board of Intermediate and Secondary Education, Lahore",
      period: "Jan 2019 – Sept 2021",
      cgpa: "Score: 1052/1100"
    },
    {
      degree: "BSc Computer Science (BSCS)",
      institution: "University of Engineering and Technology, Lahore",
      period: "Nov 2021 – Apr 2025",
      cgpa: "CGPA: 3.60/4.00"
    }
  ],
  achievements: [
    "Google Cloud Certification — Flutter Development.",
    "Mentored peers in Android, Flutter, and Clean Architecture.",
    "Delivered production-ready apps with offline functionality and optimized performance.",
    "DigiSkills.pk Certifications — Flutter Development and Graphic Designing."
  ],
  cvUrl: "/Muhammad_Muneeb_Iftikhar.pdf"
};
