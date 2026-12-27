import { Component, ChangeDetectionStrategy } from '@angular/core';

interface Experience {
  role: string;
  company: string;
  client?: string;
  location: string;
  period: string;
  points: string[];
}

interface SkillGroup {
  label: string;
  items: string[];
}

interface Featured {
  title: string;
  subtitle: string;
  url: string;
  linkLabel: string;
  desc: string;
  icon: string;
}

interface Profile {
  label: string;
  url: string;
  icon: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
  readonly hero = {
    name: 'Nikhil Jose',
    role: 'Senior Software Developer',
    summary:
      'Senior Software Developer with 5+ years of experience in designing and delivering production-grade mobile and software applications. Strong expertise in Flutter, Dart, mobile architecture, native Android integration, and performance optimization. Hands-on backend development experience with Java, Spring Boot, RESTful APIs, microservices, and database integration.',
    location: 'Bengaluru, Karnataka, India',
    email: 'nikhiljose47@gmail.com',
    phone: '+91 8848386668',
    resume: 'nikhil_jose_resume.pdf'
  };

  readonly stats = [
    { value: '5+', label: 'Years of experience' },
    { value: '4.4+', label: 'Play Store rating' },
    { value: '~30%', label: 'Performance gain' },
    { value: 'Top 5', label: 'Global Learning XPRIZE' }
  ];

  readonly experience: Experience[] = [
    {
      role: 'Sr. Software Developer',
      company: 'Ekfrazo Technologies',
      client: 'eGov',
      location: 'Bengaluru, India',
      period: 'May 2026 – Dec 2026',
      points: [
        'Played a key role in completing and delivering a Flutter application for Android and iOS, managing iOS build configurations, CocoaPods dependencies, and code signing using Xcode.',
        'Implemented SQLite-based local storage, caching, and offline-first synchronization to support additional business requirements and ensure reliable application functionality under limited network connectivity.',
        'Developed reusable, JSON-driven Flutter UI components using BLoC and Clean Architecture, integrating secure JWT authentication and asynchronous API workflows.',
        'Developed and maintained Java Spring Boot REST APIs within a microservices architecture, implementing exception handling, API integration, and supporting containerized cloud deployments.'
      ]
    },
    {
      role: 'Sr. Software Developer',
      company: 'CitiusTech Healthcare Technologies',
      client: 'GE Healthcare',
      location: 'Bengaluru, India',
      period: 'Oct 2024 – Nov 2025',
      points: [
        'Developed cross-platform Android and iOS middleware supporting 5+ healthcare application features, including real-time patient monitoring, charts, and alarm notifications.',
        'Developed reusable and performance-optimized Flutter components using BLoC, reactive programming, and SOLID principles, improving application performance by approximately 30%.',
        'Implemented real-time patient monitoring using WebSockets, asynchronous data processing, and MVVM architecture, ensuring continuous data synchronization across mobile interfaces.',
        'Performed debugging, unit testing, and integration testing while maintaining GitLab CI/CD pipelines to improve build reliability and application release stability.'
      ]
    },
    {
      role: 'Software Developer',
      company: 'Independent Consultant – Cowdiar',
      location: 'Kochi, India',
      period: 'Dec 2020 – Nov 2021',
      points: [
        'Integrated the Razorpay payment gateway as a third-party SDK to enable secure in-app payment workflows.',
        'Migrated existing Flutter application code to Dart null safety, improving type safety, maintainability, and SDK compatibility.'
      ]
    },
    {
      role: 'Software Developer',
      company: 'Chimple Learning',
      location: 'Bengaluru, India',
      period: 'Dec 2017 – Nov 2020',
      points: [
        'Developed and published a production Flutter mobile application, achieving a 4.4+ Google Play Store rating and recognition as a top-five finalist in the Global Learning XPRIZE competition.',
        'Engineered interactive learning features using Flutter custom rendering, flood-fill algorithms, reusable components, and native Android integration through Kotlin and Flutter plugins.',
        'Developed a responsive admin dashboard using React.js, implementing API-driven pages, dynamic form validation, reusable UI components, client-side routing, API caching, and error handling.',
        'Integrated Firebase Cloud Messaging (FCM) for learning reminders, Firebase Analytics to track lesson completion and user engagement, and Crashlytics to identify and fix production crashes.'
      ]
    }
  ];

