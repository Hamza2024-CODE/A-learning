import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Locale = 'ar' | 'fr';

interface LanguageContextType {
    locale: Locale;
    setLocale: (loc: Locale) => void;
    toggleLocale: () => void;
    t: (key: string, fallback?: string) => string;
    l: (arText: string, frText: string) => string;
    isRtl: boolean;
    isFr: boolean;
}

export const dotTranslations: Record<'ar' | 'fr', Record<string, string>> = {
    ar: {
        'platform.title': 'المنظومة الوطنية لمتابعة متربصي دولة النيجر',
        'ministry.name': 'وزارة التكوين والتعليم المهنيين',
        'country.algeria': 'الجمهورية الجزائرية الديمقراطية الشعبية',
        'country.niger': 'جمهورية النيجر',
        
        // Navigation
        'nav.home': 'الرئيسية',
        'nav.services': 'خدمات المنظومة',
        'nav.indicators': 'المؤشرات الرقمية',
        'nav.guide': 'دليل الشراكة',
        'nav.registrationsOpen': 'التسجيلات مفتوحة ومؤمنة',
        'nav.dashboard': 'لوحة القيادة',
        'nav.login': 'تسجيل الدخول',
        'nav.exams': 'الامتحانات والتقييم',
        
        // Buttons
        'btn.exploreServices': 'استكشاف الخدمات',
        'btn.enterSystem': 'تسجيل الدخول للمنظومة',
        'btn.accessAccount': 'الدخول إلى الحساب الرسمي',
        'btn.login': 'تسجيل الدخول',
        'btn.loggingIn': 'جاري التحقق والدخول...',
        'btn.viewAll': 'عرض الكل',
        
        // Roles
        'role.superAdmin': 'مدير عام المنظومة (وزاري)',
        'role.ministryAdmin': 'مسؤول مركزي بالوزارة',
        'role.directorateAdmin': 'مدير ولائي للتكوين المهني',
        'role.institutionAdmin': 'مدير مؤسسة / معهد تكويني',
        'role.trainee': 'متربص دولي (دولة النيجر)',
        'status.certified': 'معتمد ومؤكد رسمياً',

        // Login
        'login.headTitle': 'تسجيل الدخول الموحد',
        'login.instruction': 'يرجى إدخال بيانات الاعتماد الخاصة بحسابك المؤسساتي',
        'login.username': 'اسم المستخدم أو البريد الإلكتروني',
        'login.usernamePlaceholder': 'أدخل اسم المستخدم...',
        'login.password': 'كلمة المرور',
        'login.passwordPlaceholder': '••••••••',
        'login.remember': 'تذكر بيانات الدخول',
        'login.demoRoles': 'حسابات تجريبية سريعة للاختبار والتحقق',

        // Welcome Hero & Sections
        'welcome.headTitle': 'المنظومة الوطنية لمتابعة متربصي دولة النيجر — الجزائر',
        'welcome.republicTag': 'برنامج التعاون الإفريقي — الجزائر & النيجر',
        'welcome.heroTitle1': 'المنظومة الرقمية الوطنية',
        'welcome.heroTitle2': 'لمتابعة وتقييم متربصي',
        'welcome.heroTitle3': 'دولة النيجر الشقيقة',
        'welcome.heroSubtitle': 'البوابة السيادية المعتمدة رسمياً لتسجيل المتربصين، المصادقة القانونية الإلزامية للمؤسسات التكوينية، وتوليد بطاقات المتابعة برمز QR، مع فضاء متكامل للاختبارات التقييمية الإلكترونية المؤتمتة.',
        
        // Welcome Stats
        'welcome.statsTag': 'المؤشرات الرقمية للمنظومة',
        'welcome.statsTitle': 'أرقام وإحصائيات التعاون التكويني الميداني',
        'welcome.statsSubtitle': 'بيانات وإحصائيات حية تعكس عمق الشراكة الاستراتيجية والتكامل التكويني',
        'welcome.statWilayas': '58 ولاية جزائرية',
        'welcome.statWilayasSub': 'تغطية جغرافية شاملة لمراكز التكوين',
        'welcome.statInstitutes': '+1,200 معهد ومؤسسة',
        'welcome.statInstitutesSub': 'شبكة وطنية متكاملة ومؤهلة للاستقبال',
        'welcome.statCertified': '100% متابعة معتمدة',
        'welcome.statCertifiedSub': 'ربط بيداغوجي وتوثيق رقمي فوري',
        'welcome.statExams': 'امتحانات رقمية مؤتمتة',
        'welcome.statExamsSub': 'تقييم كفاءات مستمر وبنك أسئلة وطني',

        // Welcome Features
        'welcome.featuresTag': 'خدمات ومزايا المنظومة',
        'welcome.featuresTitle': 'بنية رقمية متكاملة للمتابعة البيداغوجية والإدارية',
        'welcome.feature1Title': 'التسجيل والاعتماد الفوري',
        'welcome.feature1Desc': 'تسجيل رقمي موحد مع مطابقة جواز السفر وإصدار وصل التسجيل الرسمي الفوري المزود برمز QR للتحقق.',
        'welcome.feature1Tag': 'تسجيل مؤمن',
        'welcome.feature2Title': 'بطاقة الهوية المهنية الذكية',
        'welcome.feature2Desc': 'إصدار بطاقات بيومترية رقمية موحدة للوجهين الأمامي والخلفي مع باركود أمان للتنقل والتكوين.',
        'welcome.feature2Tag': 'بطاقة بيومترية',
        'welcome.feature3Title': 'فضاء الامتحانات والتقييم',
        'welcome.feature3Desc': 'إجراء الاختبارات والتقييمات الدورية إلكترونياً مع التصحيح التلقائي واحتساب معدلات التحصيل بدقة.',
        'welcome.feature3Tag': 'تقييم رقمي',
        'welcome.feature4Title': 'المؤشرات والتقارير الوزارية',
        'welcome.feature4Desc': 'لوحات قيادة إحصائية متقدمة وتصدير فوري للتقارير السنوية الرسمية المعتمدة لتقديمها للجهات الدبلوماسية.',
        'welcome.feature4Tag': 'تقارير رسمية',

        // Welcome CTA & Footer
        'welcome.ctaTag': 'بوابة الدخول الرسمية',
        'welcome.ctaTitle': 'جاهزون لتعزيز التكامل والتعاون الإفريقي',
        'welcome.ctaDesc': 'سجل دخولك الآن للوصول إلى لوحة القيادة وإدارة المتربصين والتقييمات بكل سلاسة وأمان.',
        'welcome.footerAbout': 'المنظومة الرقمية الوطنية الموحدة لإدارة ومتابعة وتقييم المسار التكويني للمتربصين الدوليين من دولة النيجر الشقيقة، بإشراف وتأطير قطاع التكوين المهني الجزائري في إطار معايير الجودة والسيادة الرقمية.',
        'welcome.footerNavTitle': 'روابط المنظومة',
        'welcome.footerContactTitle': 'التواصل الرسمي',
        'welcome.footerAddress': 'الجزائر العاصمة، حي بن عكنون — وزارة التكوين والتعليم المهنيين',
        'welcome.footerPortal': 'بوابة الجمهورية الرسمية',
        'welcome.footerRights': 'جميع الحقوق محفوظة © ' + new Date().getFullYear() + ' — الجمهورية الجزائرية الديمقراطية الشعبية | وزارة التكوين والتعليم المهنيين',
        'welcome.footerPrivacy': 'سياسة الخصوصية',
        'welcome.footerSecurity': 'ميثاق الأمان الرقمي',
        'welcome.footerGovernance': 'الحوكمة والشفافية',

        // Admin Dashboard
        'admin.headTitle': 'لوحة القيادة المركزية — الإدارة العامة',
        'admin.badge': 'النظام المركزي لإدارة ومتابعة متربصي دولة النيجر',
        'admin.welcome': 'مرحباً بك',
        'admin.heroDesc': 'لوحة المراقبة المركزية الشاملة لجميع عمليات التسجيل، التوجيه البيداغوجي، الامتحانات والأنشطة الإدارية.',
        'admin.searchPlaceholder': 'بحث سريع في السجلات والنشاطات...',
        'admin.quickTrainees': 'سجل المتربصين',
        'admin.quickAnalytics': 'المؤشرات والتقارير',
        'admin.quickExams': 'الامتحانات',
        'admin.quickAnnualReport': 'التقرير السنوي',
        'admin.statWilayas': 'الولايات المستقبلة',
        'admin.statWilayasSub': 'تغطية عبر كامل التراب الوطني',
        'admin.statInstitutes': 'المؤسسات التكوينية',
        'admin.statInstitutesSub': 'معاهد ومراكز تكوين معتمدة',
        'admin.statTrainees': 'المتربصون المسجلون',
        'admin.statTraineesSub': 'إجمالي المسجلين بالنظام',
        'admin.statUsers': 'مستخدمو المنظومة',
        'admin.statUsersSub': 'حسابات نشطة ومفعلة',
        'admin.statCertified': 'نسبة المصادقة والاعتماد',
        'admin.statCertifiedSub': 'ملفات معتمدة رسمياً',
        'admin.recentActivity': 'سجل العمليات والنشاطات الإدارية الأخيرة',
        'admin.recentActivitySub': 'تتبع فوري ومباشر لجميع العمليات والولوج على مستوى المنظومة',
        'admin.auditTitle': 'سجل النشاطات الإدارية',
        'admin.auditSub': 'تتبع فوري لجميع العمليات على مستوى المنظومة',
        'admin.colOperation': 'العملية / الإجراء',
        'admin.colUser': 'المستخدم المسؤول',
        'admin.colDetails': 'التفاصيل والبيان',
        'admin.colIp': 'عنوان IP',
        'admin.colDate': 'التوقيت',
        'admin.colAction': 'الإجراء',
        'admin.recentTraineesTitle': 'أحدث المتربصين المسجلين في المنظومة',
        'admin.recentTrainees': 'أحدث المتربصين المسجلين',
        'admin.recentTraineesSub': 'آخر المسجلين المضافين عبر المعاهد والمؤسسات التكوينية',
        'admin.colTrainee': 'المتربص',
        'admin.colPassport': 'جواز السفر',
        'admin.colInstitute': 'المؤسسة والولاية',
        'admin.colStatus': 'الحالة',
        'admin.calendarTitle': 'الرزنامة البيداغوجية والنشاطات',
        'admin.calendarSub': 'متابعة المواعيد والجلسات التكوينية',
        'admin.topWilayasTitle': 'الولايات الأكثر استيعاباً للمتربصين',
        'admin.securityTitle': 'جاهزية البنية الرقمية السيادية',
        'admin.securityNetwork': 'الربط الشبكي المركزي',
        'admin.securityNetworkActive': 'متصل ونشط 100%',
        'admin.securityEncryption': 'التشفير والحماية',
        'admin.securityEncryptionStandard': 'معايير أمان معتمدة (AES-256)',
    },
    fr: {
        'platform.title': 'Système National de Suivi des Stagiaires de la République du Niger',
        'ministry.name': 'Ministère de la Formation et de l\'Enseignement Professionnels',
        'country.algeria': 'République Algérienne Démocratique et Populaire',
        'country.niger': 'République du Niger',

        // Navigation
        'nav.home': 'Accueil',
        'nav.services': 'Services du Système',
        'nav.indicators': 'Indicateurs Numériques',
        'nav.guide': 'Guide de Coopération',
        'nav.registrationsOpen': 'Inscriptions Ouvertes & Sécurisées',
        'nav.dashboard': 'Tableau de Bord',
        'nav.login': 'Connexion',
        'nav.exams': 'Examens & Évaluations',

        // Buttons
        'btn.exploreServices': 'Explorer les Services',
        'btn.enterSystem': 'Accéder à la Plateforme',
        'btn.accessAccount': 'Accéder au Compte Officiel',
        'btn.login': 'Se Connecter',
        'btn.loggingIn': 'Connexion en cours...',
        'btn.viewAll': 'Voir Tout',

        // Roles
        'role.superAdmin': 'Directeur Général du Système (Ministériel)',
        'role.ministryAdmin': 'Responsable Central au Ministère',
        'role.directorateAdmin': 'Directeur de Wilaya de la Formation Professionnelle',
        'role.institutionAdmin': 'Directeur d\'Établissement / Institut de Formation',
        'role.trainee': 'Stagiaire International (République du Niger)',
        'status.certified': 'Homologué & Certifié Officiellement',

        // Login
        'login.headTitle': 'Connexion Unifiée',
        'login.instruction': 'Veuillez saisir vos identifiants institutionnels officiels',
        'login.username': 'Identifiant ou Adresse Email',
        'login.usernamePlaceholder': 'Saisissez votre identifiant...',
        'login.password': 'Mot de Passe',
        'login.passwordPlaceholder': '••••••••',
        'login.remember': 'Se souvenir de moi',
        'login.demoRoles': 'Comptes de démonstration rapide pour test',

        // Welcome Hero & Sections
        'welcome.headTitle': 'Système National de Suivi des Stagiaires du Niger — Algérie',
        'welcome.republicTag': 'Programme de Coopération Africaine — Algérie & Niger',
        'welcome.heroTitle1': 'Système Numérique National',
        'welcome.heroTitle2': 'de Suivi & d\'Évaluation des Stagiaires de la',
        'welcome.heroTitle3': 'République du Niger Frère',
        'welcome.heroSubtitle': 'Portail régalien homologué pour l\'inscription des stagiaires, la validation légale par les établissements et la délivrance des cartes sécurisées avec QR code et examens numériques.',

        // Welcome Stats
        'welcome.statsTag': 'Indicateurs Numériques',
        'welcome.statsTitle': 'Chiffres Clés de la Coopération Bilatérale',
        'welcome.statsSubtitle': 'Statistiques en direct illustrant la profondeur du partenariat stratégique et technique',
        'welcome.statWilayas': '58 Wilayas Algériennes',
        'welcome.statWilayasSub': 'Couverture territoriale totale des centres de formation',
        'welcome.statInstitutes': '+1 200 Instituts & Centres',
        'welcome.statInstitutesSub': 'Réseau national d\'accueil certifié et habilité',
        'welcome.statCertified': '100% Suivi Homologué',
        'welcome.statCertifiedSub': 'Suivi pédagogique et traçabilité numérique immédiate',
        'welcome.statExams': 'Examens Numériques Automatisés',
        'welcome.statExamsSub': 'Évaluation continue des compétences et banque de questions',

        // Welcome Features
        'welcome.featuresTag': 'Services & Fonctionnalités',
        'welcome.featuresTitle': 'Infrastructure Numérique Complète de Suivi Pédagogique et Administratif',
        'welcome.feature1Title': 'Inscription & Homologation Immédiate',
        'welcome.feature1Desc': 'Saisie unifiée avec conformité passeport et émission instantanée du récépissé officiel doté d\'un code QR sécurisé.',
        'welcome.feature1Tag': 'Inscription Sécurisée',
        'welcome.feature2Title': 'Carte d\'Identité Professionnelle Intelligente',
        'welcome.feature2Desc': 'Émission de cartes biométriques recto-verso avec code-barres de sécurité pour la mobilité et la formation.',
        'welcome.feature2Tag': 'Carte Biométrique',
        'welcome.feature3Title': 'Espace Examens & Évaluations',
        'welcome.feature3Desc': 'Passage des évaluations périodiques en ligne avec correction automatique et calcul précis des moyennes.',
        'welcome.feature3Tag': 'Évaluation Numérique',
        'welcome.feature4Title': 'Indicateurs & Rapports Ministériels',
        'welcome.feature4Desc': 'Tableaux de bord analytiques avancés et export instantané des rapports annuels officiels pour les délégations.',
        'welcome.feature4Tag': 'Rapports Officiels',

        // Welcome CTA & Footer
        'welcome.ctaTag': 'Portail Officiel d\'Accès',
        'welcome.ctaTitle': 'Prêts à Renforcer l\'Intégration et la Coopération Africaine',
        'welcome.ctaDesc': 'Connectez-vous pour accéder au tableau de bord, gérer les stagiaires et superviser les évaluations en toute sécurité.',
        'welcome.footerAbout': 'Système numérique national unifié de gestion, de suivi et d\'évaluation du parcours des stagiaires internationaux de la République du Niger, sous la tutelle de la formation professionnelle algérienne selon les standards internationaux de qualité et de souveraineté numérique.',
        'welcome.footerNavTitle': 'Navigation Rapide',
        'welcome.footerContactTitle': 'Contact Officiel',
        'welcome.footerAddress': 'Alger, Ben Aknoun — Ministère de la Formation et de l\'Enseignement Professionnels',
        'welcome.footerPortal': 'Portail Officiel de la République',
        'welcome.footerRights': 'Tous droits réservés © ' + new Date().getFullYear() + ' — République Algérienne Démocratique et Populaire | Ministère de la Formation et de l\'Enseignement Professionnels',
        'welcome.footerPrivacy': 'Politique de Confidentialité',
        'welcome.footerSecurity': 'Charte de Sécurité Numérique',
        'welcome.footerGovernance': 'Gouvernance & Transparence',

        // Admin Dashboard
        'admin.headTitle': 'Tableau de Bord Central — Direction Générale',
        'admin.badge': 'Système Central de Suivi des Stagiaires de la République du Niger',
        'admin.welcome': 'Bienvenue',
        'admin.heroDesc': 'Supervision centrale et globale de toutes les opérations d\'inscription, d\'affectation pédagogique, d\'examens et d\'activités administratives.',
        'admin.searchPlaceholder': 'Recherche rapide dans les registres et activités...',
        'admin.quickTrainees': 'Registre des Stagiaires',
        'admin.quickAnalytics': 'Statistiques & Rapports',
        'admin.quickExams': 'Examens',
        'admin.quickAnnualReport': 'Rapport Annuel',
        'admin.statWilayas': 'Wilayas d\'Accueil',
        'admin.statWilayasSub': 'Couverture sur l\'ensemble du territoire national',
        'admin.statInstitutes': 'Établissements Formateurs',
        'admin.statInstitutesSub': 'Instituts et centres de formation agréés',
        'admin.statTrainees': 'Stagiaires Inscrits',
        'admin.statTraineesSub': 'Total des inscrits dans le système',
        'admin.statUsers': 'Utilisateurs Actifs',
        'admin.statUsersSub': 'Comptes opérationnels et habilités',
        'admin.statCertified': 'Taux d\'Homologation',
        'admin.statCertifiedSub': 'Dossiers officiellement validés',
        'admin.recentActivity': 'Historique Récent des Activités & Opérations',
        'admin.recentActivitySub': 'Traçabilité en temps réel des accès et des actions sur la plateforme',
        'admin.auditTitle': 'Journal d\'Audit Administratif',
        'admin.auditSub': 'Traçabilité en temps réel de toutes les opérations',
        'admin.colOperation': 'Opération / Action',
        'admin.colUser': 'Utilisateur Responsable',
        'admin.colDetails': 'Détails & Description',
        'admin.colIp': 'Adresse IP',
        'admin.colDate': 'Horodatage',
        'admin.colAction': 'Action',
        'admin.recentTraineesTitle': 'Derniers Stagiaires Inscrits',
        'admin.recentTrainees': 'Derniers Stagiaires Inscrits',
        'admin.recentTraineesSub': 'Récemment ajoutés via les instituts de formation',
        'admin.colTrainee': 'Stagiaire',
        'admin.colPassport': 'N° Passeport',
        'admin.colInstitute': 'Établissement & Wilaya',
        'admin.colStatus': 'Statut',
        'admin.calendarTitle': 'Calendrier Pédagogique & Événements',
        'admin.calendarSub': 'Suivi des sessions et des échéances de formation',
        'admin.topWilayasTitle': 'Wilayas Accueillant le Plus d\'Établissements',
        'admin.securityTitle': 'Disponibilité de l\'Infrastructure Numérique Souveraine',
        'admin.securityNetwork': 'Connexion Réseau Centrale',
        'admin.securityNetworkActive': 'Connecté & Opérationnel 100%',
        'admin.securityEncryption': 'Chiffrement & Protection',
        'admin.securityEncryptionStandard': 'Standards de Sécurité Certifiés (AES-256)',
    }
};

