import React, { createContext, useContext, useState, ReactNode } from "react";

export type Language = "en" | "ha";

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    // In development, provide more helpful debugging info
    if (process.env.NODE_ENV === "development") {
      console.error(
        "useLanguage must be used within a LanguageProvider. Make sure your component is wrapped with LanguageProvider.",
      );
    }
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

// Translation data
const translations = {
  en: {
    // Header
    "header.title": "KanoProc",
    "header.subtitle": "Kano State E-Procurement Portal",
    "header.home": "Home",
    "header.tenders": "Tenders",
    "header.about": "About",
    "header.login": "Login",
    "header.register": "Register",

    // Hero Section
    "hero.badge": "Official Government Portal",
    "hero.title": "Kano State",
    "hero.title.highlight": "E-Procurement",
    "hero.title.suffix": "Portal",
    "hero.description":
      "Transparent, efficient, and digital procurement platform connecting government opportunities with qualified vendors across Kano State.",
    "hero.cta.register": "Register Your Company",
    "hero.cta.browse": "Browse Tenders",
    "hero.verified": "Verified Vendors Only",
    "hero.secure": "Secure Platform",
    "hero.featured": "Featured Tender",
    "hero.value": "Value:",
    "hero.deadline": "Deadline:",
    "hero.view.details": "View Details",

    // News Section
    "news.badge": "Latest Updates",
    "news.title": "News & Announcements",
    "news.description":
      "Stay informed with the latest procurement news, policy updates, and system enhancements",
    "news.breaking": "BREAKING",
    "news.achievement": "ACHIEVEMENT",
    "news.update": "UPDATE",
    "news.read.more": "Read More",
    "news.quick.actions": "Quick Actions",
    "news.watch.tutorial": "Watch Tutorial",
    "news.download.guidelines": "Download Guidelines",
    "news.contact.support": "Contact Support",
    "news.system.status": "System Status",
    "news.platform.status": "Platform Status",
    "news.operational": "Operational",
    "news.server.uptime": "Server Uptime",
    "news.active.users": "Active Users",
    "news.response.time": "Response Time",
    "news.upcoming.events": "Upcoming Events",

    // Stats
    "stats.active.tenders": "Active Tenders",
    "stats.registered.companies": "Registered Companies",
    "stats.completed.projects": "Completed Projects",
    "stats.total.value": "Total Value (₦)",

    // Features
    "features.title": "Why Choose KanoProc?",
    "features.description":
      "Our platform is designed to make procurement fair, efficient, and transparent for both government agencies and vendors.",
    "features.transparent.title": "Transparent Process",
    "features.transparent.description":
      "Open and transparent procurement process with full audit trails and accountability.",
    "features.digital.title": "Digital First",
    "features.digital.description":
      "Fully digital procurement process reducing paperwork and increasing efficiency.",
    "features.fair.title": "Fair Competition",
    "features.fair.description":
      "Equal opportunities for all qualified vendors through standardized processes.",
    "features.growth.title": "Growth Focused",
    "features.growth.description":
      "Supporting local businesses and economic growth in Kano State.",

    // Tenders Section
    "tenders.title": "Recent Tenders",
    "tenders.description":
      "Latest procurement opportunities from Kano State Government",
    "tenders.view.all": "View All Tenders",
    "tenders.value": "Value",
    "tenders.deadline": "Deadline",
    "tenders.views": "views",
    "tenders.view.details": "View Details",
    "tenders.open": "Open",
    "tenders.closing.soon": "Closing Soon",

    // Categories
    "category.infrastructure": "Infrastructure",
    "category.healthcare": "Healthcare",
    "category.education": "Education",
    "category.technology": "Technology",

    // AI Section
    "ai.badge": "Powered by Artificial Intelligence",
    "ai.title": "AI-Driven Procurement Intelligence",
    "ai.description":
      "Leveraging advanced AI technologies to make procurement smarter, faster, and more transparent",
    "ai.matching.title": "Smart Tender Matching",
    "ai.fraud.title": "Fraud Detection & Risk Assessment",
    "ai.analytics.title": "Predictive Project Analytics",
    "ai.processing.title": "Automated Document Processing",
    "ai.dashboard": "AI Procurement Dashboard",
    "ai.live.analysis": "Live Analysis",
    "ai.insights": "CURRENT INSIGHTS",
    "ai.optimization": "Tender Optimization",
    "ai.performance": "Vendor Performance",
    "ai.risk.alert": "Risk Alert",
    "ai.explore": "Explore AI Features",

    // Success Stories
    "success.badge": "Success Stories",
    "success.title": "Transforming Lives Through Digital Procurement",
    "success.description":
      "Real stories from contractors and government agencies experiencing the benefits of our platform",
    "success.impact": "Platform Impact in Numbers",
    "success.measuring": "Measuring success through tangible results",

    // Live Feed
    "live.badge": "Live Feed",
    "live.title": "Real-Time Procurement Activity",
    "live.description":
      "Watch live as tenders are published, bids are submitted, and contracts are awarded across Kano State",
    "live.activity": "Live Activity",
    "live.today": "Today's Activity",
    "live.trending": "Trending Categories",

    // Contact Section
    "contact.title": "Need Help? We're Here for You",
    "contact.description":
      "Get expert support for all your procurement needs - from registration to contract management",
    "contact.phone": "Phone Support",
    "contact.phone.description": "Speak with our experts directly",
    "contact.email": "Email Support",
    "contact.email.description": "Get detailed help via email",
    "contact.chat": "Live Chat",
    "contact.chat.description": "Instant help and guidance",
    "contact.chat.start": "Start Chat Now",
    "contact.faq": "Frequently Asked Questions",

    // CTA Section
    "cta.title": "Ready to Start Bidding?",
    "cta.description":
      "Join thousands of registered vendors and access exclusive government procurement opportunities in Kano State.",
    "cta.register": "Register Now",
    "cta.guidelines": "Read Guidelines",
    "cta.policies": "Procurement Policies",

    // Footer
    "footer.description":
      "Kano State Government's official e-procurement portal. Streamlining government procurement processes through digital transformation for transparency and efficiency.",
    "footer.copyright": "© 2024 Kano State Government. All rights reserved.",
    "footer.quick.links": "Quick Links",
    "footer.government": "Government",
    "footer.browse.tenders": "Browse Tenders",
    "footer.company.registration": "Company Registration",
    "footer.bidding.guidelines": "Bidding Guidelines",
    "footer.contact.support": "Contact Support",
    "footer.kano.website": "Kano State Website",
    "footer.transparency": "Transparency Portal",
    "footer.procurement.policies": "Procurement Policies",
    "footer.annual.reports": "Annual Reports",

    // Common
    "common.online": "online",
    "common.hours.ago": "hours ago",
    "common.minutes.ago": "minutes ago",
    "common.days.ago": "days ago",
    "common.close": "Close",
    "common.download.pdf": "Download PDF",
    "common.loading": "Loading...",
    "common.error": "Error",
    "common.success": "Success",
    "common.cancel": "Cancel",
    "common.save": "Save",
    "common.edit": "Edit",
    "common.delete": "Delete",
    "common.view": "View",
    "common.search": "Search",
    "common.filter": "Filter",
    "common.sort": "Sort",
    "common.export": "Export",
    "common.import": "Import",
    "common.print": "Print",
    "common.share": "Share",
    "common.copy": "Copy",
    "common.paste": "Paste",
    "common.cut": "Cut",
    "common.undo": "Undo",
    "common.redo": "Redo",
    "common.select.all": "Select All",
  },
  ha: {
    // Header
    "header.title": "KanoProc",
    "header.subtitle": "Shirin Sayayyar Kayayyaki Ta Jihar Kano",
    "header.home": "Gida",
    "header.tenders": "Tayin Aiki",
    "header.about": "Game Da Mu",
    "header.login": "Shiga",
    "header.register": "Yi Rajista",

    // Hero Section
    "hero.badge": "Shirin Gwamnati",
    "hero.title": "Jihar Kano",
    "hero.title.highlight": "Sayayyar Kayayyaki",
    "hero.title.suffix": "Shiri",
    "hero.description":
      "Shirin sayayyar kayayyaki ta zamani da ta dace, mai inganci kuma mai gaskiya don haɗa damar sayayyar gwamnati da ƙwararrun 'yan kasuwa a duk faɗin Jihar Kano.",
    "hero.cta.register": "Yi Rajistar Kamfanin Ka",
    "hero.cta.browse": "Duba Tayin Aiki",
    "hero.verified": "Masu Sayayya Da Aka Tabbatar",
    "hero.secure": "Shiri Mai Tsaro",
    "hero.featured": "Tayin Aiki Na Musamman",
    "hero.value": "Darajar:",
    "hero.deadline": "Ranar Ƙarshe:",
    "hero.view.details": "Duba Cikakken Bayani",

    // News Section
    "news.badge": "Sabbin Labarai",
    "news.title": "Labarai & Sanarwa",
    "news.description":
      "Kasance a cikin labarin sabbin labarai na sayayya, sabunta manufofi, da haɓaka tsarin",
    "news.breaking": "SABON LABARI",
    "news.achievement": "NASARA",
    "news.update": "SABUNTAWA",
    "news.read.more": "Karanta Ƙari",
    "news.quick.actions": "Saurin Aiki",
    "news.watch.tutorial": "Kalli Koyarwa",
    "news.download.guidelines": "Sauke Jagora",
    "news.contact.support": "Tuntuɓi Taimako",
    "news.system.status": "Yanayin Tsarin",
    "news.platform.status": "Yanayin Shiri",
    "news.operational": "Yana Aiki",
    "news.server.uptime": "Lokacin Aiki",
    "news.active.users": "Masu Amfani",
    "news.response.time": "Lokacin Amsawa",
    "news.upcoming.events": "Abubuwan Da Suka Zo",

    // Stats
    "stats.active.tenders": "Tayin Aiki Masu Aiki",
    "stats.registered.companies": "Kamfanonin Da Aka Rajista",
    "stats.completed.projects": "Ayyukan Da Aka Gama",
    "stats.total.value": "Jimillar Darajar (₦)",

    // Features
    "features.title": "Me Ya Sa Za Ka Zaɓi KanoProc?",
    "features.description":
      "An ƙera shirin mu don sa sayayyar kayayyaki ta zama mai adalci, inganci, da gaskiya ga duka hukumomin gwamnati da masu sayayya.",
    "features.transparent.title": "Tsari Mai Gaskiya",
    "features.transparent.description":
      "Buɗaɗɗen tsarin sayayya mai gaskiya tare da cikakken rajistan abubuwan da aka yi da ɗaukar alhakin.",
    "features.digital.title": "Na Farko Na Dijital",
    "features.digital.description":
      "Cikakken tsarin sayayyar dijital da ya rage takarda da ƙara inganci.",
    "features.fair.title": "Gasa Mai Adalci",
    "features.fair.description":
      "Daidai damar ga duk ƙwararrun masu sayayya ta hanyar daidaitattun matakai.",
    "features.growth.title": "Mai Mayar Da Hankali Ga Ci Gaba",
    "features.growth.description":
      "Tallafawa kasuwancin gida da ci gaban tattalin arziki a Jihar Kano.",

    // Tenders Section
    "tenders.title": "Sabbin Tayin Aiki",
    "tenders.description": "Sabbin damar sayayya daga Gwamnatin Jihar Kano",
    "tenders.view.all": "Duba Duk Tayin Aiki",
    "tenders.value": "Daraja",
    "tenders.deadline": "Ranar Ƙarshe",
    "tenders.views": "kallo",
    "tenders.view.details": "Duba Cikakken Bayani",
    "tenders.open": "A Buɗe",
    "tenders.closing.soon": "Yana Rufewa Nan Ba Da Daɗewa Ba",

    // Categories
    "category.infrastructure": "Ababen More Rayuwa",
    "category.healthcare": "Kiwon Lafiya",
    "category.education": "Ilimi",
    "category.technology": "Fasaha",

    // AI Section
    "ai.badge": "Ana Sarrafa Ta Da Hankali Na Wucin Gadi",
    "ai.title": "Hankalin Sayayyar Kayayyaki Na AI",
    "ai.description":
      "Amfani da ci-gaban fasahar AI don sa sayayya ta zama mai hankali, sauri, da gaskiya",
    "ai.matching.title": "Daidaita Tayin Aiki Da Hankali",
    "ai.fraud.title": "Gano Damewa & Tantance Hadari",
    "ai.analytics.title": "Binciken Ayyukan Da Suka Gabata",
    "ai.processing.title": "Sarrafa Takardun Kai Tsaye",
    "ai.dashboard": "Dashboard na AI Sayayya",
    "ai.live.analysis": "Bincike Mai Rai",
    "ai.insights": "BAYANAN YANZU",
    "ai.optimization": "Haɓaka Tayin Aiki",
    "ai.performance": "Aikin Masu Sayayya",
    "ai.risk.alert": "Faɗakarwar Hadari",
    "ai.explore": "Bincika Abubuwan AI",

    // Success Stories
    "success.badge": "Labarun Nasara",
    "success.title": "Canza Rayuwa Ta Hanyar Sayayyar Dijital",
    "success.description":
      "Gaskiyar labarai daga masu gini da hukumomin gwamnati da suke jin fa'idar shirin mu",
    "success.impact": "Tasirin Shiri A Lambobi",
    "success.measuring": "Auna nasara ta hanyar sakamako masu gaskiya",

    // Live Feed
    "live.badge": "Cibiyar Labarai Mai Rai",
    "live.title": "Ayyukan Sayayya Na Yanzu",
    "live.description":
      "Kalli kai tsaye yayin da ake buga tayin aiki, yin takaddun sayayya, da ba da kwangilolit a Jihar Kano",
    "live.activity": "Ayyukan Mai Rai",
    "live.today": "Ayyukan Yau",
    "live.trending": "Nau'ikan Da Suka Fi Shahara",

    // Contact Section
    "contact.title": "Kana Buƙatar Taimako? Muna Nan Don Ka",
    "contact.description":
      "Sami ƙwararren taimako don duk buƙatun sayayyan ka - daga rajista zuwa sarrafa kwangila",
    "contact.phone": "Taimakon Wayar",
    "contact.phone.description": "Yi magana da ƙwararrun mu kai tsaye",
    "contact.email": "Taimakon Imel",
    "contact.email.description": "Sami cikakken taimako ta hanyar imel",
    "contact.chat": "Tattaunawa Mai Rai",
    "chat.description": "Taimako na take da jagora",
    "contact.chat.start": "Fara Tattaunawa Yanzu",
    "contact.faq": "Tambayoyin Da Ake Yawan Yi",

    // CTA Section
    "cta.title": "A Shirye Ka Don Fara Tayin Kuɗi?",
    "cta.description":
      "Shiga dubban masu sayayyan da aka rajista kuma samun damar sayayyar gwamnati na musamman a Jihar Kano.",
    "cta.register": "Yi Rajista Yanzu",
    "cta.guidelines": "Karanta Jagora",
    "cta.policies": "Manufofin Sayayya",

    // Footer
    "footer.description":
      "Shirin sayayyar e-kayayyaki na hukumar Jihar Kano. Sauƙaƙa tsarin sayayyar gwamnati ta hanyar canjin dijital don gaskiya da inganci.",
    "footer.copyright": "© 2024 Gwamnatin Jihar Kano. Duk haƙƙoƙin an kebe.",
    "footer.quick.links": "Hanyoyin Sauri",
    "footer.government": "Gwamnati",
    "footer.browse.tenders": "Duba Tayin Aiki",
    "footer.company.registration": "Rajistar Kamfani",
    "footer.bidding.guidelines": "Jagoran Tayin Kuɗi",
    "footer.contact.support": "Tuntuɓi Taimako",
    "footer.kano.website": "Shafin Jihar Kano",
    "footer.transparency": "Shirin Gaskiya",
    "footer.procurement.policies": "Manufofin Sayayya",
    "footer.annual.reports": "Rahotannin Shekara",

    // Common
    "common.online": "kan layi",
    "common.hours.ago": "sa'o'i da suka wuce",
    "common.minutes.ago": "mintoci da suka wuce",
    "common.days.ago": "kwanaki da suka wuce",
    "common.close": "Rufe",
    "common.download.pdf": "Sauke PDF",
    "common.loading": "Ana Loda...",
    "common.error": "Kuskure",
    "common.success": "Nasara",
    "common.cancel": "Soke",
    "common.save": "Ajiye",
    "common.edit": "Gyara",
    "common.delete": "Share",
    "common.view": "Duba",
    "common.search": "Bincike",
    "common.filter": "Tace",
    "common.sort": "Jera",
    "common.export": "Fitar",
    "common.import": "Shigo",
    "common.print": "Buga",
    "common.share": "Raba",
    "common.copy": "Kwafi",
    "common.paste": "Manna",
    "common.cut": "Yanke",
    "common.undo": "Mayar",
    "common.redo": "Sake Yin",
    "common.select.all": "Zaɓi Duka",
  },
};

export const LanguageProvider: React.FC<LanguageProviderProps> = ({
  children,
}) => {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string): string => {
    return translations[language]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
