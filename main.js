/**
 * Nephrite Road — Main JS
 * i18n, counters, scroll reveal, form validation, mobile nav
 */

(function () {
  'use strict';

  /* Assign random compressed local photos to all [data-photo] slots */
  function assignRandomPhotos() {
    const pool = window.SITE_IMAGES;
    if (!pool || !pool.length) return;

    function shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    function pickOne() {
      return pool[Math.floor(Math.random() * pool.length)];
    }

    const slots = document.querySelectorAll('[data-photo]');
    const shuffled = shuffle(pool);
    let idx = 0;

    const heroEl = document.querySelector('.hero__bg[data-photo]');

    slots.forEach(function (el) {
      const path = idx < shuffled.length ? shuffled[idx++] : pickOne();
      const url = path.split('/').map(encodeURIComponent).join('/');
      const isHero = el === heroEl;

      if (el.tagName === 'IMG') {
        el.src = url;
        if (!isHero) {
          el.loading = 'lazy';
        }
        if (!el.getAttribute('width')) {
          el.setAttribute('width', '800');
          el.setAttribute('height', '533');
        }
      } else {
        el.style.backgroundImage = "url('" + url + "')";
      }
      el.classList.add('is-loaded');
    });
  }

  assignRandomPhotos();

  const STORAGE_KEY = 'nr-lang';
  let currentLang = localStorage.getItem(STORAGE_KEY) || 'en';

  const translations = {
    en: {
      'logo.title': 'NEPHRITE ROAD',
      'logo.tagline': 'Industrial Trading & Sourcing',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.products': 'Products',
      'nav.quality': 'Quality',
      'nav.markets': 'Markets',
      'nav.contact': 'Contact',
      'cta.quote': 'Get a Quote',
      'hero.overline': 'NEPHRITE ROAD (TIANJIN) TRADING CO., LTD.',
      'hero.title': 'Your Industrial Sourcing Partner in China',
      'hero.subtitle': 'Sourcing · Quality Inspection · Consolidation · Export',
      'hero.services': 'Our Services',
      'hero.location': '📍 Tianjin, China',
      'hero.email': '✉ info@nephritecn.com',
      'hero.whatsapp': '📱 WhatsApp +86 138 XXXX XXXX',
      'trust.years': 'Years of Trading',
      'trust.warehouse': 'Warehouse in Tianjin',
      'trust.warehouse.unit': 'm²',
      'trust.countries': 'Countries Exported',
      'trust.suppliers': 'Verified Suppliers',
      'trust.iso': 'ISO 9001 · BSCI Certified',
      'about.overline': 'COMPANY PROFILE',
      'about.title': 'About Nephrite Road',
      'about.p1': 'Founded in 2008 and headquartered in Tianjin, China, Nephrite Road (Tianjin) Trading Co., Ltd. is an independent industrial trading and sourcing company serving global buyers.',
      'about.p2': 'Our mission is to connect international purchasers with verified Chinese manufacturers through transparent sourcing, rigorous quality control, and reliable export logistics.',
      'about.p3': 'We specialize in industrial products including machinery, engines, metal products, construction materials, logistics equipment, and spare parts — delivering end-to-end solutions from factory floor to destination port.',
      'timeline.2008': 'Company Founded in Tianjin',
      'timeline.2011': 'First Major Export to European Market',
      'timeline.2014': 'Expanded to 50+ Verified Suppliers',
      'timeline.2018': 'Opened 12,000m² Warehouse in Tianjin Port Area',
      'timeline.2021': 'Expanded Service to OEM/ODM Production Management',
      'timeline.2024': 'Serving 50+ Countries, 200+ Verified Suppliers',
      'services.overline': 'FULL-CYCLE SOURCING & EXPORT',
      'services.title': 'Our Capabilities',
      'services.sourcing.title': 'SOURCING',
      'services.sourcing.desc': 'Find and verify manufacturers across China based on your specifications, budget, and quality requirements.',
      'services.inspection.title': 'QUALITY INSPECTION',
      'services.inspection.desc': 'AQL-based inspection at factory floor and pre-shipment. Independent verification of every batch.',
      'services.consolidation.title': 'CONSOLIDATION',
      'services.consolidation.desc': 'Receive shipments from multiple suppliers, consolidate, repack, and prepare for export at our Tianjin warehouse.',
      'services.docs.title': 'EXPORT DOCUMENTATION',
      'services.docs.desc': 'Commercial invoice, packing list, Certificate of Origin, Form A — we prepare all required documents.',
      'services.logistics.title': 'LOGISTICS',
      'services.logistics.desc': 'Sea freight, rail freight, air freight — we coordinate the route that fits your timeline and budget.',
      'services.oem.title': 'OEM/ODM',
      'services.oem.desc': 'Production under your brand. Spec management, sample approval, mass production oversight.',
      'services.learn': 'Learn More →',
      'gallery.overline': 'OUR SOURCING IN ACTION',
      'gallery.title': 'Factory Visits & Operations',
      'gallery.caption1': 'Factory floor inspection',
      'gallery.caption2': 'Container loading at port',
      'gallery.caption3': 'Warehouse consolidation',
      'gallery.caption4': 'Quality control checkpoint',
      'products.overline': 'WHAT WE EXPORT',
      'products.title': 'Product Categories',
      'products.machinery': 'Industrial Machinery',
      'products.engines': 'Engines & Power Systems',
      'products.steel': 'Steel & Metal Products',
      'products.construction': 'Construction Materials',
      'products.logistics': 'Logistics Equipment',
      'products.spare': 'Spare Parts',
      'products.inquiry': 'On Inquiry',
      'products.send': 'Send Inquiry',
      'quality.title': 'Quality Assurance',
      'quality.certs': 'Our Certifications',
      'quality.iso': 'ISO 9001:2015',
      'quality.bsci': 'BSCI',
      'quality.sgs': 'SGS Verified',
      'quality.mic': 'Made-in-China Audited',
      'quality.process': 'Our Quality Process',
      'quality.step1': 'Factory Audit',
      'quality.step2': 'Sample Approval',
      'quality.step3': 'Production Monitoring',
      'quality.step4': 'Pre-shipment Inspection',
      'quality.dept': 'Quality Department:',
      'why.title': 'Why Nephrite Road',
      'why.network.title': 'Verified Network',
      'why.network.desc': '200+ audited factories',
      'why.quality.title': 'Quality First',
      'why.quality.desc': 'Independent inspection on every order',
      'why.pricing.title': 'Competitive Pricing',
      'why.pricing.desc': 'Direct factory negotiations',
      'why.onestop.title': 'One-Stop Service',
      'why.onestop.desc': 'From sourcing to shipping',
      'why.response.title': 'Fast Response',
      'why.response.desc': '24-hour quote turnaround',
      'why.lang.title': 'Multilingual Support',
      'why.lang.desc': 'English, Chinese, Arabic, Spanish',
      'team.overline': 'EXPERIENCED PROFESSIONALS',
      'team.title': 'Our Team',
      'team.liu.name': 'Mr. Liu Wei',
      'team.liu.role': 'Founder & CEO',
      'team.liu.bio': '15+ years in international trading',
      'team.wang.name': 'Ms. Wang Jing',
      'team.wang.role': 'Head of Sourcing',
      'team.wang.bio': 'Verified factory network across China',
      'team.zhang.name': 'Mr. Zhang Hao',
      'team.zhang.role': 'Quality Director',
      'team.zhang.bio': 'Independent inspection specialist',
      'team.chen.name': 'Ms. Chen Yi',
      'team.chen.role': 'Export Documentation',
      'team.chen.bio': 'Customs & trade compliance expert',
      'markets.overline': 'EXPORT MARKETS',
      'markets.title': 'Global Reach',
      'markets.desc': 'Serving buyers across 50+ countries in Europe, Middle East, Southeast Asia, Latin America, and Africa',
      'featured.overline': 'TRUSTED BY VERIFIED PLATFORMS',
      'featured.alibaba': 'Alibaba Gold Supplier',
      'featured.mic': 'Made-in-China Audited',
      'featured.globalsources': 'Global Sources Verified',
      'featured.sgs': 'SGS Inspected',
      'featured.tuv': 'TÜV Audited',
      'contact.title': 'Get in Touch',
      'contact.address': '📍 Tianjin, China',
      'contact.tel': '☎ +86 22 5867 XXXX',
      'contact.mobile': '📱 +86 138 XXXX XXXX',
      'contact.sales': '📧 sales@nephritecn.com',
      'contact.info': '📧 info@nephritecn.com',
      'contact.whatsapp': '💬 WhatsApp: +86 138 XXXX XXXX',
      'contact.wechat': '💬 WeChat: NephriteRoad',
      'contact.web': '🌐',
      'contact.qrscan': 'Scan to add us on WeChat',
      'contact.hours': '🕐 Mon-Sat 09:00-18:00 (GMT+8)',
      'faq.title': 'Frequently Asked Questions',
      'faq.q1': 'What is the minimum order quantity (MOQ)?',
      'faq.a1': 'MOQ varies by product category and supplier. For most industrial products, MOQ starts from 1 container or 1,000 units. Contact us for specific requirements.',
      'faq.q2': 'How do you ensure product quality?',
      'faq.a2': 'Every order goes through our 4-step quality process: factory audit, sample approval, in-production monitoring, and pre-shipment inspection (AQL standards).',
      'faq.q3': 'What are your payment terms?',
      'faq.a3': 'We typically work with T/T (30% deposit, 70% before shipment) or L/C at sight. Other terms can be discussed for established partners.',
      'faq.q4': 'How long does production and shipping take?',
      'faq.a4': 'Production lead time: 20-45 days depending on product. Sea shipping: 25-40 days to most destinations. Rail shipping (to Central Asia, Europe): 18-25 days.',
      'faq.q5': 'Do you handle export documentation?',
      'faq.a5': 'Yes. We prepare commercial invoice, packing list, Certificate of Origin (CO), Form A, bill of lading, and any additional documents required by destination country.',
      'news.title': 'Latest Updates',
      'news.1.date': 'October 2024',
      'news.1.title': 'Expanded Warehouse Capacity in Tianjin',
      'news.1.excerpt': 'Our consolidation warehouse has been upgraded to handle increased volume from new partner factories.',
      'news.2.date': 'August 2024',
      'news.2.title': 'New Quality Inspection Partnership',
      'news.2.excerpt': 'Strengthened our quality assurance with additional third-party inspection agencies.',
      'news.3.date': 'May 2024',
      'news.3.title': '200+ Verified Suppliers Milestone',
      'news.3.excerpt': 'Reached a new milestone of 200+ audited factories in our verified supplier network.',
      'news.readmore': 'Read more →',
      'contact.company': 'Nephrite Road (Tianjin) Trading Co., Ltd.',
      'contact.qrAria': 'WeChat QR code',
      'contact.whatsappAria': 'Contact us on WhatsApp',
      'nav.menuAria': 'Toggle navigation menu',
      'page.title': 'Nephrite Road (Tianjin) Trading Co., Ltd. — Industrial Sourcing & Export from China',
      'page.description': 'Established 2008 in Tianjin. Industrial sourcing, quality inspection, consolidation and export services. ISO 9001 certified. 200+ verified suppliers, 50+ export markets.',
      'page.ogTitle': 'Nephrite Road — Industrial Sourcing from China',
      'page.ogDesc': '17+ years of trading experience. ISO 9001 certified Tianjin-based industrial sourcing and export company.',
      'form.name': 'Your Name *',
      'form.company': 'Company Name',
      'form.email': 'Email *',
      'form.country': 'Country',
      'form.category': 'Product Category',
      'form.message': 'Message *',
      'form.select': '— Select —',
      'form.agree': 'I agree to be contacted about my inquiry',
      'form.note': 'Inquiries are handled by our sales team at sales@nephritecn.com',
      'form.submit': 'SEND INQUIRY',
      'modal.title': 'Inquiry Received',
      'modal.success': 'Thank you. Your inquiry has been received. Our manager will contact you within 24 hours.',
      'modal.ok': 'OK',
      'footer.desc': 'Independent industrial trading and sourcing company based in Tianjin, China. Connecting global buyers with verified Chinese manufacturers since 2008.',
      'footer.links': 'Quick Links',
      'footer.contact': 'Contact',
      'footer.copyright': '© 2024 Nephrite Road (Tianjin) Trading Co., Ltd. All Rights Reserved.',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms of Service',
      'footer.license': 'Business License: 91120116XXXXXXXXXX  |  Tax ID: 91120116XXXXXXXXXX',
      'footer.disclaimer.en': 'This website is operated by Nephrite Road (Tianjin) Trading Co., Ltd. for informational purposes. For business inquiries, please contact us via email or WhatsApp.',
      'footer.disclaimer.zh': '本网站由Nephrite Road (Tianjin) Trading Co., Ltd. 运营，仅供信息展示。如需业务咨询，请通过电子邮件或WhatsApp联系我们。'
    },
    zh: {
      'logo.title': 'NEPHRITE ROAD',
      'logo.tagline': '工业贸易与采购',
      'nav.home': '首页',
      'nav.about': '关于我们',
      'nav.services': '服务',
      'nav.products': '产品',
      'nav.quality': '质量',
      'nav.markets': '市场',
      'nav.contact': '联系我们',
      'cta.quote': '获取报价',
      'hero.overline': 'NEPHRITE ROAD (天津) 贸易有限公司',
      'hero.title': '您在中国的工业采购合作伙伴',
      'hero.subtitle': '采购 · 质量检验 · 拼柜整合 · 出口',
      'hero.services': '我们的服务',
      'hero.location': '📍 中国天津',
      'hero.email': '✉ info@nephritecn.com',
      'hero.whatsapp': '📱 WhatsApp +86 138 XXXX XXXX',
      'trust.years': '贸易年限',
      'trust.warehouse': '天津仓库',
      'trust.warehouse.unit': '平方米',
      'trust.countries': '出口国家',
      'trust.suppliers': '认证供应商',
      'trust.iso': 'ISO 9001 · BSCI 认证',
      'about.overline': '公司简介',
      'about.title': '关于Nephrite Road',
      'about.p1': 'Nephrite Road（天津）贸易有限公司成立于2008年，总部位于中国天津，是一家独立的工业贸易与采购公司，服务全球买家。',
      'about.p2': '我们的使命是通过透明的采购流程、严格的质量控制和可靠的出口物流，将国际采购商与经过认证的中国制造商连接起来。',
      'about.p3': '我们专注于工业产品，包括机械、发动机、金属制品、建筑材料、物流设备和零配件，提供从工厂车间到目的港的一站式解决方案。',
      'timeline.2008': '公司在天津成立',
      'timeline.2011': '首次大规模出口欧洲市场',
      'timeline.2014': '扩展至50+认证供应商',
      'timeline.2018': '天津港区12000平方米仓库启用',
      'timeline.2021': '拓展OEM/ODM生产管理服务',
      'timeline.2024': '服务50+国家，200+认证供应商',
      'services.overline': '全流程采购与出口',
      'services.title': '我们的能力',
      'services.sourcing.title': '采购',
      'services.sourcing.desc': '根据您的规格、预算和质量要求，在中国范围内寻找并审核制造商。',
      'services.inspection.title': '质量检验',
      'services.inspection.desc': '基于AQL标准在生产线和装运前进行检验，每批货物独立验证。',
      'services.consolidation.title': '拼柜整合',
      'services.consolidation.desc': '接收多家供应商货物，在天津仓库整合、重新包装并准备出口。',
      'services.docs.title': '出口单证',
      'services.docs.desc': '商业发票、装箱单、原产地证、Form A——我们准备所有所需文件。',
      'services.logistics.title': '物流',
      'services.logistics.desc': '海运、铁路运输、空运——我们协调符合您时间和预算的路线。',
      'services.oem.title': '贴牌生产',
      'services.oem.desc': '以您的品牌进行生产。规格管理、样品批准、量产监督。',
      'services.learn': '了解更多 →',
      'gallery.overline': '采购现场',
      'gallery.title': '工厂考察与运营',
      'gallery.caption1': '车间检验',
      'gallery.caption2': '港口装柜',
      'gallery.caption3': '仓库拼柜',
      'gallery.caption4': '质量检查点',
      'products.overline': '出口产品',
      'products.title': '产品类别',
      'products.machinery': '工业机械',
      'products.engines': '发动机与动力系统',
      'products.steel': '钢铁与金属制品',
      'products.construction': '建筑材料',
      'products.logistics': '物流设备',
      'products.spare': '零配件',
      'products.inquiry': '询盘',
      'products.send': '发送询盘',
      'quality.title': '质量保证',
      'quality.certs': '我们的认证',
      'quality.iso': 'ISO 9001:2015',
      'quality.bsci': 'BSCI',
      'quality.sgs': 'SGS认证',
      'quality.mic': '中国制造网审核',
      'quality.process': '我们的质量流程',
      'quality.step1': '工厂审核',
      'quality.step2': '样品批准',
      'quality.step3': '生产监控',
      'quality.step4': '装运前检验',
      'quality.dept': '质量部：',
      'why.title': '为什么选择Nephrite Road',
      'why.network.title': '认证网络',
      'why.network.desc': '200+家审核工厂',
      'why.quality.title': '质量优先',
      'why.quality.desc': '每单独立检验',
      'why.pricing.title': '价格优势',
      'why.pricing.desc': '直接工厂谈判',
      'why.onestop.title': '一站式服务',
      'why.onestop.desc': '从采购到运输',
      'why.response.title': '快速响应',
      'why.response.desc': '24小时报价回复',
      'why.lang.title': '多语言支持',
      'why.lang.desc': '英语、中文、阿拉伯语、西班牙语',
      'team.overline': '资深专业团队',
      'team.title': '我们的团队',
      'team.liu.name': '刘伟',
      'team.liu.role': '创始人兼首席执行官',
      'team.liu.bio': '15年以上国际贸易经验',
      'team.wang.name': '王静',
      'team.wang.role': '采购总监',
      'team.wang.bio': '覆盖全国认证工厂网络',
      'team.zhang.name': '张昊',
      'team.zhang.role': '质量总监',
      'team.zhang.bio': '独立第三方检验专家',
      'team.chen.name': '陈怡',
      'team.chen.role': '出口单证主管',
      'team.chen.bio': '海关与贸易合规专家',
      'markets.overline': '出口市场',
      'markets.title': '全球覆盖',
      'markets.desc': '服务欧洲、中东、东南亚、拉丁美洲和非洲50多个国家的买家',
      'featured.overline': '权威平台认证',
      'featured.alibaba': '阿里巴巴金牌供应商',
      'featured.mic': '中国制造网认证',
      'featured.globalsources': '环球资源认证',
      'featured.sgs': 'SGS检验',
      'featured.tuv': 'TÜV审核',
      'contact.title': '联系我们',
      'contact.address': '📍 中国天津',
      'contact.tel': '☎ +86 22 5867 XXXX',
      'contact.mobile': '📱 +86 138 XXXX XXXX',
      'contact.sales': '📧 sales@nephritecn.com',
      'contact.info': '📧 info@nephritecn.com',
      'contact.whatsapp': '💬 WhatsApp: +86 138 XXXX XXXX',
      'contact.wechat': '💬 微信: NephriteRoad',
      'contact.web': '🌐',
      'contact.qrscan': '扫码添加微信',
      'contact.hours': '🕐 周一至周六 09:00-18:00 (GMT+8)',
      'faq.title': '常见问题',
      'faq.q1': '最小起订量（MOQ）是多少？',
      'faq.a1': 'MOQ因产品类别和供应商而异。大多数工业产品MOQ从1个集装箱或1000件起。请联系我们了解具体要求。',
      'faq.q2': '如何保证产品质量？',
      'faq.a2': '每单订单均经过四步质量流程：工厂审核、样品批准、生产监控和装运前检验（AQL标准）。',
      'faq.q3': '付款方式是什么？',
      'faq.a3': '通常采用T/T（30%定金，70%发货前付款）或即期信用证。长期合作伙伴可协商其他条款。',
      'faq.q4': '生产和运输需要多长时间？',
      'faq.a4': '生产周期：根据产品20-45天。海运：至大多数目的地25-40天。铁路运输（中亚、欧洲）：18-25天。',
      'faq.q5': '是否办理出口单证？',
      'faq.a5': '是的。我们准备商业发票、装箱单、原产地证（CO）、Form A、提单及目的国要求的其他文件。',
      'news.title': '最新动态',
      'news.1.date': '2024年10月',
      'news.1.title': '天津仓库扩容',
      'news.1.excerpt': '拼柜仓库已升级，可处理来自新合作工厂的增加货量。',
      'news.2.date': '2024年8月',
      'news.2.title': '新质量检验合作',
      'news.2.excerpt': '与更多第三方检验机构合作，加强质量保证体系。',
      'news.3.date': '2024年5月',
      'news.3.title': '200+认证供应商里程碑',
      'news.3.excerpt': '认证供应商网络达到200+家审核工厂的新里程碑。',
      'news.readmore': '阅读更多 →',
      'contact.company': 'Nephrite Road（天津）贸易有限公司',
      'contact.qrAria': '微信二维码',
      'contact.whatsappAria': '通过WhatsApp联系我们',
      'nav.menuAria': '打开导航菜单',
      'page.title': 'Nephrite Road（天津）贸易有限公司 — 中国工业采购与出口',
      'page.description': '2008年成立于天津。提供工业采购、质量检验、拼柜整合及出口服务。ISO 9001认证，200+认证供应商，出口50+国家。',
      'page.ogTitle': 'Nephrite Road — 中国工业采购合作伙伴',
      'page.ogDesc': '17年以上贸易经验。天津工业采购与出口企业，ISO 9001认证。',
      'form.name': '您的姓名 *',
      'form.company': '公司名称',
      'form.email': '电子邮箱 *',
      'form.country': '国家',
      'form.category': '产品类别',
      'form.message': '留言 *',
      'form.select': '— 请选择 —',
      'form.agree': '我同意就本次询盘与我联系',
      'form.note': '询盘由销售团队 sales@nephritecn.com 处理',
      'form.submit': '发送询盘',
      'modal.title': '询盘已收到',
      'modal.success': '感谢您。我们已收到您的询盘，将在24小时内与您联系。',
      'modal.ok': '确定',
      'footer.desc': '总部位于中国天津的独立工业贸易与采购公司。自2008年起连接全球买家与认证中国制造商。',
      'footer.links': '快速链接',
      'footer.contact': '联系方式',
      'footer.copyright': '© 2024 Nephrite Road（天津）贸易有限公司 版权所有',
      'footer.privacy': '隐私政策',
      'footer.terms': '服务条款',
      'footer.license': '营业执照：91120116XXXXXXXXXX  |  税号：91120116XXXXXXXXXX',
      'footer.disclaimer.en': 'This website is operated by Nephrite Road (Tianjin) Trading Co., Ltd. for informational purposes. For business inquiries, please contact us via email or WhatsApp.',
      'footer.disclaimer.zh': '本网站由Nephrite Road (Tianjin) Trading Co., Ltd. 运营，仅供信息展示。如需业务咨询，请通过电子邮件或WhatsApp联系我们。'
    }
  };

  const pageMeta = {
    en: { locale: 'en_US' },
    zh: { locale: 'zh_CN' }
  };

  function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    const t = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const text = t[key];
      if (text === undefined) return;
      if ((el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && el.hasAttribute('data-i18n-placeholder')) {
        el.placeholder = text;
      } else if (el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA') {
        el.textContent = text;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      if (t[key] !== undefined) el.placeholder = t[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-aria');
      if (t[key] !== undefined) el.setAttribute('aria-label', t[key]);
    });

    if (t['page.title']) document.title = t['page.title'];
    const metaDesc = document.getElementById('metaDescription');
    if (metaDesc && t['page.description']) metaDesc.setAttribute('content', t['page.description']);
    const ogTitle = document.getElementById('ogTitle');
    if (ogTitle && t['page.ogTitle']) ogTitle.setAttribute('content', t['page.ogTitle']);
    const ogDesc = document.getElementById('ogDescription');
    if (ogDesc && t['page.ogDesc']) ogDesc.setAttribute('content', t['page.ogDesc']);
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale && pageMeta[lang]) ogLocale.setAttribute('content', pageMeta[lang].locale);

    const langEn = document.getElementById('langEn');
    const langZh = document.getElementById('langZh');
    if (langEn) langEn.classList.toggle('active', lang === 'en');
    if (langZh) langZh.classList.toggle('active', lang === 'zh');
  }

  const langEnBtn = document.getElementById('langEn');
  const langZhBtn = document.getElementById('langZh');
  if (langEnBtn) langEnBtn.addEventListener('click', function () { setLanguage('en'); });
  if (langZhBtn) langZhBtn.addEventListener('click', function () { setLanguage('zh'); });

  /* Mobile nav */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      const open = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open);
    });

    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Active nav on scroll */
  const sections = document.querySelectorAll('section[id], .hero');
  const navLinks = document.querySelectorAll('.nav__list a');

  function updateActiveNav() {
    let current = '';
    const scrollY = window.scrollY + varHeaderOffset();

    sections.forEach(function (section) {
      const id = section.getAttribute('id');
      if (!id) return;
      const top = section.offsetTop - 100;
      const height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        current = id;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === '#' + current) link.classList.add('active');
    });
  }

  function varHeaderOffset() {
    return parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 72;
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  /* IntersectionObserver — reveal */
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(function (el) {
    revealObserver.observe(el);
  });

  /* Counter animation */
  const counterObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.dataset.animated) return;
        el.dataset.animated = 'true';
        animateCounter(el);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.3 }
  );

  document.querySelectorAll('[data-counter]').forEach(function (el) {
    counterObserver.observe(el);
  });

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-counter'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const format = el.getAttribute('data-format');
    const duration = 1800;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      if (format === 'comma') {
        el.textContent = value.toLocaleString('en-US');
      } else {
        el.textContent = value + suffix;
      }
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        if (format === 'comma') {
          el.textContent = target.toLocaleString('en-US');
        } else {
          el.textContent = target + suffix;
        }
      }
    }

    requestAnimationFrame(tick);
  }

  /* FAQ accordion */
  document.querySelectorAll('.accordion__trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const item = trigger.closest('.accordion__item');
      const isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.accordion__item.is-open').forEach(function (openItem) {
        openItem.classList.remove('is-open');
        openItem.querySelector('.accordion__trigger').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* Form validation + success modal */
  const form = document.getElementById('inquiryForm');
  const modal = document.getElementById('inquiryModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalOk = document.getElementById('modalOk');

  function openModal() {
    modal.hidden = false;
    document.body.classList.add('modal-open');
    modalOk.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
  }

  if (form && modal && modalClose && modalOk && modalBackdrop) {
  modalClose.addEventListener('click', closeModal);
  modalOk.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    let valid = true;

    [name, email, message].forEach(function (field) {
      field.classList.remove('error');
      if (!field.value.trim()) {
        field.classList.add('error');
        valid = false;
      }
    });

    if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.classList.add('error');
      valid = false;
    }

    if (valid) {
      form.reset();
      openModal();
    }
  });
  }

  /* Init */
  setLanguage(currentLang);
  updateActiveNav();
})();