export const arToFrDictionary: Record<string, string> = {
    "الجمهورية الجزائرية الديمقراطية الشعبية": "République Algérienne Démocratique et Populaire",
    "جمهورية النيجر": "République du Niger",
    "دولة النيجر": "République du Niger",
    "دولة النيجر الشقيقة": "République du Niger Frère",
    "وزارة التكوين والتعليم المهنيين": "Ministère de la Formation et de l'Enseignement Professionnels",
    "المنظومة الوطنية لمتابعة متربصي دولة النيجر": "Système National de Suivi des Stagiaires du Niger",
    "المنظومة الرقمية الوطنية لمتابعة وتقييم متربصي دولة النيجر الشقيقة": "Système Numérique National de Suivi & d'Évaluation des Stagiaires du Niger",
    "السجل الوطني الموحد لمتربصي دولة النيجر": "Registre National Unifié des Stagiaires du Niger",
    "السجل الوطني الرسمي لمتربصي دولة النيجر": "Registre National Officiel des Stagiaires du Niger",
    "برنامج الشراكة والتعاون الإفريقي — جمهورية النيجر": "Programme de Partenariat & Coopération Africaine — République du Niger",
    "برنامج التبادل التكويني الجزائري — النيجيري": "Programme de Coopération Algéro-Nigérien",
    "تكوين مهني نوعي ومتابعة بيداغوجية موحدة ومعتمدة رسمياً": "Formation professionnelle de haute qualité et suivi certifié",
    "لوحة القيادة": "Tableau de Bord",
    "لوحة التحكم": "Tableau de Bord",
    "لوحة القيادة المركزية": "Tableau de Bord Central",
    "سجل المتربصين": "Registre des Stagiaires",
    "المتربصون": "Stagiaires",
    "المتربصين": "Stagiaires",
    "تسجيل متربص جديد": "Nouvelle Inscription",
    "تسجيل": "Inscription",
    "الامتحانات والتقييم": "Examens & Évaluations",
    "الامتحانات": "Examens",
    "فضاء الامتحانات": "Espace Examens",
    "المؤشرات والتقارير": "Analytique & Statistiques",
    "المؤشرات التحليلية": "Indicateurs Analytiques",
    "المؤشرات": "Indicateurs",
    "المؤشرات الرقمية": "Indicateurs Numériques",
    "التقرير الوزاري السنوي": "Rapport Annuel Ministériel",
    "التقرير السنوي الرسمي": "Rapport Annuel Officiel",
    "التقرير السنوي": "Rapport Annuel",
    "إدارة المستخدمين": "Gestion des Utilisateurs",
    "المستخدمين": "Utilisateurs",
    "بطاقة الهوية المهنية": "Carte Professionnelle",
    "بطاقة المتربص الدولي": "Carte Stagiaire International",
    "بطاقة المتربص": "Carte de Stagiaire",
    "بطاقة الطالب": "Carte d'Étudiant",
    "بطاقة الإدارة": "Carte d'Administration",
    "الملف الشخصي": "Profil Utilisateur",
    "حسابي": "Mon Compte",
    "تسجيل الخروج": "Déconnexion",
    "تسجيل الدخول": "Connexion",
    "الرئيسية": "Accueil",
    "خدمات المنظومة": "Services du Système",
    "دليل المشاركة والتعاون": "Guide de Partenariat",
    "التسجيلات مفتوحة ومؤمنة": "Inscriptions Ouvertes & Sécurisées",
    "التسجيلات مفتوحة": "Inscriptions Ouvertes",
    "جلسة عمل مؤمنة": "Session Sécurisée",
    "تصدير إكسل (XLSX)": "Exporter Excel (XLSX)",
    "تصدير بيانات (CSV)": "Exporter Données (CSV)",
    "تصدير إكسل": "Exporter Excel",
    "تصدير بيانات": "Exporter Données",
    "تصدير النتائج (Excel)": "Exporter les Résultats (Excel)",
    "تصدير التوزيع (Excel)": "Exporter la Répartition (Excel)",
    "طباعة التقرير": "Imprimer le Rapport",
    "تحميل التقرير (PDF)": "Télécharger le Rapport (PDF)",
    "طباعة": "Imprimer",
    "طباعة البطاقة": "Imprimer la Carte",
    "تحميل البطاقة": "Télécharger la Carte",
    "طباعة وصل QR": "Imprimer Récépissé QR",
    "تصفية النتائج": "Filtrer les résultats",
    "تصفية": "Filtrer",
    "مسح التصفية": "Réinitialiser",
    "إلغاء التصفية": "Réinitialiser les filtres",
    "إعادة ضبط": "Réinitialiser",
    "بحث": "Rechercher",
    "بحث سريع...": "Recherche rapide...",
    "حفظ البيانات": "Enregistrer",
    "حفظ": "Enregistrer",
    "إلغاء": "Annuler",
    "عرض الكل": "Voir Tout",
    "معاينة التفاصيل": "Voir Détails",
    "معاينة": "Aperçu",
    "تعديل": "Modifier",
    "حذف": "Supprimer",
    "إضافة": "Ajouter",
    "إغلاق": "Fermer",
    "رجوع": "Retour",
    "السابق": "Précédent",
    "التالي": "Suivant",
    "استكشاف الخدمات": "Explorer les Services",
    "الدخول إلى الحساب": "Accéder au Compte",
    "الدخول للمنظومة": "Accéder à la Plateforme",
    "استمارة التسجيل والاعتماد الرسمي": "Formulaire d'Inscription & Homologation",
    "تسجيل متربص نيجيري جديد": "Inscription d'un Nouveau Stagiaire Nigérien",
    "البيانات الشخصية وهوية السفر": "Informations Personnelles & Pièces de Voyage",
    "الاسم الشخصي": "Prénom",
    "اللقب العائلي": "Nom de famille",
    "رقم جواز السفر": "Numéro de Passeport",
    "جواز السفر": "Passeport",
    "الجنس": "Genre",
    "ذكر": "Masculin",
    "أنثى": "Féminin",
    "تاريخ الميلاد": "Date de Naissance",
    "مكان الميلاد": "Lieu de Naissance",
    "التوجيه البيداغوجي والمؤسسة التكوينية": "Affectation Pédagogique & Établissement",
    "ولاية التكوين": "Wilaya de Formation",
    "الولاية المستقبلة": "Wilaya d'Accueil",
    "اختر ولاية التكوين": "Sélectionner la wilaya de formation",
    "المؤسسة التكوينية": "Établissement de Formation",
    "المؤسسة أو المعهد التكويني": "Établissement ou Institut de Formation",
    "اختر المؤسسة التكوينية": "Sélectionner l'établissement",
    "التخصص والشعبة التكوينية": "Filière & Spécialité Professionnelle",
    "الشعبة والتخصص": "Filière & Spécialité",
    "التخصص / الشعبة المهنية": "Spécialité / Filière Professionnelle",
    "اختر التخصص والشعبة": "Sélectionner la filière / spécialité",
    "اختر التخصص التكويني": "Sélectionner la spécialité",
    "الصورة الشخصية والوثائق الرقمية": "Photo d'Identité & Documents Numériques",
    "تأكيد التسجيل وإصدار الوصل": "Confirmer l'Inscription & Émettre le Récépissé",
    "المنظومة الوطنية للتقييم البيداغوجي وإدارة الامتحانات والنقاط": "Système National d'Évaluation Pédagogique & Gestion des Notes",
    "الامتحانات والتقييمات الرقمية": "Examens & Évaluations Numériques",
    "بنك الأسئلة والامتحانات": "Banque de Questions & Examens",
    "إضافة امتحان جديد": "Créer un Nouvel Examen",
    "بنك الأسئلة": "Banque de Questions",
    "المحاولات والنتائج": "Tentatives & Résultats",
    "الامتحانات المتاحة": "Examens Disponibles",
    "الامتحانات المنجزة": "Examens Complétés",
    "متوسط النتائج": "Moyenne Générale",
    "نسبة النجاح": "Taux de Réussite",
    "نسبة النجاح العامة": "Taux Global de Réussite",
    "عنوان الامتحان": "Titre de l'Examen",
    "المدة الزمنية (بالدقائق)": "Durée (en minutes)",
    "العلامة الكاملة": "Note Maximale",
    "علامة النجاح": "Note d'Admission",
    "عدد الأسئلة": "Nombre de Questions",
    "حالة الامتحان": "Statut de l'Examen",
    "مفعل": "Activé",
    "معطل": "Désactivé",
    "بدء الامتحان": "Démarrer l'Examen",
    "إجراء الامتحان": "Passer l'Examen",
    "عرض النتيجة": "Voir le Résultat",
    "تفاصيل المحاولة": "Détails de la Tentative",
    "سجل المحاولات": "Historique des Tentatives",
    "المتربص الممتحن": "Stagiaire Évalué",
    "النقاط المحصل عليها": "Note Obtenue",
    "النتيجة": "Résultat",
    "تاريخ الإجراء": "Date de Session",
    "ناجح ومؤهل": "Admis & Qualifié",
    "يتطلب إعادة": "Ajourné (Rattrapage)",
    "السؤال": "Question",
    "الخيار أ": "Option A",
    "الخيار ب": "Option B",
    "الخيار ج": "Option C",
    "الخيار د": "Option D",
    "الخيار الصحيح": "Bonne Réponse",
    "النقاط": "Points",
    "حفظ السؤال": "Enregistrer la Question",
    "لوحة المؤشرات والتحليلات الإحصائية المتقدمة": "Tableau de Bord des Indicateurs & Statistiques Avancées",
    "المؤشرات التحليلية للأفواج التكوينية": "Indicateurs Analytiques des Promotions",
    "توزيع المتربصين حسب الولايات": "Répartition des Stagiaires par Wilaya",
    "توزيع المتربصين حسب التخصصات": "Répartition par Filière / Spécialité",
    "التوزيع حسب الجنس": "Répartition par Genre",
    "ذكور": "Hommes",
    "إناث": "Femmes",
    "توقعات التخرج السنوية": "Projections Annuelles de Diplômés",
    "معدل التحصيل العام": "Taux Global de Progression",
    "الولايات الأكثر استيعاباً": "Top Wilayas d'Accueil",
    "التخصصات الأكثر طلباً": "Filières les Plus Sollicitées",
    "عدد المتربصين": "Nombre de Stagiaires",
    "النسبة المئوية": "Pourcentage",
    "كود الولاية": "Code Wilaya",
    "اسم الولاية": "Nom de la Wilaya",
    "إدارة مستخدمي المنظومة والصلاحيات": "Gestion des Utilisateurs du Système & Droits d'Accès",
    "إضافة مستخدم جديد": "Nouvel Utilisateur",
    "تعديل بيانات المستخدم": "Modifier l'Utilisateur",
    "اسم المستخدم": "Identifiant / Utilisateur",
    "البريد الإلكتروني": "Adresse Email",
    "الدور والصلاحية": "Rôle & Habilitation",
    "المؤسسة / الولاية": "Établissement / Wilaya",
    "تاريخ الإنشاء": "Date de Création",
    "تعطيل الحساب": "Désactiver le Compte",
    "تفعيل الحساب": "Activer le Compte",
    "إعادة تعيين كلمة المرور": "Réinitialiser le Mot de Passe",
    "نشط ومفعل": "Actif & Opérationnel",
    "معلق أو غير مفعل": "Suspendu / Inactif",
    "بطاقة الهوية المهنية للمتربص الدولي": "Carte d'Identité Professionnelle du Stagiaire International",
    "معاينة الوجه الأمامي": "Face Avant de la Carte",
    "معاينة الوجه الخلفي": "Face Arrière de la Carte",
    "قوانين وضوابط استخدام البطاقة": "Règlement & Conditions d'Utilisation de la Carte",
    "رمز التحقق المشفر": "Code QR de Sécurité Chiffré",
    "تاريخ الإصدار": "Date de Délivrance",
    "تاريخ الانتهاء": "Date d'Expiration",
    "الرقم التعريفي": "Matricule Officiel",
    "الرقم الوطني": "Identifiant National",
    "المستوى التكويني": "Niveau de Formation",
    "المدير العام للتكوين والتعليم المهنيين": "Le Directeur Général de la Formation Professionnelle",
    "التقرير الإحصائي والسنوي الرسمي": "Rapport Statistique & Annuel Officiel",
    "الملخص التنفيذي للمؤشرات الرئيسية": "Synthèse Exécutive des Principaux Indicateurs",
    "التوزيع الجغرافي حسب الولايات المستقبلة": "Répartition Géographique par Wilaya d'Accueil",
    "التخصصات والشعب التقنية ذات الأولوية": "Filières Techniques Stratégiques & Prioritaires",
    "الاعتماد والختم الرسمي": "Homologation & Sceau Officiel",
    "مدير التكوين والتعليم المهنيين": "Directeur de la Formation Professionnelle",
    "وفد سفارة جمهورية النيجر": "Délégation de l'Ambassade du Niger",
    "إدارة وتحديث الملف الشخصي": "Gestion & Mise à Jour du Profil",
    "المعلومات الشخصية": "Informations Personnelles",
    "تحديث كلمة المرور": "Mettre à Jour le Mot de Passe",
    "كلمة المرور الحالية": "Mot de passe actuel",
    "كلمة المرور الجديدة": "Nouveau mot de passe",
    "تأكيد كلمة المرور": "Confirmer le mot de passe",
    "حفظ التغييرات": "Enregistrer les modifications",
    "تم الحفظ بنجاح": "Enregistré avec succès",
    "حذف الحساب": "Supprimer le Compte",
};

