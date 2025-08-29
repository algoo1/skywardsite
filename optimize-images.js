// Image Optimization Script for Skyward Travel
// Converts images to WebP format and creates multiple sizes

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Image sizes for responsive design
const SIZES = {
  small: 400,
  medium: 800,
  large: 1200,
  xlarge: 1600
};

// Quality settings
const WEBP_QUALITY = 85;
const JPEG_QUALITY = 90;

// Function to optimize a single image
async function optimizeImage(inputPath, outputDir, filename) {
  try {
    const baseName = path.parse(filename).name;
    
    // Create output directory if it doesn't exist
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Generate multiple sizes in WebP format
    for (const [sizeName, width] of Object.entries(SIZES)) {
      const webpPath = path.join(outputDir, `${baseName}-${sizeName}.webp`);
      const jpegPath = path.join(outputDir, `${baseName}-${sizeName}.jpg`);
      
      // Create WebP version
      await sharp(inputPath)
        .resize(width, null, { withoutEnlargement: true })
        .webp({ quality: WEBP_QUALITY })
        .toFile(webpPath);
      
      // Create JPEG fallback
      await sharp(inputPath)
        .resize(width, null, { withoutEnlargement: true })
        .jpeg({ quality: JPEG_QUALITY })
        .toFile(jpegPath);
      
      console.log(`✓ Generated ${sizeName} versions for ${filename}`);
    }
  } catch (error) {
    console.error(`Error optimizing ${filename}:`, error.message);
  }
}

// Function to process all images in a directory
async function processDirectory(inputDir, outputDir) {
  try {
    const files = fs.readdirSync(inputDir);
    
    for (const file of files) {
      const inputPath = path.join(inputDir, file);
      const stat = fs.statSync(inputPath);
      
      if (stat.isDirectory()) {
        // Recursively process subdirectories
        const subOutputDir = path.join(outputDir, file);
        await processDirectory(inputPath, subOutputDir);
      } else if (/\.(jpg|jpeg|png)$/i.test(file)) {
        // Process image files
        await optimizeImage(inputPath, outputDir, file);
      }
    }
  } catch (error) {
    console.error(`Error processing directory ${inputDir}:`, error.message);
  }
}

// Main optimization function
async function optimizeAllImages() {
  console.log('🚀 Starting image optimization...');
  
  const assetsDir = path.join(__dirname, 'assets', 'images');
  const optimizedDir = path.join(__dirname, 'assets', 'images-optimized');
  
  // Create optimized directory
  if (!fs.existsSync(optimizedDir)) {
    fs.mkdirSync(optimizedDir, { recursive: true });
  }
  
  // Process all image directories
  await processDirectory(assetsDir, optimizedDir);
  
  console.log('✅ Image optimization complete!');
  console.log('📁 Optimized images saved to:', optimizedDir);
}

// Generate responsive image HTML helper
function generateResponsiveImageHTML(imagePath, alt, className = '', loading = 'lazy') {
  const baseName = path.parse(imagePath).name;
  const dir = path.dirname(imagePath);
  
  return `
<picture class="${className}">
  <source 
    srcset="${dir}/${baseName}-small.webp 400w,
            ${dir}/${baseName}-medium.webp 800w,
            ${dir}/${baseName}-large.webp 1200w,
            ${dir}/${baseName}-xlarge.webp 1600w"
    sizes="(max-width: 480px) 400px,
           (max-width: 768px) 800px,
           (max-width: 1200px) 1200px,
           1600px"
    type="image/webp">
  <source 
    srcset="${dir}/${baseName}-small.jpg 400w,
            ${dir}/${baseName}-medium.jpg 800w,
            ${dir}/${baseName}-large.jpg 1200w,
            ${dir}/${baseName}-xlarge.jpg 1600w"
    sizes="(max-width: 480px) 400px,
           (max-width: 768px) 800px,
           (max-width: 1200px) 1200px,
           1600px">
  <img src="${dir}/${baseName}-medium.jpg" alt="${alt}" loading="${loading}">
</picture>`;
}

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    optimizeAllImages,
    optimizeImage,
    generateResponsiveImageHTML
  };
}

// Run optimization if script is executed directly
if (require.main === module) {
  optimizeAllImages().catch(console.error);
}