  readonly featured: Featured[] = [
    {
      title: 'Chimple Kids Learning',
      subtitle: 'Professional team project · Chimple Learning',
      url: 'https://play.google.com/store/apps/details?id=org.chimple.bahama&hl=en_IN',
      linkLabel: 'View on Google Play',
      desc: 'A Google Play education app with early-learning games for children. Rated 4.4+ and a top-five finalist in the Global Learning XPRIZE.',
      icon: 'bi-google-play'
    },
    {
      title: 'Scholo Learning',
      subtitle: 'Independent work · Cowdiar (Independent Consultant)',
      url: 'https://scholo.co.in/',
      linkLabel: 'Visit scholo.co.in',
      desc: 'A live learning platform with an existing user base, online classes, educational resources and guided practice.',
      icon: 'bi-mortarboard'
    }
  ];

  readonly otherProjects = [
    {
      title: 'Typer Pro',
      tag: 'Typing Speed Platform',
      desc: 'Real-time typing accuracy and speed evaluation with deploy-ready infrastructure.'
    },
    {
      title: 'Hand Gesture AI',
      tag: 'Deep Learning System',
      desc: '95% accurate gesture recognition using physiological sensors.'
    }
  ];

  readonly skills: SkillGroup[] = [
    {
      label: 'Programming',
      items: ['Dart', 'Java', 'Kotlin', 'JavaScript', 'C++', 'Python']
    },
    {
      label: 'Frameworks',
      items: ['Flutter', 'Spring Boot', 'React', 'Node.js', 'Android', 'iOS']
    },
    {
      label: 'Architecture',
      items: ['Clean Architecture', 'MVVM', 'BLoC', 'SOLID', 'Microservices']
    },
    {
      label: 'Backend & Database',
      items: ['REST APIs', 'WebSockets', 'JWT', 'PostgreSQL', 'SQLite', 'Firebase']
    },
    {
      label: 'Tools & DevOps',
      items: ['Git', 'GitLab CI/CD', 'Docker', 'Kubernetes', 'App Store Connect', 'GCP', 'FCM', 'Crashlytics']
    }
  ];

  readonly education = [
    {
      degree: 'Master of Technology in Computer Science & Engineering',
      school: 'National Institute of Technology Silchar',
      period: '2022 – 2024'
    },
    {
      degree: 'Bachelor of Technology in Computer Science & Engineering',
      school: 'College of Engineering Kallooppara',
      period: '2013 – 2017'
    }
  ];

  readonly achievements = [
    'Led development activities, conducted code reviews, and mentored developers to improve software quality and maintainability.',
    'Contributed to a production learning application recognized as a top-five finalist in the Global Learning XPRIZE competition.',
    'Independently developed, deployed, and maintained a production-grade school learning platform using Angular and Firebase, serving 20+ daily active users.',
    'Solved 70+ problems on LeetCode, demonstrating strong algorithmic and problem-solving skills.',
    'Designed and presented a deep learning-based hand gesture recognition system using physiological sensors.'
  ];

  readonly profiles: Profile[] = [
    { label: 'Personal Portfolio', url: 'https://portfolio.nikhiljose47.workers.dev/', icon: 'bi-globe2' },
    { label: 'GitHub', url: 'https://github.com/nikhiljose47', icon: 'bi-github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/nikhiljose47/', icon: 'bi-linkedin' },
    { label: 'Stack Overflow', url: 'https://stackoverflow.com/users/10279514/nikhil', icon: 'bi-stack-overflow' }
  ];

  readonly year = new Date().getFullYear();
}
