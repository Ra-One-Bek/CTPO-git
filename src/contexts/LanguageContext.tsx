import React, { createContext, useContext, useState, type ReactNode } from 'react';

export type Language = 'en' | 'ru' | 'kz' | 'zh';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const translations: Record<Language, Record<string, string>> = {
    en: {
      // Navigation
      'nav.home': 'Home',
      'nav.process': 'Process',
      'nav.services': 'Services',
      'nav.benefits': 'Benefits',
      'nav.contact': 'Contact',
      
      // Hero Section
      'hero.badge': 'Regulatory Framework',
      'hero.title.creating': 'Creating ',
      'hero.title.digital': 'digital',
      'hero.title.legal': 'legal framework',
      'hero.description': 'Comprehensive development of regulatory framework for asset tokenization. Creating the legal foundation for the digital economy of the future.',
      'hero.cta.consultation': 'Get Consultation',
      'hero.cta.learn': 'Learn More',
      'hero.stats.projects': 'Projects',
      'hero.stats.experts': 'Experts',
      'hero.stats.success': 'Success Rate',
      'hero.features.regulation': 'Legal Regulation',
      'hero.features.standards': 'Technical Standardization',
      'hero.features.taxation': 'Taxation',
      'hero.features.protection': 'Investor Protection',
      
      // Process Section
      'process.title': 'Legal Framework',
      'process.title.highlight': 'Creation Process',
      'process.description': 'Structured approach to developing comprehensive regulatory framework for asset tokenization',
      'process.step1.title': 'Legal Analysis',
      'process.step1.description': 'Comprehensive research of existing regulatory framework and identification of regulatory gaps',
      'process.step2.title': 'Asset Classification',
      'process.step2.description': 'Determining types of assets subject to tokenization and their legal status',
      'process.step3.title': 'Standards Development',
      'process.step3.description': 'Creating technical and legal standards for the tokenization process',
      'process.step4.title': 'Regulatory Integration',
      'process.step4.description': 'Implementation of new regulations into existing legal system and application practice',
      
      // Services Section
      'services.title': 'Our',
      'services.title.highlight': 'Services',
      'services.description': 'Full range of services for creating and implementing regulatory framework for tokenization',
      'services.consulting.title': 'Consulting Services',
      'services.consulting.description': 'Expert support on asset tokenization matters',
      'services.consulting.feature1': 'Legal Analysis',
      'services.consulting.feature2': 'Technical Expertise',
      'services.consulting.feature3': 'Strategic Planning',
      'services.documentation.title': 'Documentation Development',
      'services.documentation.description': 'Creation of regulatory acts and technical regulations',
      'services.documentation.feature1': 'Draft Laws',
      'services.documentation.feature2': 'Regulatory Acts',
      'services.documentation.feature3': 'Technical Standards',
      'services.education.title': 'Educational Programs',
      'services.education.description': 'Training specialists and professional development',
      'services.education.feature1': 'Seminars and Webinars',
      'services.education.feature2': 'Certification Courses',
      'services.education.feature3': 'Practical Training',
      'services.button': 'Learn More',
      
      // Benefits Section
      'benefits.title': 'Key',
      'benefits.title.highlight': 'Benefits',
      'benefits.description': 'Why choose our expertise in asset tokenization regulation',
      'benefits.certainty.title': 'Legal Certainty',
      'benefits.certainty.description': 'Clear rules and procedures for all market participants',
      'benefits.protection.title': 'Investor Protection',
      'benefits.protection.description': 'Comprehensive system for protecting investor rights and interests',
      'benefits.integration.title': 'Technology Integration',
      'benefits.integration.description': 'Harmonious implementation of blockchain technologies',
      'benefits.standards.title': 'International Standards',
      'benefits.standards.description': 'Compliance with global requirements and practices',
      
      // Contact Section
      'contact.title': 'Contact',
      'contact.title.highlight': 'Us',
      'contact.description': 'Ready to discuss your project and offer optimal solutions',
      'contact.form.name': 'Name',
      'contact.form.name.placeholder': 'Your name',
      'contact.form.email': 'Email',
      'contact.form.email.placeholder': 'your@email.com',
      'contact.form.subject': 'Subject',
      'contact.form.subject.placeholder': 'Subject of inquiry',
      'contact.form.message': 'Message',
      'contact.form.message.placeholder': 'Tell us about your project...',
      'contact.form.submit': 'Send Message',
      'contact.info.email': 'Email',
      'contact.info.phone': 'Phone',
      'contact.info.address': 'Address',
      'contact.info.address.value': 'Moscow, Tverskaya St., 1',
      
      // Footer
      'footer.rights': 'All rights reserved.',
    },
    ru: {
      // Navigation
      'nav.home': 'Главная',
      'nav.process': 'Процесс',
      'nav.services': 'Услуги',
      'nav.benefits': 'Преимущества',
      'nav.contact': 'Контакты',
      
      // Hero Section
      'hero.badge': 'Нормативно-правовое регулирование',
      'hero.title.creating': 'Создание',
      'hero.title.digital': 'цифровой',
      'hero.title.legal': 'правовой базы',
      'hero.description': 'Комплексная разработка нормативно-правовой базы для токенизации активов. Создаем правовую основу для цифровой экономики будущего.',
      'hero.cta.consultation': 'Получить консультацию',
      'hero.cta.learn': 'Узнать больше',
      'hero.stats.projects': 'Проектов',
      'hero.stats.experts': 'Экспертов',
      'hero.stats.success': 'Успешность',
      'hero.features.regulation': 'Правовое регулирование',
      'hero.features.standards': 'Техническая стандартизация',
      'hero.features.taxation': 'Налогообложение',
      'hero.features.protection': 'Защита инвесторов',
      
      // Process Section
      'process.title': 'Процесс создания',
      'process.title.highlight': 'правовой базы',
      'process.description': 'Структурированный подход к разработке комплексной нормативно-правовой базы для токенизации активов',
      'process.step1.title': 'Правовой анализ',
      'process.step1.description': 'Комплексное исследование существующей нормативной базы и выявление пробелов в регулировании',
      'process.step2.title': 'Классификация активов',
      'process.step2.description': 'Определение типов активов, подлежащих токенизации, и их правового статуса',
      'process.step3.title': 'Разработка стандартов',
      'process.step3.description': 'Создание технических и правовых стандартов для процесса токенизации',
      'process.step4.title': 'Регуляторная интеграция',
      'process.step4.description': 'Внедрение новых норм в существующую правовую систему и практика применения',
      
      // Services Section
      'services.title': 'Наши',
      'services.title.highlight': 'услуги',
      'services.description': 'Полный спектр услуг для создания и внедрения нормативно-правовой базы токенизации',
      'services.consulting.title': 'Консультационные услуги',
      'services.consulting.description': 'Экспертная поддержка по вопросам токенизации активов',
      'services.consulting.feature1': 'Правовой анализ',
      'services.consulting.feature2': 'Техническая экспертиза',
      'services.consulting.feature3': 'Стратегическое планирование',
      'services.documentation.title': 'Разработка документации',
      'services.documentation.description': 'Создание нормативных актов и технических регламентов',
      'services.documentation.feature1': 'Проекты законов',
      'services.documentation.feature2': 'Подзаконные акты',
      'services.documentation.feature3': 'Технические стандарты',
      'services.education.title': 'Образовательные программы',
      'services.education.description': 'Обучение специалистов и повышение квалификации',
      'services.education.feature1': 'Семинары и вебинары',
      'services.education.feature2': 'Сертификационные курсы',
      'services.education.feature3': 'Практические тренинги',
      'services.button': 'Подробнее',
      
      // Benefits Section
      'benefits.title': 'Ключевые',
      'benefits.title.highlight': 'преимущества',
      'benefits.description': 'Почему выбирают нашу экспертизу в области регулирования токенизации активов',
      'benefits.certainty.title': 'Правовая определенность',
      'benefits.certainty.description': 'Четкие правила и процедуры для всех участников рынка',
      'benefits.protection.title': 'Защита инвесторов',
      'benefits.protection.description': 'Комплексная система защиты прав и интересов инвесторов',
      'benefits.integration.title': 'Технологическая интеграция',
      'benefits.integration.description': 'Гармоничное внедрение blockchain-технологий',
      'benefits.standards.title': 'Международные стандарты',
      'benefits.standards.description': 'Соответствие глобальным требованиям и практикам',
      
      // Contact Section
      'contact.title': 'Свяжитесь',
      'contact.title.highlight': 'с нами',
      'contact.description': 'Готовы обсудить ваш проект и предложить оптимальные решения',
      'contact.form.name': 'Имя',
      'contact.form.name.placeholder': 'Ваше имя',
      'contact.form.email': 'Email',
      'contact.form.email.placeholder': 'your@email.com',
      'contact.form.subject': 'Тема',
      'contact.form.subject.placeholder': 'Тема обращения',
      'contact.form.message': 'Сообщение',
      'contact.form.message.placeholder': 'Расскажите о вашем проекте...',
      'contact.form.submit': 'Отправить сообщение',
      'contact.info.email': 'Email',
      'contact.info.phone': 'Телефон',
      'contact.info.address': 'Адрес',
      'contact.info.address.value': 'г. Москва, ул. Тверская, 1',
      
      // Footer
      'footer.rights': 'Все права защищены.',
    },
    kz: {
      // Navigation
      'nav.home': 'Басты бет',
      'nav.process': 'Процесс',
      'nav.services': 'Қызметтер',
      'nav.benefits': 'Артықшылықтар',
      'nav.contact': 'Байланыс',
      
      // Hero Section
      'hero.badge': 'Нормативтік-құқықтық реттеу',
      'hero.title.creating': 'Цифрлық',
      'hero.title.digital': 'құқықтық',
      'hero.title.legal': 'базаны құру',
      'hero.description': 'Активтерді токендеу үшін нормативтік-құқықтық базаны кешенді дамыту. Болашақтың цифрлық экономикасы үшін құқықтық негіз құрамыз.',
      'hero.cta.consultation': 'Кеңес алу',
      'hero.cta.learn': 'Толығырақ білу',
      'hero.stats.projects': 'Жобалар',
      'hero.stats.experts': 'Сарапшылар',
      'hero.stats.success': 'Табыстылық',
      'hero.features.regulation': 'Құқықтық реттеу',
      'hero.features.standards': 'Техникалық стандарттау',
      'hero.features.taxation': 'Салық салу',
      'hero.features.protection': 'Инвесторларды қорғау',
      
      // Process Section
      'process.title': 'Құқықтық базаны',
      'process.title.highlight': 'құру процесі',
      'process.description': 'Активтерді токендеу үшін кешенді нормативтік-құқықтық базаны дамытудың құрылымдалған тәсілі',
      'process.step1.title': 'Құқықтық талдау',
      'process.step1.description': 'Қолданыстағы нормативтік базаны кешенді зерттеу және реттеудегі олқылықтарды анықтау',
      'process.step2.title': 'Активтерді жіктеу',
      'process.step2.description': 'Токендеуге жататын активтер түрлерін және олардың құқықтық мәртебесін анықтау',
      'process.step3.title': 'Стандарттарды дамыту',
      'process.step3.description': 'Токендеу процесі үшін техникалық және құқықтық стандарттарды құру',
      'process.step4.title': 'Реттеуші интеграция',
      'process.step4.description': 'Жаңа нормаларды қолданыстағы құқықтық жүйеге енгізу және қолдану тәжірибесі',
      
      // Services Section
      'services.title': 'Біздің',
      'services.title.highlight': 'қызметтер',
      'services.description': 'Токендеудің нормативтік-құқықтық базасын құру және енгізу үшін қызметтердің толық спектрі',
      'services.consulting.title': 'Консультациялық қызметтер',
      'services.consulting.description': 'Активтерді токендеу мәселелері бойынша сарапшылық қолдау',
      'services.consulting.feature1': 'Құқықтық талдау',
      'services.consulting.feature2': 'Техникалық сараптама',
      'services.consulting.feature3': 'Стратегиялық жоспарлау',
      'services.documentation.title': 'Құжаттаманы дамыту',
      'services.documentation.description': 'Нормативтік актілер мен техникалық регламенттерді құру',
      'services.documentation.feature1': 'Заң жобалары',
      'services.documentation.feature2': 'Заңға тәуелді актілер',
      'services.documentation.feature3': 'Техникалық стандарттар',
      'services.education.title': 'Білім беру бағдарламалары',
      'services.education.description': 'Мамандарды оқыту және біліктілікті арттыру',
      'services.education.feature1': 'Семинарлар мен вебинарлар',
      'services.education.feature2': 'Сертификаттау курстары',
      'services.education.feature3': 'Практикалық тренингтер',
      'services.button': 'Толығырақ',
      
      // Benefits Section
      'benefits.title': 'Негізгі',
      'benefits.title.highlight': 'артықшылықтар',
      'benefits.description': 'Активтерді токендеуді реттеу саласындағы біздің сараптамамызды неге таңдайды',
      'benefits.certainty.title': 'Құқықтық анықтылық',
      'benefits.certainty.description': 'Нарық қатысушыларының барлығы үшін нақты ережелер мен процедуралар',
      'benefits.protection.title': 'Инвесторларды қорғау',
      'benefits.protection.description': 'Инвесторлардың құқықтары мен мүдделерін қорғаудың кешенді жүйесі',
      'benefits.integration.title': 'Технологиялық интеграция',
      'benefits.integration.description': 'Blockchain технологияларын үйлесімді енгізу',
      'benefits.standards.title': 'Халықаралық стандарттар',
      'benefits.standards.description': 'Жаһандық талаптар мен тәжірибелерге сәйкестік',
      
      // Contact Section
      'contact.title': 'Бізбен',
      'contact.title.highlight': 'байланысыңыз',
      'contact.description': 'Жобаңызды талқылауға және оңтайлы шешімдерді ұсынуға дайынбыз',
      'contact.form.name': 'Аты',
      'contact.form.name.placeholder': 'Сіздің атыңыз',
      'contact.form.email': 'Email',
      'contact.form.email.placeholder': 'your@email.com',
      'contact.form.subject': 'Тақырып',
      'contact.form.subject.placeholder': 'Өтініш тақырыбы',
      'contact.form.message': 'Хабарлама',
      'contact.form.message.placeholder': 'Жобаңыз туралы айтып беріңіз...',
      'contact.form.submit': 'Хабарлама жіберу',
      'contact.info.email': 'Email',
      'contact.info.phone': 'Телефон',
      'contact.info.address': 'Мекенжай',
      'contact.info.address.value': 'Мәскеу қ., Тверская к., 1',
      
      // Footer
      'footer.rights': 'Барлық құқықтар қорғалған.',
    },
    zh: {
      // Navigation
      'nav.home': '首页',
      'nav.process': '流程',
      'nav.services': '服务',
      'nav.benefits': '优势',
      'nav.contact': '联系',
      
      // Hero Section
      'hero.badge': '监管框架',
      'hero.title.creating': '创建',
      'hero.title.digital': '数字化',
      'hero.title.legal': '法律框架',
      'hero.description': '全面开发资产代币化监管框架。为未来数字经济创建法律基础。',
      'hero.cta.consultation': '获取咨询',
      'hero.cta.learn': '了解更多',
      'hero.stats.projects': '项目',
      'hero.stats.experts': '专家',
      'hero.stats.success': '成功率',
      'hero.features.regulation': '法律监管',
      'hero.features.standards': '技术标准化',
      'hero.features.taxation': '税收',
      'hero.features.protection': '投资者保护',
      
      // Process Section
      'process.title': '法律框架',
      'process.title.highlight': '创建流程',
      'process.description': '开发资产代币化综合监管框架的结构化方法',
      'process.step1.title': '法律分析',
      'process.step1.description': '全面研究现有监管框架并识别监管空白',
      'process.step2.title': '资产分类',
      'process.step2.description': '确定代币化资产类型及其法律地位',
      'process.step3.title': '标准制定',
      'process.step3.description': '为代币化过程创建技术和法律标准',
      'process.step4.title': '监管整合',
      'process.step4.description': '将新法规实施到现有法律体系和应用实践中',
      
      // Services Section
      'services.title': '我们的',
      'services.title.highlight': '服务',
      'services.description': '为创建和实施代币化监管框架提供全方位服务',
      'services.consulting.title': '咨询服务',
      'services.consulting.description': '资产代币化事务的专家支持',
      'services.consulting.feature1': '法律分析',
      'services.consulting.feature2': '技术专业知识',
      'services.consulting.feature3': '战略规划',
      'services.documentation.title': '文档开发',
      'services.documentation.description': '创建监管法案和技术法规',
      'services.documentation.feature1': '法律草案',
      'services.documentation.feature2': '监管法案',
      'services.documentation.feature3': '技术标准',
      'services.education.title': '教育项目',
      'services.education.description': '专业人员培训和职业发展',
      'services.education.feature1': '研讨会和网络研讨会',
      'services.education.feature2': '认证课程',
      'services.education.feature3': '实践培训',
      'services.button': '了解更多',
      
      // Benefits Section
      'benefits.title': '主要',
      'benefits.title.highlight': '优势',
      'benefits.description': '为什么选择我们在资产代币化监管方面的专业知识',
      'benefits.certainty.title': '法律确定性',
      'benefits.certainty.description': '为所有市场参与者提供明确的规则和程序',
      'benefits.protection.title': '投资者保护',
      'benefits.protection.description': '保护投资者权利和利益的综合系统',
      'benefits.integration.title': '技术整合',
      'benefits.integration.description': '区块链技术的和谐实施',
      'benefits.standards.title': '国际标准',
      'benefits.standards.description': '符合全球要求和实践',
      
      // Contact Section
      'contact.title': '联系',
      'contact.title.highlight': '我们',
      'contact.description': '准备讨论您的项目并提供最佳解决方案',
      'contact.form.name': '姓名',
      'contact.form.name.placeholder': '您的姓名',
      'contact.form.email': '邮箱',
      'contact.form.email.placeholder': 'your@email.com',
      'contact.form.subject': '主题',
      'contact.form.subject.placeholder': '咨询主题',
      'contact.form.message': '消息',
      'contact.form.message.placeholder': '告诉我们您的项目...',
      'contact.form.submit': '发送消息',
      'contact.info.email': '邮箱',
      'contact.info.phone': '电话',
      'contact.info.address': '地址',
      'contact.info.address.value': '莫斯科，特维尔大街，1号',
      
      // Footer
      'footer.rights': '版权所有。',
    }
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};