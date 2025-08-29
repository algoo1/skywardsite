/**
 * SEO Management Module for Skyward Travel
 * Handles meta tags, Open Graph, hreflang, and canonical URLs
 */

class SEOManager {
    constructor() {
        this.config = null;
        this.currentLanguage = 'en';
        this.currentPage = 'home';
        this.loadConfig();
    }

    async loadConfig() {
        try {
            const response = await fetch('/seo-config.json');
            this.config = await response.json();
            this.detectCurrentPage();
            this.detectCurrentLanguage();
            this.initializeSEO();
        } catch (error) {
            console.error('Failed to load SEO configuration:', error);
        }
    }

    detectCurrentPage() {
        const path = window.location.pathname;
        
        // Remove language prefix and trailing slash for comparison
        const cleanPath = path.replace(/^\/(en|ar|gr)\/?/, '/').replace(/\/$/, '') || '/';
        
        if (cleanPath === '/') {
            this.currentPage = 'home';
        } else if (cleanPath === '/about') {
            this.currentPage = 'about';
        } else if (cleanPath === '/contact') {
            this.currentPage = 'contact';
        } else if (cleanPath === '/packages') {
            this.currentPage = 'packages';
        } else if (cleanPath === '/build' || cleanPath.startsWith('/build/')) {
            this.currentPage = 'build';
        } else {
            this.currentPage = 'home'; // fallback
        }
    }