const LanguageContext = createContext<LanguageContextType>({
    locale: 'ar',
    setLocale: () => {},
    toggleLocale: () => {},
    t: (key: string, fallback?: string) => fallback || key,
    l: (arText: string, frText: string) => arText,
    isRtl: true,
    isFr: false,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('mfep_locale');
            return (saved === 'fr' || saved === 'ar') ? saved : 'ar';
        }
        return 'ar';
    });

    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('mfep_locale', locale);
            document.cookie = `mfep_locale=${locale}; path=/; max-age=31536000`;
            document.documentElement.lang = locale;
            document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
        }
    }, [locale]);

    const setLocale = (newLoc: Locale) => {
        if (newLoc === locale) return;
        localStorage.setItem('mfep_locale', newLoc);
        document.cookie = `mfep_locale=${newLoc}; path=/; max-age=31536000`;
        document.documentElement.lang = newLoc;
        document.documentElement.dir = newLoc === 'ar' ? 'rtl' : 'ltr';
        setLocaleState(newLoc);

        if (typeof window !== 'undefined') {
            window.location.reload();
        }
    };

    const toggleLocale = () => {
        const next = locale === 'ar' ? 'fr' : 'ar';
        setLocale(next);
    };

    const t = (key: string, fallback?: string): string => {
        if (dotTranslations[locale]?.[key]) {
            return dotTranslations[locale][key];
        }
        if (locale === 'fr' && arToFrDictionary[key]) {
            return arToFrDictionary[key];
        }
        if (locale === 'ar' && dotTranslations.ar[key]) {
            return dotTranslations.ar[key];
        }
        return fallback || key;
    };

    const l = (arText: string, frText: string): string => {
        return locale === 'fr' ? frText : arText;
    };

    return (
        <LanguageContext.Provider value={{
            locale,
            setLocale,
            toggleLocale,
            t,
            l,
            isRtl: locale === 'ar',
            isFr: locale === 'fr',
        }}>
            {children}
        </LanguageContext.Provider>
    );
}

export const useLanguage = () => useContext(LanguageContext);
