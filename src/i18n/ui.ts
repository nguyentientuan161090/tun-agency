// src/i18n/ui.ts - Dictionary with EN as fallback
import type { Locale } from '../lib/i18n';

interface NavTranslation {
  home: string;
  about: string;
  projects: string;
  contact: string;
}

interface HeroTranslation {
  badgeFullstack: string;
  badgeAI: string;
  badgeEngineer: string;
  headline1: string;
  headline2: string;
  headline3: string;
  headline4: string;
  headline5: string;
  subtitle: string;
  aboutBtn: string;
  viewProjectsBtn: string;
  experienceTitle: string;
  strong: string;
  familiar: string;
  basic: string;
  technologiesTitle: string;
  lowCode: string;
  highCode: string;
  cloud: string;
}

interface AboutTranslation {
  badge: string;
  title1: string;
  title2: string;
  quote: string;
  description: string;
  coreTitle: string;
  genAI: string;
  backend: string;
  frontend: string;
  emailLabel: string;
  sendBtn: string;
}

interface ProjectTranslation {
  title: string;
  description: string;
  techStack: string;
}

interface ProjectsTranslation {
  badge: string;
  title: string;
  ctaTitle: string;
  ctaButton: string;
  projects: ProjectTranslation[];
}

interface FooterTranslation {
  copyright: string;
}

interface ChatTranslation {
  status: string;
  welcome: string;
  placeholder: string;
  sendButton: string;
  error: string;
}

interface Translation {
  nav: NavTranslation;
  hero: HeroTranslation;
  about: AboutTranslation;
  projects: ProjectsTranslation;
  footer: FooterTranslation;
  chat: ChatTranslation;
}

