/**
 * Cethos Components - Embeddable Header/Footer Web Components
 * Version: 1.1.0
 *
 * Usage:
 * <script src="https://cethos.com/embed/cethos-components.js"></script>
 * <cethos-header></cethos-header>
 * <cethos-footer></cethos-footer>
 */

(function() {
  'use strict';

  // Configuration
  const CONFIG = {
    version: '1.4.0',
    baseUrl: 'https://cethos.com',
    assets: {
      logoLight: 'https://lmzoyezvsjgsxveoakdr.supabase.co/storage/v1/object/public/web-assets/final_logo_light_bg_cethosAsset%201.svg',
      logoDark: 'https://lmzoyezvsjgsxveoakdr.supabase.co/storage/v1/object/public/web-assets/final_logo_dark_bg_cethosAsset%202.svg'
    },
    contact: {
      phone: '(587) 600-0786',
      email: 'info@cethos.com'
    },
    colors: {
      navy: '#0C2340',
      teal: '#0891B2',
      tealHover: '#06B6D4',
      white: '#FFFFFF',
      gray: '#F8FAFC',
      textDark: '#111827',
      textGray: '#4B5563',
      textLight: '#6B7280',
      border: '#E5E7EB'
    }
  };

  // DB-driven navigation translations (fetched from /api/i18n/nav-translations)
  // Keyed by locale code, populated by _fetchNavTranslations()
  const _navTranslationsCache = {};

  function t(text, locale) {
    if (!locale || locale === 'en') return text;
    const translations = _navTranslationsCache[locale];
    return translations?.[text] || text;
  }

  // Navigation Structure (matches main site)
  const NAVIGATION = {
    services: [
      { label: 'Life Sciences Translation', href: '/services/lifesciences', description: 'Clinical trials, regulatory, pharmaceutical' },
      { label: 'Certified Translation', href: '/services/certified', description: 'Immigration, legal documents' },
      { label: 'Apostille Services', href: '/services/apostille', description: 'Hague Convention authentication, Canada-wide' },
      { label: 'Business Translation', href: '/services/business', description: 'Corporate and commercial documents' },
      { label: 'Software Localization', href: '/services/software', description: 'Apps, websites, and software' },
      { label: 'Multimedia Translation', href: '/services/multimedia', description: 'Video, audio, and subtitles' },
      { label: 'Interpretation Services', href: '/services/interpretation', description: 'On-site and remote interpretation' },
      { label: 'Translation by Language', href: '/services/languages', description: '200+ languages available' },
      { label: 'Transcription Services', href: '/services/transcription', description: 'Audio and video transcription' }
    ],
    industries: [
      { label: 'Pharmaceutical', href: '/industries/pharmaceutical' },
      { label: 'Energy & Mining', href: '/industries/energy-mining' },
      { label: 'Legal', href: '/industries/legal' },
      { label: 'Technology', href: '/industries/technology' },
      { label: 'Finance', href: '/industries/finance' },
      { label: 'Gaming', href: '/industries/gaming' },
      { label: 'E-commerce', href: '/industries/ecommerce' },
      { label: 'Manufacturing', href: '/industries/manufacturing' },
      { label: 'Oil & Gas', href: '/industries/oil-gas' },
      { label: 'Government', href: '/industries/government' },
      { label: 'Healthcare', href: '/industries/healthcare' }
    ],
    main: [
      { label: 'Blog', href: '/blog' },
      { label: 'About', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' }
    ],
    footer: {
      services: [
        { label: 'Life Sciences', href: '/services/lifesciences' },
        { label: 'Certified Translation', href: '/services/certified' },
        { label: 'Apostille Services', href: '/services/apostille' },
        { label: 'Business', href: '/services/business' },
        { label: 'Software', href: '/services/software' },
        { label: 'Multimedia', href: '/services/multimedia' },
        { label: 'Interpretation', href: '/services/interpretation' },
        { label: 'Languages', href: '/services/languages' },
        { label: 'Transcription', href: '/services/transcription' }
      ],
      company: [
        { label: 'About Us', href: '/about' },
        { label: 'Careers', href: '/careers' },
        { label: 'Research Panel', href: '/research' },
        { label: 'News', href: '/blog' },
        { label: 'Contact', href: '/contact' }
      ],
      industries: [
        { label: 'Pharmaceutical', href: '/industries/pharmaceutical' },
        { label: 'Energy & Mining', href: '/industries/energy-mining' },
        { label: 'Legal', href: '/industries/legal' },
        { label: 'Technology', href: '/industries/technology' },
        { label: 'Finance', href: '/industries/finance' },
        { label: 'Healthcare', href: '/industries/healthcare' }
      ],
      locations: [
        { label: 'Calgary', href: '/locations/calgary' },
        { label: 'Edmonton', href: '/locations/edmonton' },
        { label: 'Toronto', href: '/locations/toronto' },
        { label: 'Vancouver', href: '/locations/vancouver' },
        { label: 'Ottawa', href: '/locations/ottawa' },
        { label: 'Montreal', href: '/locations/montreal' },
        { label: 'Winnipeg', href: '/locations/winnipeg' },
        { label: 'Halifax', href: '/locations/halifax' },
        { label: 'Saskatoon', href: '/locations/saskatoon' }
      ],
      legal: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Cookie Policy', href: '/cookies' }
      ]
    }
  };

  // Auto-load Google Fonts if not present
  if (!document.querySelector('link[href*="Plus+Jakarta+Sans"]')) {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }

  // Helper function to resolve URLs
  // When running on the same origin (e.g., cethos.com or localhost), use relative paths
  const isSameOrigin = typeof window !== 'undefined' &&
    (window.location.origin === CONFIG.baseUrl ||
      // The live site is served from www.cethos.com, which is not CONFIG.baseUrl:
      // without this, the header fetched https://cethos.com/api/i18n/locales
      // cross-origin, the request failed (redirect + no CORS) and the language
      // switcher and translated nav labels never appeared.
      window.location.hostname === 'www.cethos.com' ||
      window.location.hostname.endsWith('.vercel.app') ||
      window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  function resolveUrl(path) {
    if (path.startsWith('http')) return path;
    if (isSameOrigin) return path;
    return CONFIG.baseUrl + path;
  }

  // SVG Icons
  const ICONS = {
    chevronDown: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>`,
    menu: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`,
    close: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
    mail: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
    phone: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
    linkedin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
    twitter: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"></path><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path></svg>`,
    mapPin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
    proz: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"></rect><text x="12" y="16.5" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor" stroke="none" font-family="sans-serif">Pz</text></svg>`,
    globe: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`
  };

  // Fallback languages (used until API responds)
  const FALLBACK_LANGUAGES = [
    { code: 'en', label: 'English', shortLabel: 'EN' }
  ];

  // Cache for published locales (shared across instances)
  let _publishedLocalesCache = null;
  let _publishedLocalesPromise = null;

  // One shared request for the published locales (header and footer).
  function loadPublishedLocales() {
    if (!_publishedLocalesPromise) {
      const apiUrl = isSameOrigin ? '/api/i18n/locales' : CONFIG.baseUrl + '/api/i18n/locales';
      _publishedLocalesPromise = fetch(apiUrl)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => (data && data.locales && data.locales.length > 0 ? data.locales : null))
        .catch(() => null); // Silently fail — keep fallback (English only, selector hidden)
    }
    return _publishedLocalesPromise;
  }

  /**
   * CethosHeader Web Component
   */
  class CethosHeader extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._isScrolled = false;
      this._isMobileMenuOpen = false;
      this._openDropdown = null;
      this._isLangDropdownOpen = false;
      this._languages = _publishedLocalesCache || FALLBACK_LANGUAGES;
      this._boundHandleScroll = this._handleScroll.bind(this);
      this._boundHandleClickOutside = this._handleClickOutside.bind(this);
    }

    static get observedAttributes() {
      return ['current-site', 'hide-cta', 'theme', 'cta-type', 'locale'];
    }

    connectedCallback() {
      this.render();
      window.addEventListener('scroll', this._boundHandleScroll);
      document.addEventListener('click', this._boundHandleClickOutside);
      this._fetchPublishedLocales();
    }

    async _fetchPublishedLocales() {
      // One shared request for every header instance. Before, a header that
      // connected while another instance's request was in flight returned early
      // and never re-rendered, so it kept the English-only fallback and the
      // language switcher never appeared (React re-mounts the header on load).
      const locales = await loadPublishedLocales();
      if (!locales) return;
      _publishedLocalesCache = locales;
      this._languages = locales;
      // Fetch nav translations for non-English locales, then re-render
      await this._fetchNavTranslations();
      if (this.isConnected) this.render();
    }

    async _fetchNavTranslations() {
      const currentLocale = this._getCurrentLocale();
      if (currentLocale === 'en' || _navTranslationsCache[currentLocale]) return;

      try {
        const apiUrl = isSameOrigin
          ? '/api/i18n/nav-translations?locale=' + currentLocale
          : CONFIG.baseUrl + '/api/i18n/nav-translations?locale=' + currentLocale;
        const res = await fetch(apiUrl);
        if (!res.ok) return;
        const data = await res.json();
        if (data.translations) {
          _navTranslationsCache[currentLocale] = data.translations;
        }
      } catch (e) {
        // Silently fail — English fallback
      }
    }

    disconnectedCallback() {
      window.removeEventListener('scroll', this._boundHandleScroll);
      document.removeEventListener('click', this._boundHandleClickOutside);
    }

    attributeChangedCallback() {
      this.render();
    }

    /**
     * Get user session data from localStorage or cookies
     * @returns {Object} Session object with isLoggedIn, isAdmin, and email properties
     */
    getUserSession() {
      try {
        // Check localStorage for Supabase session
        const storageKeys = [
          'cethos_session',
          'supabase.auth.token',
          'sb-lmzoyezvsjgsxveoakdr-auth-token'
        ];

        for (const key of storageKeys) {
          const data = localStorage.getItem(key);
          if (data) {
            const parsed = JSON.parse(data);
            const user = parsed?.user || parsed?.currentSession?.user || parsed;

            if (user?.email) {
              const role = user?.user_metadata?.role ||
                           user?.app_metadata?.role ||
                           user?.role ||
                           'customer';

              return {
                isLoggedIn: true,
                isAdmin: ['admin', 'super_admin'].includes(role),
                email: user.email
              };
            }
          }
        }

        // Fallback: check cookies
        const getCookie = (name) => {
          const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
          return match ? match[2] : null;
        };

        if (getCookie('cethos_logged_in') === 'true') {
          return {
            isLoggedIn: true,
            isAdmin: getCookie('cethos_role') === 'admin',
            email: getCookie('cethos_email') || ''
          };
        }

        return { isLoggedIn: false, isAdmin: false, email: '' };

      } catch (e) {
        console.warn('Error checking session:', e);
        return { isLoggedIn: false, isAdmin: false, email: '' };
      }
    }

    /**
     * Generate login/dashboard/admin button HTML based on user session
     * @param {boolean} isMobile - Whether this is for the mobile menu
     * @returns {string} HTML string for the button
     */
    getLoginButton(isMobile = false) {
      const session = this.getUserSession();
      const baseUrl = CONFIG.baseUrl;
      const className = isMobile ? 'mobile-cta' : 'cta-button';
      const locale = this._getCurrentLocale();

      if (session.isLoggedIn) {
        if (session.isAdmin) {
          return `<a href="${baseUrl}/admin" class="${className} admin-btn">${t('Admin Panel', locale)}</a>`;
        }
        return `<a href="https://portal.cethos.com/dashboard" class="${className} dashboard-btn">${t('Dashboard', locale)}</a>`;
      }

      return `<a href="https://portal.cethos.com" class="${className}">${t('Login', locale)}</a>`;
    }

    _handleScroll() {
      const shouldBeScrolled = window.scrollY > 20;
      if (shouldBeScrolled !== this._isScrolled) {
        this._isScrolled = shouldBeScrolled;
        const header = this.shadowRoot.querySelector('.header');
        if (header) {
          header.classList.toggle('scrolled', this._isScrolled);
        }
      }
    }

    _handleClickOutside(event) {
      const mobileLangDropdown = this.shadowRoot.querySelector('.mobile-lang-dropdown.open');
      if (mobileLangDropdown && !event.composedPath().includes(this.shadowRoot.querySelector('.mobile-lang'))) {
        mobileLangDropdown.classList.remove('open');
        const btn = this.shadowRoot.querySelector('.mobile-lang-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
      if (!this.contains(event.target)) {
        if (this._openDropdown) {
          this._openDropdown = null;
          this._updateDropdowns();
        }
        if (this._isLangDropdownOpen) {
          this._isLangDropdownOpen = false;
          const dropdown = this.shadowRoot.querySelector('.lang-dropdown');
          if (dropdown) dropdown.classList.remove('open');
        }
      }
    }

    _toggleDropdown(name) {
      this._openDropdown = this._openDropdown === name ? null : name;
      this._updateDropdowns();
    }

    _updateDropdowns() {
      const dropdowns = this.shadowRoot.querySelectorAll('.dropdown-menu');
      const triggers = this.shadowRoot.querySelectorAll('.dropdown-trigger');

      dropdowns.forEach(dropdown => {
        const isOpen = dropdown.dataset.name === this._openDropdown;
        dropdown.classList.toggle('open', isOpen);
      });

      triggers.forEach(trigger => {
        const isOpen = trigger.dataset.name === this._openDropdown;
        const chevron = trigger.querySelector('.chevron');
        if (chevron) {
          chevron.classList.toggle('rotated', isOpen);
        }
      });
    }

    _toggleMobileMenu() {
      this._isMobileMenuOpen = !this._isMobileMenuOpen;
      const mobileMenu = this.shadowRoot.querySelector('.mobile-menu');
      const overlay = this.shadowRoot.querySelector('.mobile-overlay');

      if (mobileMenu) {
        mobileMenu.classList.toggle('open', this._isMobileMenuOpen);
      }
      if (overlay) {
        overlay.classList.toggle('open', this._isMobileMenuOpen);
      }

      // Prevent body scroll when menu is open
      document.body.style.overflow = this._isMobileMenuOpen ? 'hidden' : '';
    }

    _toggleMobileSection(name) {
      const section = this.shadowRoot.querySelector(`.mobile-section[data-name="${name}"]`);
      const content = section?.querySelector('.mobile-section-content');
      const chevron = section?.querySelector('.chevron');

      if (content && chevron) {
        const isOpen = content.classList.contains('open');
        content.classList.toggle('open', !isOpen);
        chevron.classList.toggle('rotated', !isOpen);
      }
    }

    _getCurrentLocale() {
      // Check attribute first, then detect from URL
      const attr = this.getAttribute('locale');
      if (attr && this._languages.some(l => l.code === attr)) return attr;
      if (typeof window !== 'undefined') {
        const path = window.location.pathname;
        // Check known locale prefixes from URL
        const match = path.match(/^\/([a-z]{2})(\/|$)/);
        if (match && match[1] !== 'en') {
          return match[1];
        }
      }
      return 'en';
    }

    _getLanguageSwitchUrl(targetLocale) {
      const currentLocale = this._getCurrentLocale();
      let path = window.location.pathname;

      // Strip current locale prefix if present
      if (currentLocale !== 'en') {
        const prefix = '/' + currentLocale;
        if (path === prefix) {
          path = '/';
        } else if (path.startsWith(prefix + '/')) {
          path = path.substring(prefix.length);
        }
      }

      // Add target locale prefix (English = no prefix)
      if (targetLocale === 'en') {
        return path || '/';
      }
      return '/' + targetLocale + path;
    }

    _toggleLangDropdown() {
      this._isLangDropdownOpen = !this._isLangDropdownOpen;
      const dropdown = this.shadowRoot.querySelector('.lang-dropdown');
      if (dropdown) {
        dropdown.classList.toggle('open', this._isLangDropdownOpen);
      }
    }

    render() {
      const currentSite = this.getAttribute('current-site') || '';
      const hideCta = this.hasAttribute('hide-cta');
      const theme = this.getAttribute('theme') || 'light';
      const ctaType = this.getAttribute('cta-type') || 'login';
      const isDark = theme === 'dark';
      const currentLocale = this._getCurrentLocale();

      // CTA configuration
      const ctaConfig = {
        login: { label: 'Login', href: 'https://portal.cethos.com' },
        quote: { label: 'Get a Quote', href: resolveUrl('/get-quote') }
      };
      const cta = ctaConfig[ctaType] || ctaConfig.login;

      const styles = `
        :host {
          display: block;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 9999;
          background: ${isDark ? CONFIG.colors.navy : CONFIG.colors.white};
          transition: box-shadow 0.3s ease;
          height: 80px;
        }

        .header.scrolled {
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }

        .header-container {
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 32px;
          height: 100%;
        }

        .header-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
        }

        .logo {
          display: flex;
          align-items: center;
          text-decoration: none;
        }

        .logo img {
          height: 36px;
          width: auto;
        }

        @media (min-width: 768px) {
          .logo img {
            height: 38px;
          }
        }

        @media (min-width: 1024px) {
          .logo img {
            height: 40px;
          }
        }

        .desktop-nav {
          display: none;
          align-items: center;
          gap: 4px;
        }

        @media (min-width: 768px) {
          .desktop-nav {
            display: flex;
          }
        }

        .nav-item {
          position: relative;
        }

        .nav-link,
        .dropdown-trigger {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 8px 16px;
          font-size: 16px;
          font-weight: 500;
          color: ${isDark ? 'rgba(255,255,255,0.9)' : CONFIG.colors.navy};
          text-decoration: none;
          background: none;
          border: none;
          cursor: pointer;
          transition: color 0.2s ease;
          font-family: inherit;
        }

        .nav-link:hover,
        .dropdown-trigger:hover {
          color: ${CONFIG.colors.teal};
        }

        .nav-link.active {
          color: ${CONFIG.colors.teal};
        }

        .chevron {
          transition: transform 0.2s ease;
          display: flex;
        }

        .chevron.rotated {
          transform: rotate(180deg);
        }

        .dropdown-menu {
          position: absolute;
          top: 100%;
          left: 0;
          margin-top: 8px;
          min-width: 280px;
          background: ${CONFIG.colors.white};
          border-radius: 10px;
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
          border: 1px solid ${CONFIG.colors.border};
          opacity: 0;
          visibility: hidden;
          transform: translateY(10px);
          transition: all 0.2s ease;
          overflow: visible;
        }

        /* Hover bridge to prevent dropdown from closing when moving mouse to menu */
        .dropdown-menu::before {
          content: '';
          position: absolute;
          top: -20px;
          left: 0;
          right: 0;
          height: 20px;
          background: transparent;
        }

        .dropdown-menu.open {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .dropdown-item {
          display: block;
          padding: 12px 16px;
          color: ${CONFIG.colors.navy};
          text-decoration: none;
          transition: all 0.15s ease;
          border-bottom: 1px solid ${CONFIG.colors.border};
        }

        .dropdown-item:last-child {
          border-bottom: none;
        }

        .dropdown-item:hover {
          background: ${CONFIG.colors.gray};
          color: ${CONFIG.colors.teal};
        }

        .dropdown-item-label {
          font-size: 15px;
          font-weight: 500;
        }

        .dropdown-item-description {
          font-size: 13px;
          color: ${CONFIG.colors.textLight};
          margin-top: 2px;
        }

        .cta-button {
          display: none;
          padding: 12px 24px;
          background: ${CONFIG.colors.teal};
          color: ${CONFIG.colors.white};
          font-size: 15px;
          font-weight: 500;
          text-decoration: none;
          border-radius: 8px;
          transition: background 0.2s ease;
          margin-left: 16px;
        }

        @media (min-width: 768px) {
          .cta-button {
            display: inline-flex;
          }
        }

        .cta-button:hover {
          background: ${CONFIG.colors.tealHover};
        }

        /* Dashboard button variant */
        .cta-button.dashboard-btn,
        .mobile-cta.dashboard-btn {
          background: ${CONFIG.colors.teal};
          color: ${CONFIG.colors.white};
        }

        .cta-button.dashboard-btn:hover,
        .mobile-cta.dashboard-btn:hover {
          background: ${CONFIG.colors.tealHover};
        }

        /* Admin button variant */
        .cta-button.admin-btn,
        .mobile-cta.admin-btn {
          background: ${CONFIG.colors.navy};
          color: ${CONFIG.colors.white};
        }

        .cta-button.admin-btn:hover,
        .mobile-cta.admin-btn:hover {
          background: #0a1c33;
        }

        /* Language Selector — Desktop dropdown */
        .lang-selector {
          position: relative;
          display: none;
          align-items: center;
          margin-left: 12px;
        }

        @media (min-width: 768px) {
          .lang-selector {
            display: flex;
          }
        }

        .lang-select {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 10px;
          background: ${isDark ? 'rgba(255,255,255,0.08)' : CONFIG.colors.gray};
          border: 1px solid ${isDark ? 'rgba(255,255,255,0.15)' : CONFIG.colors.border};
          border-radius: 6px;
          cursor: pointer;
          color: ${isDark ? 'rgba(255,255,255,0.9)' : CONFIG.colors.textDark};
          font-family: inherit;
          font-size: 13px;
          font-weight: 500;
          transition: all 0.2s ease;
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
          outline: none;
        }

        .lang-select:hover,
        .lang-select:focus {
          border-color: ${CONFIG.colors.teal};
          color: ${CONFIG.colors.teal};
        }

        .lang-select .globe-icon {
          display: flex;
          opacity: 0.6;
        }

        .lang-select:hover .globe-icon {
          opacity: 1;
        }

        .lang-dropdown {
          position: absolute;
          top: 100%;
          right: 0;
          margin-top: 6px;
          min-width: 150px;
          background: ${CONFIG.colors.white};
          border-radius: 8px;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
          border: 1px solid ${CONFIG.colors.border};
          opacity: 0;
          visibility: hidden;
          transform: translateY(8px);
          transition: all 0.2s ease;
          overflow: hidden;
          z-index: 100;
        }

        .lang-dropdown::before {
          content: '';
          position: absolute;
          top: -10px;
          left: 0;
          right: 0;
          height: 10px;
          background: transparent;
        }

        .lang-dropdown.open {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .lang-option {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 9px 14px;
          color: ${CONFIG.colors.navy};
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          transition: all 0.15s ease;
          border-bottom: 1px solid ${CONFIG.colors.border};
        }

        .lang-option:last-child {
          border-bottom: none;
        }

        .lang-option:hover {
          background: ${CONFIG.colors.gray};
          color: ${CONFIG.colors.teal};
        }

        .lang-option.active {
          color: ${CONFIG.colors.teal};
          background: rgba(8, 145, 178, 0.05);
        }

        .lang-option .lang-check {
          margin-left: auto;
          color: ${CONFIG.colors.teal};
          font-size: 12px;
        }

        /* Mobile language selector */
        .mobile-lang-selector {
          display: flex;
          gap: 0;
          margin: 16px 24px;
          border: 1px solid ${CONFIG.colors.border};
          border-radius: 10px;
          overflow: hidden;
        }

        .mobile-lang-option {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          color: ${CONFIG.colors.textGray};
          background: ${CONFIG.colors.white};
          border: none;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: inherit;
        }

        .mobile-lang-option + .mobile-lang-option {
          border-left: 1px solid ${CONFIG.colors.border};
        }

        .mobile-lang-option.active {
          background: ${CONFIG.colors.teal};
          color: ${CONFIG.colors.white};
        }

        .mobile-lang-option:not(.active):hover {
          background: ${CONFIG.colors.gray};
        }

        /* Mobile top-bar language button */
        .mobile-actions {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .mobile-lang {
          position: relative;
        }

        .mobile-lang-btn {
          display: flex;
          align-items: center;
          gap: 5px;
          height: 36px;
          padding: 0 10px;
          background: ${isDark ? 'rgba(255,255,255,0.08)' : CONFIG.colors.gray};
          border: 1px solid ${isDark ? 'rgba(255,255,255,0.15)' : CONFIG.colors.border};
          border-radius: 6px;
          cursor: pointer;
          color: ${isDark ? 'rgba(255,255,255,0.9)' : CONFIG.colors.textDark};
          font-family: inherit;
          font-size: 13px;
          font-weight: 600;
        }

        .mobile-lang-btn .globe-icon svg {
          width: 16px;
          height: 16px;
        }

        .mobile-lang-dropdown {
          position: absolute;
          top: 100%;
          right: 0;
          margin-top: 6px;
          min-width: 150px;
          background: ${CONFIG.colors.white};
          border-radius: 8px;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
          border: 1px solid ${CONFIG.colors.border};
          overflow: hidden;
          z-index: 100;
          display: none;
        }

        .mobile-lang-dropdown.open {
          display: block;
        }

        @media (min-width: 768px) {
          .mobile-lang {
            display: none;
          }
        }

        /* Mobile Menu Button */
        .mobile-menu-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          background: none;
          border: none;
          cursor: pointer;
          color: ${isDark ? CONFIG.colors.white : CONFIG.colors.navy};
          border-radius: 8px;
          transition: background 0.2s ease;
        }

        .mobile-menu-button:hover {
          background: ${isDark ? 'rgba(255,255,255,0.1)' : CONFIG.colors.gray};
        }

        @media (min-width: 768px) {
          .mobile-menu-button {
            display: none;
          }
        }

        /* Mobile Menu Overlay */
        .mobile-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 9998;
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
        }

        .mobile-overlay.open {
          opacity: 1;
          visibility: visible;
        }

        /* Mobile Menu */
        .mobile-menu {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          background: ${CONFIG.colors.white};
          z-index: 10000;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.3s ease, visibility 0.3s ease;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
        }

        .mobile-menu.open {
          opacity: 1;
          visibility: visible;
        }

        .mobile-menu-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 24px;
          border-bottom: 1px solid ${CONFIG.colors.border};
        }

        .mobile-menu-header .logo img {
          height: 32px;
        }

        .mobile-close-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: none;
          border: none;
          cursor: pointer;
          color: ${CONFIG.colors.navy};
          border-radius: 8px;
          transition: background 0.2s ease;
        }

        .mobile-close-button:hover {
          background: ${CONFIG.colors.gray};
        }

        .mobile-menu-content {
          flex: 1;
          padding: 24px;
          overflow-y: auto;
        }

        .mobile-section {
          margin-bottom: 0;
        }

        .mobile-section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 0;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          font-size: 18px;
          font-weight: 500 !important;
          color: ${CONFIG.colors.navy};
          border: none;
          background: none;
          width: 100%;
          cursor: pointer;
          transition: color 0.2s ease;
          border-bottom: 1px solid ${CONFIG.colors.border};
        }

        .mobile-section-header:hover {
          color: ${CONFIG.colors.teal};
        }

        .mobile-section-content {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease;
        }

        .mobile-section-content.open {
          max-height: 500px;
        }

        .mobile-nav-link {
          display: block;
          padding: 12px 0;
          font-size: 16px;
          color: ${CONFIG.colors.navy};
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .mobile-nav-link:hover {
          color: ${CONFIG.colors.teal};
        }

        .mobile-main-link {
          display: block;
          padding: 16px 0;
          font-size: 18px;
          font-weight: 500;
          color: ${CONFIG.colors.navy};
          text-decoration: none;
          border-bottom: 1px solid ${CONFIG.colors.border};
          transition: color 0.2s ease;
        }

        .mobile-main-link:hover {
          color: ${CONFIG.colors.teal};
        }

        .mobile-cta {
          display: block;
          width: 100%;
          padding: 16px;
          margin-top: 24px;
          background: ${CONFIG.colors.teal};
          color: ${CONFIG.colors.white};
          font-size: 16px;
          font-weight: 600;
          text-decoration: none;
          text-align: center;
          border-radius: 10px;
          transition: background 0.2s ease;
        }

        .mobile-cta:hover {
          background: ${CONFIG.colors.tealHover};
        }

        /* Spacer */
        .header-spacer {
          height: 80px;
        }
      `;

      // Localize URL: add locale prefix for non-English
      const localizeUrl = (href) => {
        const resolved = resolveUrl(href);
        if (currentLocale === 'en' || !isSameOrigin) return resolved;
        return '/' + currentLocale + resolved;
      };

      const servicesDropdown = NAVIGATION.services.map(item => `
        <a href="${localizeUrl(item.href)}" class="dropdown-item">
          <div class="dropdown-item-label">${t(item.label, currentLocale)}</div>
          ${item.description ? `<div class="dropdown-item-description">${t(item.description, currentLocale)}</div>` : ''}
        </a>
      `).join('');

      const industriesDropdown = NAVIGATION.industries.map(item => `
        <a href="${localizeUrl(item.href)}" class="dropdown-item">
          <div class="dropdown-item-label">${t(item.label, currentLocale)}</div>
        </a>
      `).join('');

      const mainNavLinks = NAVIGATION.main.map(item => `
        <a href="${localizeUrl(item.href)}" class="nav-link">${t(item.label, currentLocale)}</a>
      `).join('');

      const mobileServicesLinks = NAVIGATION.services.map(item => `
        <a href="${localizeUrl(item.href)}" class="mobile-nav-link">${t(item.label, currentLocale)}</a>
      `).join('');

      const mobileIndustriesLinks = NAVIGATION.industries.map(item => `
        <a href="${localizeUrl(item.href)}" class="mobile-nav-link">${t(item.label, currentLocale)}</a>
      `).join('');

      const mobileMainLinks = NAVIGATION.main.map(item => `
        <a href="${localizeUrl(item.href)}" class="mobile-main-link">${t(item.label, currentLocale)}</a>
      `).join('');

      this.shadowRoot.innerHTML = `
        <style>${styles}</style>

        <header class="header ${this._isScrolled ? 'scrolled' : ''}">
          <div class="header-container">
            <nav class="header-nav">
              <a href="${isSameOrigin ? (currentLocale && currentLocale !== 'en' ? '/' + currentLocale : '/') : CONFIG.baseUrl}" class="logo">
                <img src="${isDark ? CONFIG.assets.logoDark : CONFIG.assets.logoLight}" alt="Cethos Solutions Inc.">
              </a>

              <div class="desktop-nav">
                <div class="nav-item">
                  <button class="dropdown-trigger" data-name="services">
                    ${t('Services', currentLocale)}
                    <span class="chevron">${ICONS.chevronDown}</span>
                  </button>
                  <div class="dropdown-menu" data-name="services">
                    ${servicesDropdown}
                  </div>
                </div>

                <div class="nav-item">
                  <button class="dropdown-trigger" data-name="industries">
                    ${t('Industries', currentLocale)}
                    <span class="chevron">${ICONS.chevronDown}</span>
                  </button>
                  <div class="dropdown-menu" data-name="industries">
                    ${industriesDropdown}
                  </div>
                </div>

                ${mainNavLinks}

                ${!hideCta ? this.getLoginButton(false) : ''}

                ${this._languages.length > 1 ? `
                <div class="lang-selector">
                  <button class="lang-select" aria-label="Select language">
                    <span class="globe-icon">${ICONS.globe}</span>
                    <span>${(this._languages.find(l => l.code === currentLocale) || this._languages[0])?.shortLabel || 'EN'}</span>
                    <span class="chevron">${ICONS.chevronDown}</span>
                  </button>
                  <div class="lang-dropdown">
                    ${this._languages.map(lang => `
                      <a href="${this._getLanguageSwitchUrl(lang.code)}" class="lang-option ${lang.code === currentLocale ? 'active' : ''}" data-locale="${lang.code}">
                        <span>${lang.label}</span>
                        ${lang.code === currentLocale ? '<span class="lang-check">&#10003;</span>' : ''}
                      </a>
                    `).join('')}
                  </div>
                </div>
                ` : ''}
              </div>

              <div class="mobile-actions">
                ${this._languages.length > 1 ? `
                <div class="mobile-lang">
                  <button class="mobile-lang-btn" aria-label="Select language" aria-haspopup="true" aria-expanded="false">
                    <span class="globe-icon">${ICONS.globe}</span>
                    <span>${(this._languages.find(l => l.code === currentLocale) || this._languages[0])?.shortLabel || 'EN'}</span>
                  </button>
                  <div class="mobile-lang-dropdown">
                    ${this._languages.map(lang => `
                      <a href="${this._getLanguageSwitchUrl(lang.code)}" class="lang-option ${lang.code === currentLocale ? 'active' : ''}" data-locale="${lang.code}" hreflang="${lang.code}">
                        <span>${lang.label}</span>
                        ${lang.code === currentLocale ? '<span class="lang-check">&#10003;</span>' : ''}
                      </a>
                    `).join('')}
                  </div>
                </div>
                ` : ''}
                <button class="mobile-menu-button" aria-label="Open menu">
                  ${ICONS.menu}
                </button>
              </div>
            </nav>
          </div>
        </header>

        <div class="mobile-overlay"></div>

        <div class="mobile-menu">
          <div class="mobile-menu-header">
            <a href="${isSameOrigin ? (currentLocale && currentLocale !== 'en' ? '/' + currentLocale : '/') : CONFIG.baseUrl}" class="logo">
              <img src="${CONFIG.assets.logoLight}" alt="Cethos Solutions Inc.">
            </a>
            <button class="mobile-close-button" aria-label="Close menu">
              ${ICONS.close}
            </button>
          </div>

          <div class="mobile-menu-content">
            <div class="mobile-section" data-name="services">
              <button class="mobile-section-header">
                ${t('Services', currentLocale)}
                <span class="chevron">${ICONS.chevronDown}</span>
              </button>
              <div class="mobile-section-content">
                ${mobileServicesLinks}
              </div>
            </div>

            <div class="mobile-section" data-name="industries">
              <button class="mobile-section-header">
                ${t('Industries', currentLocale)}
                <span class="chevron">${ICONS.chevronDown}</span>
              </button>
              <div class="mobile-section-content">
                ${mobileIndustriesLinks}
              </div>
            </div>

            <div>
              ${mobileMainLinks}
            </div>

            ${this._languages.length > 1 ? `
            <div class="mobile-lang-selector">
              ${this._languages.map(lang => `
                <a href="${this._getLanguageSwitchUrl(lang.code)}" class="mobile-lang-option ${lang.code === currentLocale ? 'active' : ''}" data-locale="${lang.code}">
                  ${lang.label}
                </a>
              `).join('')}
            </div>
            ` : ''}

            ${!hideCta ? this.getLoginButton(true) : ''}
          </div>
        </div>

        <div class="header-spacer"></div>
      `;

      // Attach event listeners
      this._attachEventListeners();
    }

    _attachEventListeners() {
      // Desktop dropdown triggers
      const dropdownTriggers = this.shadowRoot.querySelectorAll('.dropdown-trigger');
      dropdownTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
          e.stopPropagation();
          this._toggleDropdown(trigger.dataset.name);
        });
        trigger.addEventListener('mouseenter', () => {
          this._openDropdown = trigger.dataset.name;
          this._updateDropdowns();
        });
      });

      // Desktop dropdown menus - keep open on hover
      const dropdownMenus = this.shadowRoot.querySelectorAll('.dropdown-menu');
      dropdownMenus.forEach(menu => {
        menu.addEventListener('mouseleave', () => {
          this._openDropdown = null;
          this._updateDropdowns();
        });
      });

      // Nav items container - close when leaving
      const navItems = this.shadowRoot.querySelectorAll('.nav-item');
      navItems.forEach(item => {
        item.addEventListener('mouseleave', () => {
          this._openDropdown = null;
          this._updateDropdowns();
        });
      });

      // Mobile menu button
      const mobileMenuButton = this.shadowRoot.querySelector('.mobile-menu-button');
      if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', () => this._toggleMobileMenu());
      }

      // Mobile close button
      const mobileCloseButton = this.shadowRoot.querySelector('.mobile-close-button');
      if (mobileCloseButton) {
        mobileCloseButton.addEventListener('click', () => this._toggleMobileMenu());
      }

      // Mobile overlay
      const mobileOverlay = this.shadowRoot.querySelector('.mobile-overlay');
      if (mobileOverlay) {
        mobileOverlay.addEventListener('click', () => this._toggleMobileMenu());
      }

      // Mobile section headers
      const mobileSectionHeaders = this.shadowRoot.querySelectorAll('.mobile-section-header');
      mobileSectionHeaders.forEach(header => {
        header.addEventListener('click', () => {
          const section = header.closest('.mobile-section');
          if (section) {
            this._toggleMobileSection(section.dataset.name);
          }
        });
      });

      // Language button in the mobile top bar
      const mobileLangBtn = this.shadowRoot.querySelector('.mobile-lang-btn');
      if (mobileLangBtn) {
        mobileLangBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const dd = this.shadowRoot.querySelector('.mobile-lang-dropdown');
          if (!dd) return;
          const open = !dd.classList.contains('open');
          dd.classList.toggle('open', open);
          mobileLangBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
      }

      // Language dropdown button (desktop)
      const langToggle = this.shadowRoot.querySelector('.lang-select');
      if (langToggle) {
        langToggle.addEventListener('click', (e) => {
          e.stopPropagation();
          this._toggleLangDropdown();
        });
      }

      // Language selector hover behavior (desktop)
      const langSelector = this.shadowRoot.querySelector('.lang-selector');
      if (langSelector) {
        langSelector.addEventListener('mouseenter', () => {
          this._isLangDropdownOpen = true;
          const dropdown = this.shadowRoot.querySelector('.lang-dropdown');
          if (dropdown) dropdown.classList.add('open');
        });
        langSelector.addEventListener('mouseleave', () => {
          this._isLangDropdownOpen = false;
          const dropdown = this.shadowRoot.querySelector('.lang-dropdown');
          if (dropdown) dropdown.classList.remove('open');
        });
      }
    }
  }

  /**
   * CethosFooter Web Component
   */
  class CethosFooter extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
    }

    static get observedAttributes() {
      return ['minimal', 'hide-industries', 'locale'];
    }

    connectedCallback() {
      this.render();
      this._loadLanguages();
    }

    attributeChangedCallback() {
      this.render();
    }

    async _loadLanguages() {
      // Language links only make sense on cethos.com itself
      if (!isSameOrigin) return;
      const locales = await loadPublishedLocales();
      if (!locales || locales.length < 2) return;
      _publishedLocalesCache = locales;
      if (this.isConnected) this.render();
    }

    _getLanguageSwitchUrl(targetLocale) {
      const currentLocale = this._getLocale();
      let path = window.location.pathname;
      if (currentLocale !== 'en') {
        const prefix = '/' + currentLocale;
        if (path === prefix) {
          path = '/';
        } else if (path.startsWith(prefix + '/')) {
          path = path.substring(prefix.length);
        }
      }
      if (targetLocale === 'en') return path || '/';
      return '/' + targetLocale + (path === '/' ? '' : path);
    }

    _languageLinks(currentLocale) {
      const langs = isSameOrigin ? _publishedLocalesCache : null;
      if (!langs || langs.length < 2) return '';
      return `
        <nav class="footer-languages" aria-label="Language">
          <span class="footer-languages-icon">${ICONS.globe}</span>
          ${langs.map(lang => lang.code === currentLocale
            ? `<span class="footer-lang-link active" aria-current="true">${lang.label}</span>`
            : `<a href="${this._getLanguageSwitchUrl(lang.code)}" class="footer-lang-link" hreflang="${lang.code}" lang="${lang.code}">${lang.label}</a>`
          ).join('<span class="footer-lang-sep">&middot;</span>')}
        </nav>
      `;
    }

    _getLocale() {
      const attr = this.getAttribute('locale');
      if (attr) return attr;
      if (typeof window !== 'undefined') {
        const match = window.location.pathname.match(/^\/([a-z]{2})(\/|$)/);
        if (match && match[1] !== 'en') return match[1];
      }
      return 'en';
    }

    render() {
      const minimal = this.hasAttribute('minimal');
      const hideIndustries = this.hasAttribute('hide-industries');
      const currentLocale = this._getLocale();

      const styles = `
        :host {
          display: block;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .footer {
          background: ${CONFIG.colors.navy};
          color: ${CONFIG.colors.white};
        }

        .footer-main {
          padding: 64px 0 48px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 32px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 48px;
        }

        @media (min-width: 640px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .footer-grid {
            grid-template-columns: ${hideIndustries ? '2fr 1fr 1fr 1fr' : '2fr 1fr 1fr 1fr 1fr'};
          }
        }

        /* Brand Column */
        .footer-brand {
          grid-column: 1;
        }

        @media (min-width: 640px) {
          .footer-brand {
            grid-column: span 2;
          }
        }

        @media (min-width: 1024px) {
          .footer-brand {
            grid-column: 1;
          }
        }

        .footer-logo {
          display: inline-block;
          margin-bottom: 24px;
        }

        .footer-logo img {
          height: 40px;
          width: auto;
        }

        @media (min-width: 768px) {
          .footer-logo img {
            width: 180px;
            height: auto;
          }
        }

        .footer-tagline {
          font-size: 16px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.8);
          margin-bottom: 8px;
        }

        .footer-description {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.6);
          margin-bottom: 24px;
          max-width: 320px;
          line-height: 1.6;
        }

        .footer-contact {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-contact-item {
          display: flex;
          align-items: center;
          gap: 12px;
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          font-size: 15px;
          transition: color 0.2s ease;
        }

        .footer-contact-item:hover {
          color: ${CONFIG.colors.white};
        }

        .footer-contact-icon {
          display: flex;
          color: rgba(255, 255, 255, 0.5);
        }

        .footer-social {
          display: flex;
          gap: 12px;
          margin-top: 20px;
        }

        .footer-social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.05);
          color: rgba(255, 255, 255, 0.6);
          border-radius: 8px;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .footer-social-link:hover {
          background: rgba(255, 255, 255, 0.1);
          color: ${CONFIG.colors.white};
        }

        /* Link Columns */
        .footer-column {
          min-width: 0;
        }

        .footer-column-title {
          font-size: 18px;
          font-weight: 600;
          color: ${CONFIG.colors.white};
          margin-bottom: 16px;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-link {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          font-size: 15px;
          transition: color 0.2s ease;
        }

        .footer-link:hover {
          color: ${CONFIG.colors.white};
        }

        /* Bottom Footer */
        .footer-bottom {
          padding: 24px 0;
        }

        .footer-bottom-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        @media (min-width: 768px) {
          .footer-bottom-content {
            flex-direction: row;
            justify-content: space-between;
          }
        }

        .footer-copyright {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.6);
        }

        .footer-legal {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .footer-legal-link {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.6);
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .footer-legal-link:hover {
          color: ${CONFIG.colors.white};
        }

        /* Footer language links */
        .footer-languages {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.6);
        }

        .footer-languages-icon svg {
          width: 16px;
          height: 16px;
          display: block;
        }

        .footer-lang-link {
          color: rgba(255, 255, 255, 0.6);
          text-decoration: none;
          transition: color 0.2s ease;
        }

        a.footer-lang-link:hover {
          color: ${CONFIG.colors.white};
        }

        .footer-lang-link.active {
          color: ${CONFIG.colors.white};
          font-weight: 600;
        }

        /* Minimal Footer */
        .footer-minimal {
          padding: 24px 0;
        }

        .footer-minimal .footer-bottom-content {
          justify-content: center;
          gap: 24px;
        }

        @media (min-width: 768px) {
          .footer-minimal .footer-bottom-content {
            justify-content: space-between;
          }
        }
      `;

      // Localize URL: add locale prefix for non-English
      const localizeUrl = (href) => {
        const resolved = resolveUrl(href);
        if (currentLocale === 'en' || !isSameOrigin) return resolved;
        return '/' + currentLocale + resolved;
      };

      const servicesLinks = NAVIGATION.footer.services.map(item => `
        <li><a href="${localizeUrl(item.href)}" class="footer-link">${t(item.label, currentLocale)}</a></li>
      `).join('');

      const companyLinks = NAVIGATION.footer.company.map(item => `
        <li><a href="${localizeUrl(item.href)}" class="footer-link">${t(item.label, currentLocale)}</a></li>
      `).join('');

      const industriesLinks = NAVIGATION.footer.industries.map(item => `
        <li><a href="${localizeUrl(item.href)}" class="footer-link">${t(item.label, currentLocale)}</a></li>
      `).join('');

      const locationsLinks = NAVIGATION.footer.locations.map(item => `
        <li><a href="${localizeUrl(item.href)}" class="footer-link">${item.label}</a></li>
      `).join('');

      const legalLinks = NAVIGATION.footer.legal.map(item => `
        <a href="${localizeUrl(item.href)}" class="footer-legal-link">${t(item.label, currentLocale)}</a>
      `).join('');

      const currentYear = new Date().getFullYear();

      if (minimal) {
        this.shadowRoot.innerHTML = `
          <style>${styles}</style>

          <footer class="footer footer-minimal">
            <div class="footer-container">
              <div class="footer-bottom-content">
                <p class="footer-copyright">&copy; ${currentYear} Cethos Solutions Inc. All rights reserved. &middot; <a class="footer-legal-link" href="https://atccertification.com/cwc/?id=266-692-738-077-N" target="_blank" rel="noopener noreferrer">ISO 17100:2015 Certified · ATCISO2567</a></p>
                ${this._languageLinks(currentLocale)}
                <div class="footer-legal">
                  ${legalLinks}
                </div>
              </div>
            </div>
          </footer>
        `;
        return;
      }

      this.shadowRoot.innerHTML = `
        <style>${styles}</style>

        <footer class="footer">
          <div class="footer-main">
            <div class="footer-container">
              <div class="footer-grid">
                <!-- Brand Column -->
                <div class="footer-brand">
                  <a href="${isSameOrigin ? '/' : CONFIG.baseUrl}" class="footer-logo">
                    <img src="${CONFIG.assets.logoDark}" alt="Cethos Solutions Inc.">
                  </a>
                  <p class="footer-tagline">${t('Global Communication. Local Precision.', currentLocale)}</p>
                  <p class="footer-description">
                    ${t('Professional translation services in 200+ languages for life sciences, business, and certified documents.', currentLocale)}
                  </p>
                  <div class="footer-contact">
                    <a href="mailto:${CONFIG.contact.email}" class="footer-contact-item">
                      <span class="footer-contact-icon">${ICONS.mail}</span>
                      <span>${CONFIG.contact.email}</span>
                    </a>
                    <a href="tel:+15876000786" class="footer-contact-item">
                      <span class="footer-contact-icon">${ICONS.phone}</span>
                      <span>${CONFIG.contact.phone}</span>
                    </a>
                  </div>
                  <div class="footer-social">
                    <a href="https://linkedin.com/company/cethos" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="LinkedIn">
                      ${ICONS.linkedin}
                    </a>
                    <a href="https://www.proz.com/business/51142" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="ProZ.com">
                      ${ICONS.proz}
                    </a>
                  </div>
                </div>

                <!-- Company Column -->
                <div class="footer-column">
                  <h4 class="footer-column-title">${t('Company', currentLocale)}</h4>
                  <ul class="footer-links">
                    ${companyLinks}
                  </ul>
                </div>

                <!-- Services Column -->
                <div class="footer-column">
                  <h4 class="footer-column-title">${t('Our Services', currentLocale)}</h4>
                  <ul class="footer-links">
                    ${servicesLinks}
                  </ul>
                </div>

                ${!hideIndustries ? `
                  <!-- Industries Column -->
                  <div class="footer-column">
                    <h4 class="footer-column-title">${t('Industries', currentLocale)}</h4>
                    <ul class="footer-links">
                      ${industriesLinks}
                    </ul>
                  </div>
                ` : ''}

                <!-- Locations Column -->
                <div class="footer-column">
                  <h4 class="footer-column-title">${t('Locations', currentLocale)}</h4>
                  <ul class="footer-links">
                    ${locationsLinks}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <div class="footer-container">
              <div class="footer-bottom-content">
                <p class="footer-copyright">&copy; ${currentYear} Cethos Solutions Inc. All rights reserved. &middot; <a class="footer-legal-link" href="https://atccertification.com/cwc/?id=266-692-738-077-N" target="_blank" rel="noopener noreferrer">ISO 17100:2015 Certified · ATCISO2567</a></p>
                ${this._languageLinks(currentLocale)}
                <div class="footer-legal">
                  ${legalLinks}
                </div>
              </div>
            </div>
          </div>
        </footer>
      `;
    }
  }

  // Register components
  if (!customElements.get('cethos-header')) {
    customElements.define('cethos-header', CethosHeader);
  }
  if (!customElements.get('cethos-footer')) {
    customElements.define('cethos-footer', CethosFooter);
  }

  // Expose for programmatic access
  window.CethosComponents = {
    version: CONFIG.version,
    config: CONFIG,
    navigation: NAVIGATION
  };

  // Log version on load
  console.log(`%c Cethos Components v${CONFIG.version} %c Loaded `,
    'background: #0C2340; color: white; padding: 2px 8px; border-radius: 3px 0 0 3px;',
    'background: #0891B2; color: white; padding: 2px 8px; border-radius: 0 3px 3px 0;'
  );

})();
