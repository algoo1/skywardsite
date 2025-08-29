// Lighthouse Performance Audit Script
// Monitors Core Web Vitals and performance metrics

class LighthouseAuditor {
  constructor() {
    this.metrics = {};
    this.thresholds = {
      // Lighthouse Performance thresholds
      FCP: 1800, // First Contentful Paint (ms)
      LCP: 2500, // Largest Contentful Paint (ms)
      FID: 100,  // First Input Delay (ms)
      CLS: 0.1,  // Cumulative Layout Shift
      TTI: 3800, // Time to Interactive (ms)
      TBT: 200,  // Total Blocking Time (ms)
      SI: 3400   // Speed Index (ms)
    };
    this.observer = null;
    this.startTime = performance.now();
  }

  // Initialize performance monitoring
  init() {
    console.log('🚀 Initializing Lighthouse Performance Audit...');
    
    this.measureNavigationTiming();
    this.measureCoreWebVitals();
    this.measureResourceTiming();
    this.measureCustomMetrics();
    
    // Run audit after page load
    if (document.readyState === 'complete') {
      setTimeout(() => this.runAudit(), 1000);
    } else {
      window.addEventListener('load', () => {
        setTimeout(() => this.runAudit(), 1000);
      });
    }
  }

  // Measure Navigation Timing API metrics
  measureNavigationTiming() {
    const navigation = performance.getEntriesByType('navigation')[0];
    if (!navigation) return;

    this.metrics.TTFB = navigation.responseStart - navigation.requestStart;
    this.metrics.DOMContentLoaded = navigation.domContentLoadedEventEnd - navigation.navigationStart;
    this.metrics.LoadComplete = navigation.loadEventEnd - navigation.navigationStart;
    this.metrics.DNSLookup = navigation.domainLookupEnd - navigation.domainLookupStart;
    this.metrics.TCPConnect = navigation.connectEnd - navigation.connectStart;
  }

