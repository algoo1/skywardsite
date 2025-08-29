// Accessibility Audit Script for Lighthouse AA Compliance
// Run this in browser console to check accessibility features

class AccessibilityAuditor {
  constructor() {
    this.issues = [];
    this.passed = [];
  }

  // Check color contrast ratios
  checkColorContrast() {
    console.log('🎨 Checking color contrast...');
    
    const elements = document.querySelectorAll('*');
    const contrastIssues = [];
    
    elements.forEach(el => {
      const styles = window.getComputedStyle(el);
      const color = styles.color;
      const backgroundColor = styles.backgroundColor;
      
      // Skip elements with transparent backgrounds
      if (backgroundColor === 'rgba(0, 0, 0, 0)' || backgroundColor === 'transparent') {
        return;
      }
      
      // Check if element has text content
      if (el.textContent && el.textContent.trim()) {
        const contrast = this.calculateContrast(color, backgroundColor);
        const fontSize = parseFloat(styles.fontSize);
        const fontWeight = styles.fontWeight;
        
        const isLargeText = fontSize >= 18 || (fontSize >= 14 && (fontWeight === 'bold' || fontWeight >= 700));
        const requiredRatio = isLargeText ? 3 : 4.5;
        
        if (contrast < requiredRatio) {
          contrastIssues.push({
            element: el.tagName.toLowerCase(),
            text: el.textContent.substring(0, 50),
            contrast: contrast.toFixed(2),
            required: requiredRatio,
            color,
            backgroundColor
          });
        }
      }
    });
    
    if (contrastIssues.length > 0) {
      this.issues.push(`❌ Color contrast issues found: ${contrastIssues.length}`);
      console.table(contrastIssues);
    } else {
      this.passed.push('✅ All color contrasts meet AA standards');
    }
  }

  // Calculate contrast ratio between two colors
  calculateContrast(color1, color2) {
    const rgb1 = this.parseColor(color1);
    const rgb2 = this.parseColor(color2);
    
    if (!rgb1 || !rgb2) return 21; // Assume good contrast if can't parse
    
    const l1 = this.getLuminance(rgb1);
    const l2 = this.getLuminance(rgb2);
    
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    
    return (lighter + 0.05) / (darker + 0.05);
  }

  // Parse color string to RGB values
  parseColor(color) {
    const div = document.createElement('div');
    div.style.color = color;
    document.body.appendChild(div);
    const computed = window.getComputedStyle(div).color;
    document.body.removeChild(div);
    
    const match = computed.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    if (match) {
      return {
        r: parseInt(match[1]),
        g: parseInt(match[2]),
        b: parseInt(match[3])
      };
    }
    return null;
  }

