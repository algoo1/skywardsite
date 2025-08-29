// Multilingual Content Management for Skyward Travel
class MultilingualManager {
    constructor() {
        this.currentLanguage = 'en';
        this.content = {};
        this.rtlLanguages = ['ar'];
        this.init();
    }

    async init() {
        try {
            const response = await fetch('./content-multilingual.json');
            this.content = await response.json();
            this.detectLanguage();
            this.setupLanguageSwitcher();
            this.updateContent();
        } catch (error) {
            // Failed to load multilingual content
        }
    }

    detectLanguage() {
        // Check URL parameter first
        const urlParams = new URLSearchParams(window.location.search);
        const langParam = urlParams.get('lang');
        
        if (langParam && this.content.languages[langParam]) {
            this.currentLanguage = langParam;
        } else {
            // Check localStorage
            const savedLang = localStorage.getItem('skyward-language');
            if (savedLang && this.content.languages[savedLang]) {
                this.currentLanguage = savedLang;
            } else {
                // Default to browser language if available
                const browserLang = navigator.language.split('-')[0];
                if (this.content.languages[browserLang]) {
                    this.currentLanguage = browserLang;
                }
            }
        }
    }

    setupLanguageSwitcher() {
        const languageButtons = document.querySelectorAll('.lang-btn');
        if (!languageButtons.length) return;

        // Set active button based on current language
        languageButtons.forEach(button => {
            const lang = button.getAttribute('data-lang');
            button.classList.toggle('active', lang === this.currentLanguage);
            
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const selectedLang = e.target.getAttribute('data-lang');
                this.changeLanguage(selectedLang);
                
                // Update active state
                languageButtons.forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');
            });
        });
    }

    changeLanguage(lang) {
        if (!this.content.languages[lang]) {
            return;
        }
        
        this.currentLanguage = lang;
        localStorage.setItem('skyward-language', lang);
        
        // Update URL without reload
        const url = new URL(window.location);
        url.searchParams.set('lang', lang);
        window.history.replaceState({}, '', url);
        
        this.updateContent();
        this.updateDirection();
    }

    updateContent() {
        const langContent = this.content.languages[this.currentLanguage];
        if (!langContent) {
            return;
        }

        // Update meta tags
        this.updateMetaTags(langContent.meta);

        // Update all elements with data-translate attribute
        const elementsToTranslate = document.querySelectorAll('[data-translate]');
        
        elementsToTranslate.forEach(element => {
            const key = element.getAttribute('data-translate');
            let translation = this.getTranslationByKey(langContent, key);
            
            if (translation) {
                if (element.tagName === 'INPUT' && element.type === 'submit') {
                    element.value = translation;
                } else if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translation;
                } else {
                    element.textContent = translation;
                }
            }
        });

        // Update alt text for images
        document.querySelectorAll('img[data-alt-key]').forEach(img => {
            const altKey = img.getAttribute('data-alt-key');
            const altText = langContent.alt_text && langContent.alt_text[altKey];
            if (altText) {
                img.alt = altText;
            }
        });
    }

    updateMetaTags(meta) {
        if (!meta) return;

        // Update title
        if (meta.title) {
            document.title = meta.title;
        }

        // Update meta description
        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta && meta.description) {
            descMeta.content = meta.description;
        }

        // Update meta keywords
        const keywordsMeta = document.querySelector('meta[name="keywords"]');
        if (keywordsMeta && meta.keywords) {
            keywordsMeta.content = meta.keywords;
        }
    }

    updateDirection() {
        const isRTL = this.rtlLanguages.includes(this.currentLanguage);
        document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
        document.documentElement.lang = this.currentLanguage;
        
        // Add/remove RTL class for styling
        document.body.classList.toggle('rtl', isRTL);
    }

    getNestedValue(obj, path) {
        return path.split('.').reduce((current, key) => {
            return current && current[key] !== undefined ? current[key] : null;
        }, obj);
    }

    getTranslationByKey(langContent, key) {
        // First try direct key lookup
        if (langContent[key]) {
            return langContent[key];
        }
        
        // Try nested lookup
        const nestedValue = this.getNestedValue(langContent, key);
        if (nestedValue) {
            return nestedValue;
        }
        
        // Try common translations
        if (langContent.common && langContent.common[key]) {
            return langContent.common[key];
        }
        
        // Try navigation translations
        if (langContent.navigation && langContent.navigation[key.toLowerCase()]) {
            return langContent.navigation[key.toLowerCase()];
        }
        
        // Try homepage translations
        if (langContent.homepage && langContent.homepage[key.toLowerCase()]) {
            return langContent.homepage[key.toLowerCase()];
        }
        
        return null;
    }

    // Helper method to get current language content
    getCurrentContent() {
        return this.content.languages[this.currentLanguage] || this.content.languages.en;
    }

    // Helper method to translate a specific key
    translate(key) {
        const content = this.getCurrentContent();
        return this.getNestedValue(content, key) || key;
    }
}

// Initialize multilingual manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.multilingualManager = new MultilingualManager();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MultilingualManager;
}