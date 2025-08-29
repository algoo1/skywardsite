const fs = require('fs');
const path = require('path');
const { minify } = require('terser');
const CleanCSS = require('clean-css');

// Minify CSS
function minifyCSS() {
  console.log('🎨 Minifying CSS...');
  const cssPath = path.join(__dirname, 'styles.css');
  const css = fs.readFileSync(cssPath, 'utf8');
  
  const cleanCSS = new CleanCSS({
    level: 2,
    returnPromise: false
  });
  
  const result = cleanCSS.minify(css);
  
  if (result.errors.length > 0) {
    console.error('❌ CSS minification errors:', result.errors);
    return false;
  }
  
  const minifiedPath = path.join(__dirname, 'dist', 'styles.min.css');
  fs.writeFileSync(minifiedPath, result.styles);
  
  const originalSize = (css.length / 1024).toFixed(2);
  const minifiedSize = (result.styles.length / 1024).toFixed(2);
  const savings = ((1 - result.styles.length / css.length) * 100).toFixed(1);
  
  console.log(`✅ CSS minified: ${originalSize}KB → ${minifiedSize}KB (${savings}% smaller)`);
  return true;
}

// Minify JavaScript
async function minifyJS() {
  console.log('⚡ Minifying JavaScript...');
  
  const jsFiles = [
    'script.js',
    'multilingual.js',
    'performance.js'
  ];
  
  for (const file of jsFiles) {
    try {
      const jsPath = path.join(__dirname, file);
      const js = fs.readFileSync(jsPath, 'utf8');
      
      const result = await minify(js, {
        compress: {
          drop_console: true,
          drop_debugger: true,
          pure_funcs: ['console.log', 'console.info']
        },
        mangle: true,
        format: {
          comments: false
        }
      });
      
      if (result.error) {
        console.error(`❌ Error minifying ${file}:`, result.error);
        continue;
      }
      
      const minifiedPath = path.join(__dirname, 'dist', file.replace('.js', '.min.js'));
      fs.writeFileSync(minifiedPath, result.code);
      
      const originalSize = (js.length / 1024).toFixed(2);
      const minifiedSize = (result.code.length / 1024).toFixed(2);
      const savings = ((1 - result.code.length / js.length) * 100).toFixed(1);
      
      console.log(`✅ ${file} minified: ${originalSize}KB → ${minifiedSize}KB (${savings}% smaller)`);
    } catch (error) {
      console.error(`❌ Error processing ${file}:`, error.message);
    }
  }
}

// Create production HTML files with minified assets
function createProductionHTML() {
  console.log('📄 Creating production HTML files...');
  
  const htmlFiles = [
    'index.html',
    'about.html',
    'contact.html',
    'packages.html',
    'package-detail.html',
    'build-your-plan.html',
    'hotels.html',
    'hotel-detail.html',
    'activities.html',
    'activity-detail.html',
    'cruises.html',
    'cruise-detail.html',
    'restaurants.html',
    'restaurant-detail.html'
  ];
  
  htmlFiles.forEach(file => {
    try {
      const htmlPath = path.join(__dirname, file);
      if (!fs.existsSync(htmlPath)) return;
      
      let html = fs.readFileSync(htmlPath, 'utf8');
      
      // Replace CSS and JS references with minified versions
      html = html.replace('styles.css', 'styles.min.css');
      html = html.replace('script.js', 'script.min.js');
      html = html.replace('multilingual.js', 'multilingual.min.js');
      html = html.replace('performance.js', 'performance.min.js');
      
      // Add font preloading
      const fontPreload = `  <link rel="preload" href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&family=Inter:wght@300;400;500;600&display=swap" as="style" onload="this.onload=null;this.rel='stylesheet'">
  <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&family=Inter:wght@300;400;500;600&display=swap"></noscript>`;
      
      html = html.replace('</head>', `${fontPreload}\n</head>`);
      
      // Add HTTPS enforcement meta tag
      const httpsEnforce = '  <meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests">';
      html = html.replace('<meta charset="UTF-8">', `<meta charset="UTF-8">\n${httpsEnforce}`);
      
      const prodPath = path.join(__dirname, 'dist', file);
      fs.writeFileSync(prodPath, html);
      
      console.log(`✅ Created production ${file}`);
    } catch (error) {
      console.error(`❌ Error processing ${file}:`, error.message);
    }
  });
}

// Copy assets to dist
function copyAssets() {
  console.log('📁 Copying assets...');
  
  const copyRecursive = (src, dest) => {
    if (!fs.existsSync(src)) return;
    
    const stats = fs.statSync(src);
    
    if (stats.isDirectory()) {
      if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
      }
      
      fs.readdirSync(src).forEach(file => {
        copyRecursive(path.join(src, file), path.join(dest, file));
      });
    } else {
      fs.copyFileSync(src, dest);
    }
  };
  
  // Copy optimized images
  copyRecursive(
    path.join(__dirname, 'assets', 'images-optimized'),
    path.join(__dirname, 'dist', 'assets', 'images')
  );
  
  // Copy logos
  copyRecursive(
    path.join(__dirname, 'assets', 'logos'),
    path.join(__dirname, 'dist', 'assets', 'logos')
  );
  
  // Copy other files
  const otherFiles = [
    'content-multilingual.json',
    'seo-config.json',
    'seo.js',
    'robots.txt',
    'sitemap.xml',
    '.htaccess'
  ];
  
  otherFiles.forEach(file => {
    const srcPath = path.join(__dirname, file);
    const destPath = path.join(__dirname, 'dist', file);
    
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
      console.log(`✅ Copied ${file}`);
    }
  });
}

// Main build function
async function build() {
  console.log('🚀 Starting production build...');
  
  // Create dist directory
  const distDir = path.join(__dirname, 'dist');
  if (fs.existsSync(distDir)) {
    fs.rmSync(distDir, { recursive: true, force: true });
  }
  fs.mkdirSync(distDir, { recursive: true });
  
  try {
    // Minify assets
    const cssSuccess = minifyCSS();
    await minifyJS();
    
    // Create production HTML
    createProductionHTML();
    
    // Copy assets
    copyAssets();
    
    console.log('\n🎉 Production build complete!');
    console.log('📁 Files ready in ./dist/ directory');
    console.log('🌐 Deploy ./dist/ to your hosting platform');
    
  } catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
  }
}

// Run build
if (require.main === module) {
  build();
}

module.exports = { build };