    detectCurrentLanguage() {
        const path = window.location.pathname;
        const langMatch = path.match(/^\/(en|ar|gr)\//); 
        
        if (langMatch) {
            this.currentLanguage = langMatch[1];
        } else {
            // Check for language in localStorage or browser preference
            const savedLang = localStorage.getItem('selectedLanguage');
            const browserLang = navigator.language.split('-')[0];
            
            if (savedLang && this.config?.languages[savedLang]) {
                this.currentLanguage = savedLang;
            } else if (browserLang === 'ar' || browserLang === 'el') {
                this.currentLanguage = browserLang === 'el' ? 'gr' : browserLang;
            } else {
                this.currentLanguage = 'en';
            }
        }
    }

    initializeSEO() {
        if (!this.config) return;
        
        this.setMetaTags();
        this.setOpenGraphTags();
        this.setHreflangTags();
        this.setCanonicalURL();
        this.setStructuredData();
        this.setLanguageDirection();
    }

    setMetaTags() {
        const pageConfig = this.config.pages[this.currentPage];
        const seoData = pageConfig?.seo[this.currentLanguage];
        
        if (!seoData) return;

        // Set title
        document.title = seoData.title;
        
        // Set meta description
        this.updateMetaTag('name', 'description', seoData.description);
        
        // Set meta keywords
        this.updateMetaTag('name', 'keywords', seoData.keywords);
        
        // Set language meta tag
        this.updateMetaTag('http-equiv', 'content-language', this.currentLanguage);
        
        // Set viewport for responsive design
        this.updateMetaTag('name', 'viewport', 'width=device-width, initial-scale=1.0');
        
        // Set charset
        let charsetMeta = document.querySelector('meta[charset]');
        if (!charsetMeta) {
            charsetMeta = document.createElement('meta');
            charsetMeta.setAttribute('charset', 'UTF-8');
            document.head.insertBefore(charsetMeta, document.head.firstChild);
        }
    }

    setOpenGraphTags() {
        const pageConfig = this.config.pages[this.currentPage];
        const seoData = pageConfig?.seo[this.currentLanguage];
        
        if (!seoData) return;

        const ogTags = {
            'og:title': seoData.ogTitle,
            'og:description': seoData.ogDescription,
            'og:image': this.config.baseUrl + seoData.ogImage,
            'og:url': this.getCurrentURL(),
            'og:type': 'website',
            'og:site_name': 'Skyward Travel',
            'og:locale': this.config.languages[this.currentLanguage].locale
        };

        // Add alternate locales
        Object.keys(this.config.languages).forEach(lang => {
            if (lang !== this.currentLanguage) {
                const alternateMeta = document.createElement('meta');
                alternateMeta.setAttribute('property', 'og:locale:alternate');
                alternateMeta.setAttribute('content', this.config.languages[lang].locale);
                document.head.appendChild(alternateMeta);
            }
        });

        // Set OG tags
        Object.entries(ogTags).forEach(([property, content]) => {
            this.updateMetaTag('property', property, content);
        });

        // Twitter Card tags
        this.updateMetaTag('name', 'twitter:card', 'summary_large_image');
        this.updateMetaTag('name', 'twitter:title', seoData.ogTitle);
        this.updateMetaTag('name', 'twitter:description', seoData.ogDescription);
        this.updateMetaTag('name', 'twitter:image', this.config.baseUrl + seoData.ogImage);
    }

    setHreflangTags() {
        // Remove existing hreflang tags
        document.querySelectorAll('link[hreflang]').forEach(link => link.remove());
        
        const currentPath = this.getCurrentPath();
        
        // Add hreflang for each language
        Object.keys(this.config.languages).forEach(lang => {
            const hreflangLink = document.createElement('link');
            hreflangLink.setAttribute('rel', 'alternate');
            hreflangLink.setAttribute('hreflang', lang === 'gr' ? 'el' : lang);
            hreflangLink.setAttribute('href', this.getURLForLanguage(currentPath, lang));
            document.head.appendChild(hreflangLink);
        });

        // Add x-default hreflang
        const defaultLink = document.createElement('link');
        defaultLink.setAttribute('rel', 'alternate');
        defaultLink.setAttribute('hreflang', 'x-default');
        defaultLink.setAttribute('href', this.getURLForLanguage(currentPath, this.config.defaultLanguage));
        document.head.appendChild(defaultLink);
    }

    setCanonicalURL() {
        let canonicalLink = document.querySelector('link[rel="canonical"]');
        if (!canonicalLink) {
            canonicalLink = document.createElement('link');
            canonicalLink.setAttribute('rel', 'canonical');
            document.head.appendChild(canonicalLink);
        }
        canonicalLink.setAttribute('href', this.getCurrentURL());
    }

    setStructuredData() {
        // Remove existing structured data
        document.querySelectorAll('script[type="application/ld+json"]').forEach(script => script.remove());
        
        // Add organization structured data
        const structuredDataScript = document.createElement('script');
        structuredDataScript.setAttribute('type', 'application/ld+json');
        structuredDataScript.textContent = JSON.stringify(this.config.structuredData.organization);
        document.head.appendChild(structuredDataScript);
    }

    setLanguageDirection() {
        const direction = this.config.languages[this.currentLanguage].direction;
        document.documentElement.setAttribute('dir', direction);
        document.documentElement.setAttribute('lang', this.currentLanguage === 'gr' ? 'el' : this.currentLanguage);
    }

    updateMetaTag(attribute, name, content) {
        let meta = document.querySelector(`meta[${attribute}="${name}"]`);
        if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute(attribute, name);
            document.head.appendChild(meta);
        }
        meta.setAttribute('content', content);
    }

    getCurrentPath() {
        return window.location.pathname.replace(/^\/(en|ar|gr)/, '') || '/';
    }

    getCurrentURL() {
        const path = this.getCurrentPath();
        const langPrefix = this.currentLanguage === this.config.defaultLanguage ? '' : `/${this.currentLanguage}`;
        return `${this.config.baseUrl}${langPrefix}${path}`;
    }

    getURLForLanguage(path, language) {
        const langPrefix = language === this.config.defaultLanguage ? '' : `/${language}`;
        return `${this.config.baseUrl}${langPrefix}${path}`;
    }

    // Public method to update SEO when language changes
    updateLanguage(newLanguage) {
        if (this.config.languages[newLanguage]) {
            this.currentLanguage = newLanguage;
            localStorage.setItem('selectedLanguage', newLanguage);
            this.initializeSEO();
        }
    }

    // Public method to update SEO when page changes (for SPA navigation)
    updatePage(newPage) {
        this.currentPage = newPage;
        this.initializeSEO();
    }
}

// Initialize SEO Manager when DOM is loaded
if (typeof window !== 'undefined') {
    window.seoManager = new SEOManager();
    
    // Update SEO on language change
    document.addEventListener('languageChanged', (event) => {
        window.seoManager.updateLanguage(event.detail.language);
    });
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SEOManager;
}