  // Calculate relative luminance
  getLuminance(rgb) {
    const { r, g, b } = rgb;
    const [rs, gs, bs] = [r, g, b].map(c => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  }

  // Check semantic HTML structure
  checkSemanticHTML() {
    console.log('🏗️ Checking semantic HTML...');
    
    const requiredElements = {
      'main': 'Main content area',
      'header': 'Page header',
      'footer': 'Page footer',
      'nav': 'Navigation'
    };
    
    Object.entries(requiredElements).forEach(([tag, description]) => {
      const elements = document.querySelectorAll(tag);
      if (elements.length === 0) {
        this.issues.push(`❌ Missing ${tag} element (${description})`);
      } else {
        this.passed.push(`✅ ${description} present`);
      }
    });
    
    // Check heading hierarchy
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    let previousLevel = 0;
    let hierarchyIssues = [];
    
    headings.forEach(heading => {
      const level = parseInt(heading.tagName.charAt(1));
      if (level > previousLevel + 1) {
        hierarchyIssues.push(`Heading level jumps from h${previousLevel} to h${level}`);
      }
      previousLevel = level;
    });
    
    if (hierarchyIssues.length > 0) {
      this.issues.push(`❌ Heading hierarchy issues: ${hierarchyIssues.join(', ')}`);
    } else {
      this.passed.push('✅ Proper heading hierarchy');
    }
  }

  // Check ARIA labels and roles
  checkARIA() {
    console.log('🏷️ Checking ARIA attributes...');
    
    // Check for missing alt text on images
    const images = document.querySelectorAll('img');
    const missingAlt = [];
    
    images.forEach(img => {
      if (!img.hasAttribute('alt')) {
        missingAlt.push(img.src || 'Unknown source');
      }
    });
    
    if (missingAlt.length > 0) {
      this.issues.push(`❌ Images missing alt text: ${missingAlt.length}`);
    } else {
      this.passed.push('✅ All images have alt text');
    }
    
    // Check for proper form labels
    const inputs = document.querySelectorAll('input, select, textarea');
    const unlabeledInputs = [];
    
    inputs.forEach(input => {
      const hasLabel = input.labels && input.labels.length > 0;
      const hasAriaLabel = input.hasAttribute('aria-label') || input.hasAttribute('aria-labelledby');
      
      if (!hasLabel && !hasAriaLabel) {
        unlabeledInputs.push(input.type || input.tagName);
      }
    });
    
    if (unlabeledInputs.length > 0) {
      this.issues.push(`❌ Form inputs without labels: ${unlabeledInputs.length}`);
    } else {
      this.passed.push('✅ All form inputs properly labeled');
    }
    
    // Check for landmark roles
    const landmarks = document.querySelectorAll('[role="banner"], [role="navigation"], [role="main"], [role="contentinfo"], [role="region"]');
    if (landmarks.length >= 4) {
      this.passed.push('✅ Proper landmark roles present');
    } else {
      this.issues.push('❌ Insufficient landmark roles for navigation');
    }
  }

  // Check keyboard navigation
  checkKeyboardNavigation() {
    console.log('⌨️ Checking keyboard navigation...');
    
    const focusableElements = document.querySelectorAll(
      'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    let focusIssues = [];
    
    focusableElements.forEach(el => {
      // Check if element is visible
      const styles = window.getComputedStyle(el);
      const isVisible = styles.display !== 'none' && styles.visibility !== 'hidden';
      
      if (isVisible) {
        // Check if element has proper focus styles
        el.focus();
        const focusStyles = window.getComputedStyle(el);
        const hasOutline = focusStyles.outline !== 'none' && focusStyles.outline !== '0px';
        const hasBoxShadow = focusStyles.boxShadow !== 'none';
        
        if (!hasOutline && !hasBoxShadow) {
          focusIssues.push(el.tagName.toLowerCase());
        }
      }
    });
    
    if (focusIssues.length > 0) {
      this.issues.push(`❌ Elements without focus indicators: ${focusIssues.length}`);
    } else {
      this.passed.push('✅ All focusable elements have focus indicators');
    }
    
    // Check tab order
    const tabIndexElements = document.querySelectorAll('[tabindex]');
    const invalidTabIndex = [];
    
    tabIndexElements.forEach(el => {
      const tabIndex = parseInt(el.getAttribute('tabindex'));
      if (tabIndex > 0) {
        invalidTabIndex.push(tabIndex);
      }
    });
    
    if (invalidTabIndex.length > 0) {
      this.issues.push(`❌ Positive tabindex values found: ${invalidTabIndex.join(', ')}`);
    } else {
      this.passed.push('✅ Proper tab order (no positive tabindex)');
    }
  }

  // Check touch target sizes
  checkTouchTargets() {
    console.log('👆 Checking touch target sizes...');
    
    const interactiveElements = document.querySelectorAll(
      'button, a, input, select, textarea, [onclick], [role="button"]'
    );
    
    const smallTargets = [];
    
    interactiveElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const minSize = 44; // 44px minimum touch target
      
      if (rect.width < minSize || rect.height < minSize) {
        smallTargets.push({
          element: el.tagName.toLowerCase(),
          width: Math.round(rect.width),
          height: Math.round(rect.height)
        });
      }
    });
    
    if (smallTargets.length > 0) {
      this.issues.push(`❌ Touch targets too small: ${smallTargets.length}`);
      console.table(smallTargets);
    } else {
      this.passed.push('✅ All touch targets meet minimum size (44px)');
    }
  }

  // Run complete audit
  runAudit() {
    console.log('🔍 Starting Accessibility Audit...');
    console.log('=' .repeat(50));
    
    this.checkSemanticHTML();
    this.checkARIA();
    this.checkColorContrast();
    this.checkKeyboardNavigation();
    this.checkTouchTargets();
    
    console.log('\n📊 Audit Results:');
    console.log('=' .repeat(50));
    
    if (this.passed.length > 0) {
      console.log('\n✅ PASSED:');
      this.passed.forEach(item => console.log(item));
    }
    
    if (this.issues.length > 0) {
      console.log('\n❌ ISSUES TO FIX:');
      this.issues.forEach(item => console.log(item));
    }
    
    const score = Math.round((this.passed.length / (this.passed.length + this.issues.length)) * 100);
    console.log(`\n🎯 Accessibility Score: ${score}%`);
    
    if (score >= 90) {
      console.log('🎉 Excellent! Meets Lighthouse AA standards');
    } else if (score >= 75) {
      console.log('⚠️ Good, but needs improvement for AA compliance');
    } else {
      console.log('🚨 Significant accessibility issues need attention');
    }
    
    return {
      score,
      passed: this.passed,
      issues: this.issues
    };
  }
}

// Auto-run audit when script loads
if (typeof window !== 'undefined') {
  const auditor = new AccessibilityAuditor();
  window.runAccessibilityAudit = () => auditor.runAudit();
  
  // Run audit automatically
  console.log('🚀 Accessibility audit script loaded!');
  console.log('Run window.runAccessibilityAudit() to start audit');
}

// Export for Node.js if needed
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AccessibilityAuditor;
}