/* Bilingual iMoein landing: public articles + independent projects, no private drafts. */
(() => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const translations = {
    fa: {
      linkedinText:'LinkedIn', githubText:'GitHub',
      skip: 'رفتن به محتوا', home: 'خانه', about: 'درباره من', projects: 'پروژه‌ها', resume: 'رزومه', blog: 'بلاگ',
      eyebrow: 'از مسئله تا محصول', heroName: 'معین قزلباش',
      heroRole: 'مدیر ارشد محصول فنی · مدیر محصول و سازنده محصول',
      heroLead: 'با ترکیب نگاه کسب‌وکار، فناوری و داده، مسائل واقعی را به محصولاتی قابل‌استفاده تبدیل می‌کنم؛ از کشف مسئله و MVP تا توسعه و تحویل.',
      aboutDetail: 'مسیر و تجربه حرفه‌ای', projectsDetail: 'محصولات و تجربه‌های اجرایی', resumeDetail: 'سوابق، مهارت‌ها و دستاوردها',
      collaborationsTitle: 'همکاری‌ها و تجربه‌های حرفه‌ای', collaborationsIntro: 'از همکاری تمام‌وقت و مشاوره تا پروژه‌ها و مشارکت‌های مستقل.',
      latest: 'تازه‌ترین یادداشت‌ها', allPosts: 'همه یادداشت‌ها',
      featured: 'منتخب', minRead: 'دقیقه مطالعه', read: 'مطالعه مقاله',
      independent: 'پروژه‌های مستقل', allProjects: 'همه پروژه‌ها',
      independentIntro: 'محصولاتی که مستقل یا در همکاری‌های کوچک، از ایده تا ساخت و توسعه‌شان پیش رفته‌ام. صفحه اختصاصی هر محصول به‌مرور اضافه می‌شود.',
      loadingProjects: 'در حال بارگذاری پروژه‌ها…', projectDetails: 'آشنایی بیشتر', projectError: 'جزئیات پروژه‌ها در دسترس نیست.',
      projectTag: 'محصول مستقل', projectPending: 'در حال تکامل', projectVisit: 'مشاهده محصول', comingSoon: 'صفحه اختصاصی به‌زودی',
      timeVisit: 'ورود به وب‌اپ TIME', timeOverview: 'معرفی پروژه',
      timePreviewAlt: 'پیش‌نمایش داشبورد TIME؛ ساعت تهران، تقویم و اطلاعات روشنایی روز',
      productGuideKicker:'رویکرد حرفه‌ای', productGuideTitle:'مدیریت محصول فنی در عمل',
      productGuideDescription:'از کشف مسئله و شناخت نیاز کاربران تا طراحی MVP، اولویت‌بندی نقشه راه، تصمیم‌های فنی و سنجش نتیجه؛ تجربه من در مدیریت محصول B2B و ساخت محصولات دیجیتال، با مثال‌هایی از پروژه‌های واقعی.',
      productGuideLink:'آشنایی با رویکرد من به مدیریت محصول',
      contactKicker: 'ارتباط مستقیم', contactTitle: 'گفتگو، مشاوره یا شروع همکاری',
      contactLead: 'اگر ایده‌ای داری، با چالش محصول روبه‌رو شده‌ای یا می‌خواهی درباره یک همکاری صحبت کنیم، خوشحال می‌شوم گفتگو کنیم.',
      telegram: 'گفتگو در تلگرام', telegramChannel:'عضویت در کانال تلگرام', whatsapp: 'گفتگو در واتساپ',
      title: 'معین قزلباش | مدیر ارشد محصول فنی و مدیر محصول',
      description: 'معین قزلباش، مدیر ارشد محصول فنی با بیش از ۱۰ سال تجربه در مدیریت محصول، پلتفرم‌های B2B، توسعه محصول با هوش مصنوعی و فناوری سفر؛ رزومه، نمونه‌کارها و مقالات تخصصی.',
      copyright: 'معین قزلباش'
    },
    en: {
      linkedinText:'LinkedIn', githubText:'GitHub',
      skip: 'Skip to content', home: 'Home', about: 'About Me', projects: 'Projects', resume: 'Resume', blog: 'Blog',
      eyebrow: 'FROM PROBLEM TO PRODUCT', heroName: 'Moein Ghezelbash',
      heroRole: 'Senior Technical Product Manager · Product Builder',
      heroLead: 'I turn real business and user problems into usable digital products, combining product thinking, technical depth and data — from discovery and MVP to delivery.',
      aboutDetail: 'My experience and professional journey', projectsDetail: 'Products and hands-on work', resumeDetail: 'Experience, skills and achievements',
      collaborationsTitle: 'Companies & collaborations', collaborationsIntro: 'From full-time roles and consulting engagements to independent ventures and professional contributions.',
      latest: 'Latest writing', allPosts: 'Explore all articles',
      featured: 'Featured', minRead: 'min read', read: 'Read article',
      independent: 'Independent projects', allProjects: 'Explore all projects',
      independentIntro: 'Products I have taken from idea to delivery, independently or with small teams. Each will have its own dedicated page over time.',
      loadingProjects: 'Loading projects…', projectDetails: 'Learn more', projectError: 'Project details are temporarily unavailable.',
      projectTag: 'Independent product', projectPending: 'Evolving product', projectVisit: 'Visit product', comingSoon: 'Dedicated page coming soon',
      timeVisit: 'Open TIME web app', timeOverview: 'Project overview',
      timePreviewAlt: 'Preview of the TIME dashboard with Tehran clock, calendar and daylight information',
      productGuideKicker:'HOW I WORK', productGuideTitle:'Technical product management in practice',
      productGuideDescription:'From user discovery and defining an MVP to roadmap priorities, technical decisions and measurable outcomes. A practical look at how I build and improve B2B platforms and digital products.',
      productGuideLink:'Explore my product approach',
      contactKicker: 'GET IN TOUCH', contactTitle: 'Let’s talk, consult or collaborate',
      contactLead: 'Have an idea, a product challenge, or a project worth building? I would love to explore it with you.',
      telegram: 'Message on Telegram', telegramChannel:'Follow Telegram Channel', whatsapp: 'Chat on WhatsApp',
      title: 'Moein Ghezelbash | Senior Technical Product Manager',
      description: 'Meet Moein Ghezelbash, Senior Technical Product Manager focused on B2B platforms, product strategy and AI. Explore his portfolio, CV and articles.',
      copyright: 'Moein Ghezelbash'
    }
  };
  let lang = document.documentElement.lang === 'en' ? 'en' : 'fa';
  let siteData = null;
  let latestRequest = 0;
  let journalCache = null;
  const node = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = String(text);
    return el;
  };
  const homeContent = () => siteData?.landing?.[lang] || null;
  const currentCopy = () => {
    const source=homeContent();
    if (!source) return translations[lang];
    return Object.assign({}, translations[lang],
      ...['hero','shortcuts','journal','independent','collaborations','contact','seo']
        .map(section => source[section] && typeof source[section]==='object' ? source[section] : {}));
  };
  const validHref = value => {
    if (typeof value!=='string' || !value || value!==value.trim() || /[\\\x00-\x1F]/.test(value)) return false;
    if (value.startsWith('/') && !value.startsWith('//'))
      return !value.split(/[?#]/)[0].split('/').includes('..');
    if (!value.startsWith('https://')) return false;
    try {
      const url=new URL(value);
      return url.protocol==='https:' && !url.username && !url.password && !!url.hostname;
    } catch (_) { return false; }
  };
  const safeBlogUrl = (value) => typeof value === 'string' && value.startsWith('/blog/' + lang + '/') && !value.includes('//')
    ? value : '/blog/' + lang + '/';
  const safeCoverUrl = (value) => {
    if (typeof value !== 'string') return '';
    if (/^\/assets\/blog\/media\/(covers|images)\/[a-zA-Z0-9._-]+$/.test(value)) return value;
    return value.startsWith('https://') && validHref(value) ? value : '';
  };
  const brandCover = container => {
    if (container.classList.contains('is-placeholder')) return;
    container.classList.add('is-placeholder');
    container.querySelectorAll('img').forEach(img => img.remove());
    const brand = node('span', 'landing-cover-brand');
    brand.setAttribute('aria-hidden','true');
    brand.append(node('span','landing-cover-brand-symbol'),node('span','landing-cover-brand-name','iMoein'));
    container.append(brand);
  };
  const addCover = (container, url, alt='', responsive=null) => {
    if (!url) {brandCover(container);return;}
    const img = node('img');
    img.loading = 'lazy';
    img.decoding = 'async';
    if (responsive && responsive.coverSrcset && responsive.coverMiniSizes) {
      const entries = responsive.coverSrcset.split(',').map(entry => entry.trim().split(/\s+/));
      if (entries.every(([src,width]) => /^\/assets\/blog\/media\/(covers|images)\/[a-zA-Z0-9._-]+\.webp$/.test(src) && /^\d+w$/.test(width))) {
        img.sizes = responsive.coverMiniSizes;
        img.srcset = responsive.coverSrcset;
      }
    }
    img.src = url;
    img.alt = alt;
    img.referrerPolicy = 'no-referrer';
    img.addEventListener('error', () => brandCover(container), {once:true});
    container.append(img);
  };
  const localHref = (name) => {
    const defaults={
      home:lang==='en'?'/en/':'/',
      about:lang==='en'?'/en/about.html':'/about.html',
      projects:(lang==='en'?'/en/portfolio.html':'/portfolio.html')+'#live-projects',
      resume:'/resume/moein-ghezelbash-' + lang + '.html',
      blog:'/blog/' + lang + '/',
      allPosts:'/blog/' + lang + '/',
      allProjects:(lang==='en'?'/en/portfolio.html':'/portfolio.html')+'#live-projects',
      timeOverview:(lang==='en'?'/en/portfolio.html':'/portfolio.html')+'#live-projects'
    };
    const configured=homeContent()?.links?.[name];
    return validHref(configured) ? configured : defaults[name];
  };
  const displayDate = (iso) => {
    const value = new Date((iso || '') + 'T12:00:00Z');
    if (Number.isNaN(value.getTime())) return iso || '';
    return new Intl.DateTimeFormat(lang === 'fa' ? 'fa-IR-u-ca-persian' : 'en-GB',
      {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'}).format(value);
  };
  const makeLink = (href, text, cls='') => {
    const a = node('a', cls, text);
    a.href = href;
    return a;
  };
  const createFeatured = (post, showFeaturedBadge = false) => {
    const article = node('article', 'landing-story');
    const media = makeLink(safeBlogUrl(post.url), '', 'landing-story-media' + (post.coverFit === 'contain' ? ' is-contained' : ''));
    addCover(media, safeCoverUrl(post.cover), post.coverAlt || '');
    const content = node('div', 'landing-story-body');
    const meta = node('div', 'landing-story-meta');
    if (showFeaturedBadge) meta.append(node('span','landing-featured-pill','✦ ' + currentCopy().featured));
    meta.append(node('span','landing-category',post.category || 'Product'));
    meta.append(node('span','landing-read-time',(post.minutes || 1) + ' ' + currentCopy().minRead));
    const title = node('h3');
    title.append(makeLink(safeBlogUrl(post.url),post.title || ''));
    const summary = node('p','landing-story-excerpt',post.summary || '');
    const tags = node('div','landing-tags');
    (post.tags || []).slice(0,2).forEach(t => tags.append(node('span','landing-tag',t)));
    const footer = node('div','landing-story-footer');
    const date = node('time','landing-date',displayDate(post.date));
    if (post.date) date.dateTime = post.date;
    const action = makeLink(safeBlogUrl(post.url),currentCopy().read + ' ↗','landing-read-link');
    footer.append(date,action);
    content.append(meta,title,summary,tags,footer);
    article.append(media,content);
    return article;
  };
  const createSmallPost = (post) => {
    // One accessible link per article card: no competing thumbnail/title/arrow links.
    const card = node('article', 'landing-mini-post');
    const link = makeLink(safeBlogUrl(post.url), '', 'landing-mini-link');
    const titleText = post.title || (lang === 'fa' ? 'یادداشت' : 'Article');
    // Let the visible card text supply the accessible name. An aria-label
    // containing only the title conflicts with the link's other visible text.
    const coverUrl = safeCoverUrl(post.cover);
    const visual = node('div', 'landing-mini-cover' + (post.coverFit === 'contain' ? ' is-contained' : ''));
    addCover(visual, coverUrl, '', post);

    const content = node('div', 'landing-mini-info');
    const meta = node('div', 'landing-mini-meta');
    meta.append(node('span', 'landing-mini-category', post.category || (lang === 'fa' ? 'یادداشت' : 'Article')));
    if (Number.isFinite(Number(post.minutes)) && Number(post.minutes) > 0) {
      meta.append(node('span', 'landing-mini-read-time',
        new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-GB').format(post.minutes) + ' ' + currentCopy().minRead));
    }
    const title = node('h3', '', titleText);
    content.append(meta, title);
    if (typeof post.summary === 'string' && post.summary.trim()) {
      content.append(node('p', 'landing-mini-excerpt', post.summary.trim()));
    }

    const bottom = node('div', 'landing-mini-bottom');
    const date = node('time', '', displayDate(post.date));
    if (post.date) date.dateTime = post.date;
    const action = node('span', 'landing-mini-action');
    action.append(node('span', '', currentCopy().read), node('span', 'landing-mini-arrow', '↗'));
    bottom.append(date, action);
    link.append(visual, content, bottom);
    card.append(link);
    return card;
  };
  const paintJournal = (published) => {
    const section = $('#landing-journal');
    const featured = $('#landing-featured');
    const more = $('#landing-posts');
    featured.replaceChildren();
    more.replaceChildren();
    if (!published.length) {
      section.hidden = true;
      return;
    }
    // The selected lead can be older than the four newest posts. Selecting
    // from a recent-only slice silently hid a valid Studio choice.
    const lead = published.find(post => post.featured) || published[0];
    if (published.length < 4) {
      featured.replaceChildren(createFeatured(lead, Boolean(lead.featured)));
    } else {
      featured.replaceChildren(createFeatured(lead, Boolean(lead.featured)));
      more.replaceChildren(...published.filter(post => post !== lead).slice(0,3).map(createSmallPost));
    }
    section.hidden = false;
  };
  const renderBlog = async () => {
    const request = ++latestRequest;
    const requestedLang = lang;
    journalCache = null;
    // The heading, controls and empty skeleton stay hidden until an article
    // is confirmed in the public index. This also prevents cross-locale flash.
    $('#landing-journal').hidden = true;
    $('#landing-featured').replaceChildren();
    $('#landing-posts').replaceChildren();
    try {
      const response = await fetch('/blog/' + requestedLang + '/index.json', {cache:'no-cache'});
      if (!response.ok) throw new Error('Could not fetch public blog index');
      const data = await response.json();
      if (request !== latestRequest || requestedLang !== lang) return;
      const published = Array.isArray(data.posts) ? data.posts.filter(p =>
        p && typeof p.url === 'string' && p.url.startsWith('/blog/' + requestedLang + '/')) : [];
      published.sort((a,b) => (b.date || '').localeCompare(a.date || ''));
      journalCache = {lang: requestedLang, posts: published};
      paintJournal(published);
    } catch (_) {
      // Fail closed: no visible empty section or technical error messages.
      if (request === latestRequest) paintJournal([]);
    }
  };
  const projectVisual = {
    'FARVAH / Smart Coffee': {monogram:'F',skin:'coffee',src:'/assets/logo/farvah-official.svg'},
    'Whisper Local': {monogram:'W',skin:'whisper'},
    'Device Sync': {monogram:'↔',skin:'sync'},
    'AI Detector': {monogram:'AI',skin:'ai',src:'/assets/icons/ai-detector.svg'},
    'QR Code Studio': {monogram:'QR',skin:'qr'},
    'TIME': {monogram:'◷',skin:'time',src:'/assets/icons/time.svg'}
  };
  const createFeaturedCard = (item) => {
    const nativeApp = item.previewType === "app";
    const card = node('article', 'landing-time-card' + (nativeApp ? ' landing-featured-app' : ''));
    const copy = node('div', 'landing-time-copy');
    const kicker = node('span', 'landing-time-kicker', currentCopy().projectTag);
    const title = node('h3', 'landing-time-title', item.title);
    const summary = node('p', 'landing-time-summary', item.homeSummary || item.description || '');
    const highlights = node('ul', 'landing-time-highlights');
    (Array.isArray(item.homeHighlights) ? item.homeHighlights : []).slice(0, 3).forEach(value => {
      if (typeof value !== 'string' || !value.trim()) return;
      const feature = node('li', '', value.trim());
      highlights.append(feature);
    });
    const actions = node('div', 'landing-time-actions');
    const destination = item.featuredUrl || item.url;
    const appUrl = validHref(destination) ? destination : null;
    if (appUrl) {
      const visit = makeLink(appUrl, (item.featuredVisit || currentCopy().timeVisit) + ' ↗',
        'landing-time-button landing-time-primary');
      if (appUrl.startsWith('https://')) {
        visit.target = '_blank';
        visit.rel = 'noopener noreferrer';
      }
      actions.append(visit);
    }
    const secondary = makeLink(validHref(item.featuredSecondaryUrl) ? item.featuredSecondaryUrl : localHref('timeOverview'),
      (item.featuredSecondaryLabel || currentCopy().timeOverview) + ' ↗', 'landing-time-button landing-time-secondary');
    if (item.featuredSecondaryUrl && validHref(item.featuredSecondaryUrl)) {
      secondary.target = '_blank'; secondary.rel = 'noopener noreferrer';
    }
    actions.append(secondary);
    const heading = node('div', 'landing-featured-heading');
    if (typeof item.featuredIcon === 'string' && /^\/assets\/[a-zA-Z0-9/_-]+\.(png|webp)$/.test(item.featuredIcon)) {
      const icon = node('img','landing-featured-icon');
      icon.src = item.featuredIcon; icon.alt = ''; icon.width = 64; icon.height = 64;
      heading.append(icon);
    }
    heading.append(title);
    copy.append(kicker, heading, summary, highlights, actions);

    const visual = node('div', 'landing-time-visual');
    const frame = node('div', 'landing-time-browser');
    const bar = node('div', 'landing-time-browser-bar');
    // Decorative Safari-inspired chrome, not functional browser controls.
    const left = node('div', 'landing-time-browser-left');
    const controls = node('span', 'landing-time-browser-controls');
    controls.setAttribute('aria-hidden', 'true');
    ['red', 'yellow', 'green'].forEach(color =>
      controls.append(node('span', 'landing-time-browser-control is-' + color)));
    const navigation = node('span', 'landing-time-browser-navigation');
    navigation.setAttribute('aria-hidden', 'true');
    navigation.append(
      node('span', 'landing-time-browser-chevron', '‹'),
      node('span', 'landing-time-browser-chevron', '›')
    );
    left.append(controls, navigation);
    const hostname = appUrl ? new URL(appUrl).hostname : item.title;
    const address = node('span', 'landing-time-browser-address');
    const lock = node('span', 'landing-time-browser-lock');
    lock.setAttribute('aria-hidden', 'true');
    address.append(lock, node('span', 'landing-time-browser-url', hostname));
    const refresh = node('span', 'landing-time-browser-refresh', '↻');
    refresh.setAttribute('aria-hidden', 'true');
    bar.append(left, address, refresh);
    const img = node('img', 'landing-time-screenshot');
    img.loading = 'lazy';
    img.decoding = 'async';
    const preview = typeof item.previewImage === 'string' &&
      /^\/?assets\/[a-zA-Z0-9/_-]+\.(webp|png|jpe?g)$/i.test(item.previewImage)
      && !item.previewImage.includes('..') ? item.previewImage : null;
    // Studio content uses root-relative URLs. Normalize both historic
    // relative and root-relative asset paths without duplicating the slash.
    if (preview) img.src = '/' + preview.replace(/^\/+/, '') + '?v=home-projects-20261210-r6';
    else img.src = '/assets/logo/imoein-symbol.webp';
    img.alt = item.previewAlt || currentCopy().timePreviewAlt;
    img.width = nativeApp ? 1380 : 1200;
    img.height = nativeApp ? 892 : 1047;
    if (!nativeApp) frame.append(bar);
    const darkPreview = typeof item.previewImageDark === 'string' &&
      /^\/?assets\/[a-zA-Z0-9/_-]+\.(webp|png|jpe?g)$/i.test(item.previewImageDark)
      && !item.previewImageDark.includes('..') ? item.previewImageDark : null;
    if (preview && darkPreview) {
      img.classList.add('landing-preview-light');
      const darkImage = img.cloneNode(false);
      darkImage.classList.replace('landing-preview-light', 'landing-preview-dark');
      darkImage.src = '/' + darkPreview.replace(/^\/+/, '') + '?v=home-projects-20261210-r6';
      frame.append(img, darkImage);
    } else {
      frame.append(img);
    }
    visual.append(frame);
    card.append(copy, visual);
    return card;
  };
  const renderProjects = () => {
    const grid = $('#landing-independent-grid');
    const items = siteData?.locales?.[lang]?.independentProjects;
    if (!Array.isArray(items)) {
      grid.replaceChildren(node('p','landing-featured-loading',
        siteData ? currentCopy().projectError : currentCopy().loadingProjects));
      return;
    }
    const selection=homeContent()?.projectSelection;
    const titles=Array.isArray(selection?.cardTitles)
      ? selection.cardTitles : ['TIME','FARVAH / Smart Coffee','AI Detector'];
    const chosen = titles.map(title=>items.find(item=>item.title===title)).filter(Boolean);
    const cards = chosen.map(item=>{
      const card = node('article','landing-project-card');
      const art = projectVisual[item.title] || {monogram:'◆',skin:'general'};
      const header = node('div','landing-project-head');
      const icon = node('span','landing-project-icon is-'+art.skin,art.monogram);
      icon.setAttribute('aria-hidden','true');
      if (art.src) {
        const image = node('img','landing-project-symbol');
        image.src = art.src; image.alt = ''; image.width = 60; image.height = 60;
        icon.replaceChildren(image);
      }
      const typ = node('div','landing-project-type');
      typ.append(node('span','landing-project-eyebrow',currentCopy().projectTag),node('h3','',item.title));
      header.append(icon,typ);
      const description=node('p','landing-project-description',item.description || '');
      const foot=node('div','landing-project-footer');
      const publicUrl = validHref(item.url) ? item.url : null;
      if (publicUrl) {
        const link = makeLink(publicUrl, currentCopy().projectVisit + ' ↗','landing-project-link');
        if (publicUrl.startsWith('https://')) {
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        }
        foot.append(node('span','',item.period || ''),link);
      } else {
        foot.append(node('span','',item.period || ''),node('span','landing-project-coming-soon',currentCopy().comingSoon));
      }
      card.append(header,description,foot);
      return card;
    });
    const featuredTitle=selection?.featuredTitle ?? 'Whisper Local';
    const featured = featuredTitle ? items.find(item => item.title === featuredTitle) : null;
    grid.replaceChildren(...(featured ? [createFeaturedCard(featured)] : []), ...cards);
  };
  const updateSocial = () => {
    const links = siteData?.socialLinks || [];
    const update = (id,name,fallback) => {
      const item=links.find(s=>s.label===name) || (name==='Telegram Chat' ? links.find(s=>s.label==='Telegram') : undefined);
      const el=document.getElementById(id);
      if (!el) return;
      el.hidden=item?.enabled===false;
      el.href=item && validHref(item.url) ? item.url : fallback;
      const icon=el.querySelector('img');
      const asset=item?.iconSrc;
      if (icon && typeof asset==='string' &&
          /^assets\/[a-zA-Z0-9/_-]+\.(png|webp|jpe?g)$/i.test(asset) && !asset.includes('..')) {
        icon.src='/' + asset;
      }
    };
    update('hero-linkedin','LinkedIn','https://www.linkedin.com/in/moeinghezelbash/');
    update('hero-github','GitHub','https://github.com/iMoein');
    update('contact-telegram','Telegram Chat','https://t.me/moeinghezelbash');
    // A channel is a broadcast destination, never a replacement for the chat.
    // It remains hidden until a distinct URL is configured and enabled.
    const channel=links.find(s=>s.label==='Telegram Channel');
    const channelLink=document.getElementById('contact-telegram-channel');
    if (channelLink) {
      const chat=links.find(s=>s.label==='Telegram Chat' || s.label==='Telegram');
      const active=channel?.enabled===true && validHref(channel.url)
        && channel.url.startsWith('https://') && channel.url!==chat?.url;
      channelLink.hidden=!active;
      if (active) channelLink.href=channel.url;
      else channelLink.removeAttribute('href');
    }
    update('contact-whatsapp','WhatsApp','https://wa.me/989120137435');
  };
  const renderLanguageControl = () => {
    const switcher = $('#locale-switcher');
    if (!switcher) return;
    switcher.querySelectorAll('button').forEach(x=>x.remove());
    ['en','fa'].forEach(value=>{
      const button=node('button','',value==='fa'?'فا':'EN');
      button.type='button';
      button.dataset.lang=value;
      button.lang=value;
      button.classList.toggle('active',lang===value);
      button.setAttribute('aria-pressed',String(lang===value));
      button.setAttribute('aria-label',value==='fa'?'فا — نمایش فارسی':'EN — Show English');
      button.addEventListener('click',()=>setLocale(value));
      switcher.append(button);
    });
    switcher.dataset.locale=lang;
  };
  const updateMeta = () => {
    const t=currentCopy();
    document.title=t.title;
    $('#meta-description').content=t.description;
    $('#og-title').content=t.title;
    $('#og-description').content=t.description;
    $('#twitter-title').content=t.title;
    $('#twitter-description').content=t.description;
    const ogImage=homeContent()?.seo?.ogImage;
    if (validHref(ogImage)) {
      const imageUrl = new URL(ogImage, 'https://imoein.com/').href;
      $('#og-image').content=imageUrl;
      $('#twitter-image').content=imageUrl;
    }
    $('#og-locale').content=lang==='fa'?'fa_IR':'en_GB';
    const url='https://imoein.com' + (lang==='en'?'/en/':'/');
    $('#og-url').content=url;
    $('#twitter-url').content=url;
    $('#canonical-url').href=url;
    $('#homepage-schema').textContent=JSON.stringify({
      '@context':'https://schema.org','@type':'WebPage',
      '@id':url+'#webpage',name:t.title,description:t.description,url,inLanguage:lang,
      about:{'@id':'https://imoein.com/#person'},
      isPartOf:{'@type':'WebSite','@id':'https://imoein.com/#website',
        name:'iMoein',url:'https://imoein.com/',inLanguage:['fa','en'],
        publisher:{'@id':'https://imoein.com/#person'}}
    });
    const copyright = $('#landing-copyright');
    if (copyright) copyright.textContent='© ' + new Intl.NumberFormat(lang==='fa'?'fa-IR':'en-GB',{useGrouping:false}).format(new Date().getFullYear())+' '+t.copyright;
  };
  const firstHero = document.getElementById('landing-hero-image');
  const originalHero = {
    src:firstHero?.getAttribute('src'),
    srcset:firstHero?.getAttribute('srcset'),
    sizes:firstHero?.getAttribute('sizes')
  };
  const safeImageUrl = value => {
    if (typeof value !== 'string' || !value.trim() || !validHref(value)) return null;
    return value.startsWith('/assets/') || value.startsWith('https://') ? value : null;
  };
  const syncHomeImages = () => {
    const images=homeContent()?.media;
    if (!images) return;
    const hero=document.getElementById('landing-hero-image');
    const requested=safeImageUrl(images.heroPortrait);
    if (hero) hero.alt = lang === 'en' ? 'Portrait of Moein Ghezelbash' : 'پرتره معین قزلباش';
    if (hero && requested) {
      if (hero.getAttribute('src') !== requested) hero.src=requested;
      if (requested === originalHero.src) {
        if (originalHero.srcset) hero.setAttribute('srcset',originalHero.srcset);
        if (originalHero.sizes) hero.setAttribute('sizes',originalHero.sizes);
      } else {
        hero.removeAttribute('srcset');
        hero.removeAttribute('sizes');
      }
    }
    for (const [key,id] of [
      ['aboutIcon','landing-about-icon'],['projectsIcon','landing-projects-icon'],
      ['resumeIcon','landing-resume-icon']
    ]) {
      const img=document.getElementById(id);
      const src=safeImageUrl(images[key]);
      if (img && src && img.getAttribute('src')!==src) img.src=src;
    }
  };
  const applyLandingCopy = () => {
    const t=currentCopy();
    const guide = document.querySelector('.landing-product-management > a');
    if (guide) guide.href = lang === 'en' ? '/en/product-management.html' : '/product-management.html';
    $$('[data-i18n]').forEach(el=>{
      const key=el.dataset.i18n;
      if (Object.hasOwn(t,key)) el.textContent=t[key];
    });
    $$('[data-local-link]').forEach(el=>{
      const dest=localHref(el.dataset.localLink);
      if (!dest) return;
      el.href=dest;
      if (dest.startsWith('https://')) {
        el.target='_blank';
        el.rel='noopener noreferrer';
      } else {
        el.removeAttribute('target');
        el.removeAttribute('rel');
      }
    });
    updateMeta();
    syncHomeImages();
  };
  const renderLocale = () => {
    document.documentElement.lang=lang;
    document.documentElement.dir=lang==='fa'?'rtl':'ltr';
    document.body.classList.toggle('locale-fa',lang==='fa');
    document.body.classList.toggle('locale-en',lang==='en');
    applyLandingCopy();
    renderLanguageControl();
    renderProjects();
    window.renderHomeCollaborations?.(siteData, lang);
    const blogReady = renderBlog();
    document.querySelector('.landing-marquee-shell')?.setAttribute('aria-label',
      lang === 'fa' ? 'لوگوهای همکاری‌های حرفه‌ای' : 'Professional collaborations and brands');
    document.documentElement.classList.remove('landing-initializing');
    return blogReady;
  };
  const setLocale = (requested) => {
    if (lang===requested) return;
    try {localStorage.setItem('site-locale',requested);}catch(_){}
    location.assign((requested==='en'?'/en/':'/')+location.hash);
  };
  window.addEventListener('popstate',()=>{
    const requested=new URLSearchParams(location.search).get('lang');
    lang=location.pathname.startsWith('/en/')?'en':'fa';
    renderLocale();
  });
  // First paint is localized without waiting for either content request.
  renderLocale();
  fetch('/resume/site-data.json?v=home-projects-20261210-r6', {cache:'no-cache'})
    .then(response=>response.ok?response.json():Promise.reject())
    .then(data=>{
      siteData=data;
      applyLandingCopy();
      updateSocial();
      renderProjects();
      window.renderHomeCollaborations?.(siteData, lang);
      // When site-data arrives, reapply Studio labels without a second
      // network request or a brief flash of the entire article section.
      if (journalCache?.lang === lang) paintJournal(journalCache.posts);
    })
    .catch(()=>{
      $('#landing-independent-grid').replaceChildren(
        node('p','landing-featured-loading',currentCopy().projectError));
      document.getElementById('landing-collaborations').hidden = true;
    });
  // The static hero and navigation paint immediately. Dynamic sections
  // populate in place and never hold the first page paint hostage.
})();