// Performance Optimization Script for Skyward Travel
// Implements lazy loading, image optimization, and performance monitoring

(function() {
    'use strict';

    // Lazy Loading Implementation
    class LazyLoader {
        constructor() {
            this.imageObserver = null;
            this.init();
        }

        init() {
            // Check for Intersection Observer support
            if ('IntersectionObserver' in window) {
                this.imageObserver = new IntersectionObserver(
                    this.onIntersection.bind(this),
                    {
                        rootMargin: '50px 0px',
                        threshold: 0.01
                    }
                );
                this.observeImages();
            } else {
                // Fallback for older browsers
                this.loadAllImages();
            }
        }

        observeImages() {
            const lazyImages = document.querySelectorAll('img[loading="lazy"], picture img');
            lazyImages.forEach(img => {
                this.imageObserver.observe(img);
            });
        }

        onIntersection(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    this.loadImage(img);
                    this.imageObserver.unobserve(img);
                }
            });
        }

        loadImage(img) {
            // Handle picture elements
            const picture = img.closest('picture');
            if (picture) {
                const sources = picture.querySelectorAll('source');
                sources.forEach(source => {
                    if (source.dataset.srcset) {
                        source.srcset = source.dataset.srcset;
                        source.removeAttribute('data-srcset');
                    }
                });
            }

            // Load the image
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            }

            // Add loaded class for animations
            img.classList.add('loaded');
        }

        loadAllImages() {
            const lazyImages = document.querySelectorAll('img[loading="lazy"], picture img');
            lazyImages.forEach(img => this.loadImage(img));
        }
    }

    // Performance Monitoring
    class PerformanceMonitor {
        constructor() {
            this.metrics = {};
            this.init();
        }

        init() {
            // Monitor page load performance
            window.addEventListener('load', () => {
                this.measurePageLoad();
                this.measureImageLoad();
            });

            // Monitor Core Web Vitals
            this.measureCoreWebVitals();
        }

        measurePageLoad() {
            if ('performance' in window) {
                const navigation = performance.getEntriesByType('navigation')[0];
                if (navigation) {
                    this.metrics.pageLoad = {
                        domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
                        loadComplete: navigation.loadEventEnd - navigation.loadEventStart,
                        totalTime: navigation.loadEventEnd - navigation.fetchStart
                    };
                }
            }
        }

        measureImageLoad() {
            const images = document.querySelectorAll('img');
            let loadedImages = 0;
            const totalImages = images.length;

            images.forEach(img => {
                if (img.complete) {
                    loadedImages++;
                } else {
                    img.addEventListener('load', () => {
                        loadedImages++;
                        if (loadedImages === totalImages) {
                            this.metrics.allImagesLoaded = performance.now();
                        }
                    });
                }
            });

            if (loadedImages === totalImages) {
                this.metrics.allImagesLoaded = performance.now();
            }
        }

        measureCoreWebVitals() {
            // Largest Contentful Paint (LCP)
            if ('PerformanceObserver' in window) {
                try {
                    const lcpObserver = new PerformanceObserver((list) => {
                        const entries = list.getEntries();
                        const lastEntry = entries[entries.length - 1];
                        this.metrics.lcp = lastEntry.startTime;
                    });
                    lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
                } catch (e) {
                    console.warn('LCP measurement not supported');
                }

                // First Input Delay (FID)
                try {
                    const fidObserver = new PerformanceObserver((list) => {
                        const entries = list.getEntries();
                        entries.forEach(entry => {
                            this.metrics.fid = entry.processingStart - entry.startTime;
                        });
                    });
                    fidObserver.observe({ entryTypes: ['first-input'] });
                } catch (e) {
                    console.warn('FID measurement not supported');
                }
            }
        }

        getMetrics() {
            return this.metrics;
        }

        logMetrics() {
            console.group('🚀 Skyward Travel Performance Metrics');
            console.log('Page Load:', this.metrics.pageLoad);
            console.log('LCP (Largest Contentful Paint):', this.metrics.lcp + 'ms');
            console.log('FID (First Input Delay):', this.metrics.fid + 'ms');
            console.log('All Images Loaded:', this.metrics.allImagesLoaded + 'ms');
            console.groupEnd();
        }
    }

    // Image Format Detection and Optimization
    class ImageOptimizer {
        constructor() {
            this.supportsWebP = false;
            this.supportsAVIF = false;
            this.detectFormats();
        }

        detectFormats() {
            // Detect WebP support
            const webpCanvas = document.createElement('canvas');
            webpCanvas.width = 1;
            webpCanvas.height = 1;
            this.supportsWebP = webpCanvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;

            // Detect AVIF support
            const avifImage = new Image();
            avifImage.onload = () => {
                this.supportsAVIF = true;
            };
            avifImage.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgABogQEAwgMg8f8D///8WfhwB8+ErK42A=';
        }

        optimizeImageSources() {
            const pictures = document.querySelectorAll('picture');
            pictures.forEach(picture => {
                const sources = picture.querySelectorAll('source');
                sources.forEach(source => {
                    const type = source.getAttribute('type');
                    if (type === 'image/webp' && !this.supportsWebP) {
                        source.remove();
                    }
                    if (type === 'image/avif' && !this.supportsAVIF) {
                        source.remove();
                    }
                });
            });
        }
    }

    // Critical CSS Loader
    class CSSLoader {
        constructor() {
            this.loadNonCriticalCSS();
        }

        loadNonCriticalCSS() {
            // Load non-critical CSS after page load
            window.addEventListener('load', () => {
                const nonCriticalCSS = document.querySelectorAll('link[rel="preload"][as="style"]');
                nonCriticalCSS.forEach(link => {
                    link.rel = 'stylesheet';
                });
            });
        }
    }

    // Initialize all performance optimizations
    function initPerformanceOptimizations() {
        // Initialize lazy loading
        new LazyLoader();

        // Initialize performance monitoring
        const monitor = new PerformanceMonitor();

        // Initialize image optimization
        new ImageOptimizer();

        // Initialize CSS loading
        new CSSLoader();

        // Log performance metrics after 3 seconds
        setTimeout(() => {
            monitor.logMetrics();
        }, 3000);

        // Add performance badge for development
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            addPerformanceBadge(monitor);
        }
    }

    // Development performance badge
    function addPerformanceBadge(monitor) {
        const badge = document.createElement('div');
        badge.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            background: #0057B8;
            color: white;
            padding: 8px 12px;
            border-radius: 4px;
            font-family: monospace;
            font-size: 12px;
            z-index: 9999;
            cursor: pointer;
        `;
        badge.textContent = '⚡ Performance';
        badge.onclick = () => monitor.logMetrics();
        document.body.appendChild(badge);
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPerformanceOptimizations);
    } else {
        initPerformanceOptimizations();
    }

})();