const translations: Record<Locale, Translation> = {
  en: {
    nav: {
      home: 'HOME',
      about: 'ABOUT',
      projects: 'PROJECTS',
      contact: 'Contact',
    },
    hero: {
      badgeFullstack: 'FULLSTACK',
      badgeAI: 'AI',
      badgeEngineer: 'ENGINEER',
      headline1: 'Website,',
      headline2: 'Hybrid App,',
      headline3: 'AI Assistant',
      headline4: 'and workflow',
      headline5: 'Automation',
      subtitle: '"End-to-end development of Websites, Hybrid Apps, AI Assistants, and workflow automations."',
      aboutBtn: 'About',
      viewProjectsBtn: 'View Projects',
      experienceTitle: '8+ Years of Experience',
      strong: 'Strong:',
      familiar: 'Familiar:',
      basic: 'Basic:',
      technologiesTitle: '10+ Technologies',
      lowCode: 'Low-code & Automation:',
      highCode: 'High-code:',
      cloud: 'Cloud:',
    },
    about: {
      badge: 'ABOUT',
      title1: 'From Web Development',
      title2: 'to AI & Automation',
      quote: '"Applied in the right places, AI frees teams from mechanical work, so they can give their attention to what truly matters."',
      description: "I'm a full-stack engineer with 8+ years of experience, from PHP/Symfony and Vue/Quasar to low-code (OutSystems), including Tech Lead roles. Today I build enterprise AI assistants (RAG with Python and Qdrant) and workflow automations with n8n.",
      coreTitle: 'Core Areas:',
      genAI: 'GenAI & Automation',
      backend: 'Backend & Cloud Services',
      frontend: 'Frontend & Low-code',
      emailLabel: 'Email:',
      sendBtn: 'Send',
    },
    projects: {
      badge: 'PROJECTS',
      title: 'Selected Projects',
      ctaTitle: "Have an idea or a challenge? Let's talk.",
      ctaButton: 'Get in touch',
      projects: [
        {
          title: 'Enterprise AI Chatbot (RAG)',
          description: 'Internal chatbot over nearly 1,000 project documents: auto-sync via MS Graph, Python converts complex Excel to Markdown, embeddings in Qdrant, and an LLM router plus AI agent that picks the right retrieval tool.',
          techStack: 'n8n, Azure OpenAI, Qdrant, Open WebUI, SharePoint, Python',
        },
        {
          title: 'Inventory Forecasting Website',
          description: 'Handled the complex business logic and supported other developers: bulk data upload via presigned URLs, Python preprocessing on Lambda for SageMaker predictions, and charts for statistics and forecasts.',
          techStack: 'OutSystems, AWS S3, Lambda, SageMaker, Highcharts',
        },
        {
          title: 'Company Website',
          description: 'Led the delivery of a multilingual website with a careers section, category filters, application forms and SEO, using a child theme and selected plugins for fast deployment.',
          techStack: 'WordPress, Flatsome, TranslatePress, Contact Form 7',
        },
        {
          title: 'Crop Management Hybrid App',
          description: 'Turned a web codebase into a hybrid app published on Google Play and the App Store, with Firestore sync, deep links, push notifications, maps and charts.',
          techStack: 'Quasar, Capacitor, Firebase, Google Maps',
        },
        {
          title: 'Network Device Management Website',
          description: 'Built on Symfony best practices: form types with validation, custom events, and Repository, Decorator and dependency injection patterns.',
          techStack: 'Symfony, Doctrine ORM',
        },
      ],
    },
    footer: {
      copyright: 'Copyright © 2027 · TuanNT · All rights reserved',
    },
    chat: {
      status: 'Online',
      welcome: 'Hello! How can I help you?',
      placeholder: 'Type a message...',
      sendButton: 'Send',
      error: 'An error occurred while sending the message. Please try again later.',
    },
  },
  vi: {
    nav: {
      home: 'TRANG CHỦ',
      about: 'GIỚI THIỆU',
      projects: 'DỰ ÁN',
      contact: 'Liên hệ',
    },
    hero: {
      badgeFullstack: 'FULLSTACK',
      badgeAI: 'AI',
      badgeEngineer: 'KỸ SƯ',
      headline1: 'Website,',
      headline2: 'Ứng dụng Hybrid,',
      headline3: 'Trợ lý AI',
      headline4: 'và tự động',
      headline5: 'quy trình',
      subtitle: '"Phát triển toàn diện Website, Ứng dụng Hybrid, Trợ lý AI và tự động hóa quy trình."',
      aboutBtn: 'Giới thiệu',
      viewProjectsBtn: 'Xem Dự Án',
      experienceTitle: '8+ Năm Kinh Nghiệm',
      strong: 'Mạnh:',
      familiar: 'Quen thuộc:',
      basic: 'Cơ bản:',
      technologiesTitle: '10+ Công nghệ',
      lowCode: 'Low-code & Tự động hóa:',
      highCode: 'High-code:',
      cloud: 'Đám mây:',
    },
    about: {
      badge: 'GIỚI THIỆU',
      title1: 'Từ Phát triển Web',
      title2: 'đến AI & Tự động hóa',
      quote: '"Khi được áp dụng đúng nơi, AI giải phóng các đội ngũ khỏi công việc cơ giới, để họ có thể tập trung vào những điều thực sự quan trọng."',
      description: "Tôi là kỹ sư full-stack với hơn 8 năm kinh nghiệm, từ PHP/Symfony và Vue/Quasar đến low-code (OutSystems), bao gồm vai trò Tech Lead. Hiện tại tôi xây dựng các trợ lý AI doanh nghiệp (RAG với Python và Qdrant) và tự động hóa quy trình với n8n.",
      coreTitle: 'Lĩnh vực cốt lõi:',
      genAI: 'GenAI & Tự động hóa',
      backend: 'Backend & Dịch vụ Đám mây',
      frontend: 'Frontend & Low-code',
      emailLabel: 'Email:',
      sendBtn: 'Gửi',
    },
    projects: {
      badge: 'DỰ ÁN',
      title: 'Các Dự Án Tiêu Biểu',
      ctaTitle: "Có một ý tưởng hoặc thử thách? Hãy trò chuyện cùng tôi.",
      ctaButton: 'Liên hệ',
      projects: [
        {
          title: 'Enterprise AI Chatbot (RAG)',
          description: 'Chatbot nội bộ cho gần 1,000 tài liệu dự án: đồng bộ tự động qua MS Graph, Python chuyển đổi Excel phức tạp sang Markdown, embeddings trong Qdrant, LLM router và AI agent chọn đúng công cụ truy xuất.',
          techStack: 'n8n, Azure OpenAI, Qdrant, Open WebUI, SharePoint, Python',
        },
        {
          title: 'Inventory Forecasting Website',
          description: 'Xử lý logic kinh doanh phức tạp và hỗ trợ các developer khác: upload hàng loạt dữ liệu qua presigned URLs, tiền xử lý Python trên Lambda cho dự đoán SageMaker, và biểu đồ thống kê, dự báo.',
          techStack: 'OutSystems, AWS S3, Lambda, SageMaker, Highcharts',
        },
        {
          title: 'Company Website',
          description: 'Dẫn dắt triển khai website đa ngôn ngữ với phần việc làm, bộ lọc thể loại, form ứng tuyển và SEO, dùng child theme và plugins được chọn để triển khai nhanh.',
          techStack: 'WordPress, Flatsome, TranslatePress, Contact Form 7',
        },
        {
          title: 'Crop Management Hybrid App',
          description: 'Chuyển đổi codebase web thành hybrid app được phát hành trên Google Play và App Store, với đồng bộ Firestore, deep links, thông báo đẩy, bản đồ và biểu đồ.',
          techStack: 'Quasar, Capacitor, Firebase, Google Maps',
        },
        {
          title: 'Network Device Management Website',
          description: 'Xây dựng theo best practices của Symfony: form types với validation, custom events, và các pattern Repository, Decorator, dependency injection.',
          techStack: 'Symfony, Doctrine ORM',
        },
      ],
    },
    footer: {
      copyright: 'Bản quyền © 2027 · TuanNT · Đã lưu toàn quyền',
    },
    chat: {
      status: 'Đang online',
      welcome: 'Xin chào! Tôi có thể giúp gì cho bạn?',
      placeholder: 'Nhập tin nhắn...',
      sendButton: 'Gửi',
      error: 'Có lỗi xảy ra khi gửi tin nhắn. Vui lòng thử lại sau.',
    },
  },
};

export default translations;