  // Measure Core Web Vitals
  measureCoreWebVitals() {
    // First Contentful Paint (FCP)
    const fcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const fcp = entries.find(entry => entry.name === 'first-contentful-paint');
      if (fcp) {
        this.metrics.FCP = fcp.startTime;
      }
    });
    fcpObserver.observe({ entryTypes: ['paint'] });

    // Largest Contentful Paint (LCP)
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      this.metrics.LCP = lastEntry.startTime;
    });
    lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

    // First Input Delay (FID)
    const fidObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach(entry => {
        this.metrics.FID = entry.processingStart - entry.startTime;
      });
    });
    fidObserver.observe({ entryTypes: ['first-input'] });

    // Cumulative Layout Shift (CLS)
    let clsValue = 0;
    const clsObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach(entry => {
        if (!entry.hadRecentInput) {
          clsValue += entry.value;
        }
      });
      this.metrics.CLS = clsValue;
    });
    clsObserver.observe({ entryTypes: ['layout-shift'] });
  }

  // Measure resource loading performance
  measureResourceTiming() {
    const resources = performance.getEntriesByType('resource');
    
    const imageResources = resources.filter(r => r.initiatorType === 'img');
    const cssResources = resources.filter(r => r.initiatorType === 'link' && r.name.includes('.css'));
    const jsResources = resources.filter(r => r.initiatorType === 'script');
    
    this.metrics.ImageLoadTime = this.calculateAverageLoadTime(imageResources);
    this.metrics.CSSLoadTime = this.calculateAverageLoadTime(cssResources);
    this.metrics.JSLoadTime = this.calculateAverageLoadTime(jsResources);
    
    // Count resources
    this.metrics.TotalResources = resources.length;
    this.metrics.ImageCount = imageResources.length;
    this.metrics.CSSCount = cssResources.length;
    this.metrics.JSCount = jsResources.length;
    
    // Calculate total transfer size
    this.metrics.TotalTransferSize = resources.reduce((total, resource) => {
      return total + (resource.transferSize || 0);
    }, 0);
  }

  // Calculate average load time for resources
  calculateAverageLoadTime(resources) {
    if (resources.length === 0) return 0;
    
    const totalTime = resources.reduce((total, resource) => {
      return total + (resource.responseEnd - resource.startTime);
    }, 0);
    
    return totalTime / resources.length;
  }

  // Measure custom performance metrics
  measureCustomMetrics() {
    // Time to Interactive approximation
    this.metrics.TTI = this.estimateTimeToInteractive();
    
    // Memory usage (if available)
    if ('memory' in performance) {
      this.metrics.JSHeapSize = performance.memory.usedJSHeapSize;
      this.metrics.JSHeapLimit = performance.memory.jsHeapSizeLimit;
    }
    
    // Connection information
    if ('connection' in navigator) {
      this.metrics.ConnectionType = navigator.connection.effectiveType;
      this.metrics.Downlink = navigator.connection.downlink;
    }
  }

  // Estimate Time to Interactive
  estimateTimeToInteractive() {
    const navigation = performance.getEntriesByType('navigation')[0];
    if (!navigation) return 0;
    
    // Simple estimation based on DOMContentLoaded + buffer
    return navigation.domContentLoadedEventEnd + 500;
  }

  // Check image optimization
  checkImageOptimization() {
    const images = document.querySelectorAll('img');
    const imageIssues = [];
    const imageStats = {
      total: images.length,
      withSrcset: 0,
      withLazyLoading: 0,
      withWebP: 0,
      oversized: 0
    };
    
    images.forEach(img => {
      // Check for srcset (responsive images)
      if (img.hasAttribute('srcset')) {
        imageStats.withSrcset++;
      }
      
      // Check for lazy loading
      if (img.hasAttribute('loading') && img.getAttribute('loading') === 'lazy') {
        imageStats.withLazyLoading++;
      }
      
      // Check for WebP format
      if (img.src.includes('.webp') || (img.srcset && img.srcset.includes('.webp'))) {
        imageStats.withWebP++;
      }
      
      // Check for oversized images
      const rect = img.getBoundingClientRect();
      if (img.naturalWidth > rect.width * 2) {
        imageStats.oversized++;
        imageIssues.push({
          src: img.src,
          natural: `${img.naturalWidth}x${img.naturalHeight}`,
          displayed: `${Math.round(rect.width)}x${Math.round(rect.height)}`
        });
      }
    });
    
    this.metrics.ImageOptimization = imageStats;
    
    if (imageIssues.length > 0) {
      console.warn('🖼️ Oversized images detected:', imageIssues);
    }
  }

  // Calculate performance score
  calculatePerformanceScore() {
    const scores = {
      FCP: this.scoreMetric(this.metrics.FCP, this.thresholds.FCP, true),
      LCP: this.scoreMetric(this.metrics.LCP, this.thresholds.LCP, true),
      FID: this.scoreMetric(this.metrics.FID, this.thresholds.FID, true),
      CLS: this.scoreMetric(this.metrics.CLS, this.thresholds.CLS, true),
      TTI: this.scoreMetric(this.metrics.TTI, this.thresholds.TTI, true)
    };
    
    // Weighted average (similar to Lighthouse)
    const weights = {
      FCP: 0.10,
      LCP: 0.25,
      FID: 0.25,
      CLS: 0.25,
      TTI: 0.15
    };
    
    let totalScore = 0;
    let totalWeight = 0;
    
    Object.entries(scores).forEach(([metric, score]) => {
      if (score !== null) {
        totalScore += score * weights[metric];
        totalWeight += weights[metric];
      }
    });
    
    return totalWeight > 0 ? Math.round(totalScore / totalWeight) : 0;
  }

  // Score individual metric
  scoreMetric(value, threshold, lowerIsBetter = true) {
    if (value === undefined || value === null) return null;
    
    if (lowerIsBetter) {
      if (value <= threshold * 0.5) return 100;
      if (value <= threshold) return Math.round(100 - ((value - threshold * 0.5) / (threshold * 0.5)) * 50);
      return Math.max(0, Math.round(50 - ((value - threshold) / threshold) * 50));
    } else {
      if (value >= threshold * 2) return 100;
      if (value >= threshold) return Math.round(50 + ((value - threshold) / threshold) * 50);
      return Math.max(0, Math.round((value / threshold) * 50));
    }
  }

  // Run complete performance audit
  runAudit() {
    console.log('⚡ Running Lighthouse Performance Audit...');
    console.log('=' .repeat(50));
    
    this.checkImageOptimization();
    
    const score = this.calculatePerformanceScore();
    
    console.log('\n📊 Core Web Vitals:');
    console.log(`FCP (First Contentful Paint): ${this.metrics.FCP?.toFixed(0) || 'N/A'}ms (target: <${this.thresholds.FCP}ms)`);
    console.log(`LCP (Largest Contentful Paint): ${this.metrics.LCP?.toFixed(0) || 'N/A'}ms (target: <${this.thresholds.LCP}ms)`);
    console.log(`FID (First Input Delay): ${this.metrics.FID?.toFixed(0) || 'N/A'}ms (target: <${this.thresholds.FID}ms)`);
    console.log(`CLS (Cumulative Layout Shift): ${this.metrics.CLS?.toFixed(3) || 'N/A'} (target: <${this.thresholds.CLS})`);
    console.log(`TTI (Time to Interactive): ${this.metrics.TTI?.toFixed(0) || 'N/A'}ms (target: <${this.thresholds.TTI}ms)`);
    
    console.log('\n🌐 Network & Resources:');
    console.log(`TTFB (Time to First Byte): ${this.metrics.TTFB?.toFixed(0) || 'N/A'}ms`);
    console.log(`DOM Content Loaded: ${this.metrics.DOMContentLoaded?.toFixed(0) || 'N/A'}ms`);
    console.log(`Load Complete: ${this.metrics.LoadComplete?.toFixed(0) || 'N/A'}ms`);
    console.log(`Total Resources: ${this.metrics.TotalResources || 0}`);
    console.log(`Total Transfer Size: ${(this.metrics.TotalTransferSize / 1024).toFixed(1)}KB`);
    
    if (this.metrics.ImageOptimization) {
      const img = this.metrics.ImageOptimization;
      console.log('\n🖼️ Image Optimization:');
      console.log(`Total Images: ${img.total}`);
      console.log(`With Srcset: ${img.withSrcset}/${img.total} (${Math.round(img.withSrcset/img.total*100)}%)`);
      console.log(`With Lazy Loading: ${img.withLazyLoading}/${img.total} (${Math.round(img.withLazyLoading/img.total*100)}%)`);
      console.log(`WebP Format: ${img.withWebP}/${img.total} (${Math.round(img.withWebP/img.total*100)}%)`);
      console.log(`Oversized: ${img.oversized}/${img.total}`);
    }
    
    console.log(`\n🎯 Performance Score: ${score}/100`);
    
    if (score >= 90) {
      console.log('🎉 Excellent! Meets Lighthouse Performance standards');
    } else if (score >= 75) {
      console.log('⚠️ Good, but could be optimized further');
    } else {
      console.log('🚨 Performance needs significant improvement');
    }
    
    // Recommendations
    this.provideRecommendations();
    
    return {
      score,
      metrics: this.metrics,
      coreWebVitals: {
        FCP: this.metrics.FCP,
        LCP: this.metrics.LCP,
        FID: this.metrics.FID,
        CLS: this.metrics.CLS,
        TTI: this.metrics.TTI
      }
    };
  }

  // Provide optimization recommendations
  provideRecommendations() {
    console.log('\n💡 Optimization Recommendations:');
    
    const recommendations = [];
    
    if (this.metrics.FCP > this.thresholds.FCP) {
      recommendations.push('• Optimize critical rendering path and reduce render-blocking resources');
    }
    
    if (this.metrics.LCP > this.thresholds.LCP) {
      recommendations.push('• Optimize largest contentful element (images, text blocks)');
    }
    
    if (this.metrics.FID > this.thresholds.FID) {
      recommendations.push('• Reduce JavaScript execution time and break up long tasks');
    }
    
    if (this.metrics.CLS > this.thresholds.CLS) {
      recommendations.push('• Add size attributes to images and reserve space for dynamic content');
    }
    
    if (this.metrics.TotalTransferSize > 1024 * 1024) { // 1MB
      recommendations.push('• Reduce total page size by optimizing images and minifying assets');
    }
    
    if (this.metrics.ImageOptimization) {
      const img = this.metrics.ImageOptimization;
      if (img.withWebP / img.total < 0.8) {
        recommendations.push('• Convert more images to WebP format for better compression');
      }
      if (img.withLazyLoading / img.total < 0.8) {
        recommendations.push('• Implement lazy loading for more images');
      }
      if (img.oversized > 0) {
        recommendations.push('• Resize oversized images to match display dimensions');
      }
    }
    
    if (recommendations.length === 0) {
      console.log('✅ No major performance issues detected!');
    } else {
      recommendations.forEach(rec => console.log(rec));
    }
  }
}

// Auto-initialize when script loads
if (typeof window !== 'undefined') {
  const auditor = new LighthouseAuditor();
  window.runPerformanceAudit = () => auditor.runAudit();
  
  // Initialize monitoring
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => auditor.init());
  } else {
    auditor.init();
  }
  
  console.log('⚡ Performance audit script loaded!');
  console.log('Run window.runPerformanceAudit() for detailed analysis');
}

// Export for Node.js if needed
if (typeof module !== 'undefined' && module.exports) {
  module.exports = LighthouseAuditor;
}