const fs = require('fs');
const path = require('path');

// 创建简化的one.1风格图标数据
function generateOne1Icon(size) {
  const canvas = `<svg width="${size}" height="${size}" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="mainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#00D4FF;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#0099CC;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#FFD700;stop-opacity:1" />
    </linearGradient>
    <radialGradient id="bgGradient" cx="50%" cy="50%" r="50%">
      <stop offset="0%" style="stop-color:#1a1a2e;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#0f0f1a;stop-opacity:1" />
    </radialGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
      <feMerge> 
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  
  <!-- 背景圆形 -->
  <circle cx="64" cy="64" r="60" fill="url(#bgGradient)" stroke="url(#mainGradient)" stroke-width="2"/>
  
  <!-- 主要文字区域 -->
  <rect x="20" y="35" width="88" height="58" rx="8" fill="url(#mainGradient)" opacity="0.1"/>
  
  <!-- "one" 文字 -->
  <text x="64" y="55" font-family="Arial, sans-serif" font-size="24" font-weight="bold" 
        text-anchor="middle" fill="url(#mainGradient)" filter="url(#glow)">one</text>
  
  <!-- ".1" 文字 -->
  <text x="64" y="80" font-family="Arial, sans-serif" font-size="32" font-weight="bold" 
        text-anchor="middle" fill="#FFD700" filter="url(#glow)">.1</text>
  
  <!-- 装饰电路 -->
  <g stroke="url(#mainGradient)" stroke-width="1.5" fill="none" opacity="0.7">
    <path d="M15 40 L35 40"/>
    <path d="M15 60 L35 60"/>
    <path d="M15 80 L35 80"/>
    <path d="M93 40 L113 40"/>
    <path d="M93 60 L113 60"/>
    <path d="M93 80 L113 80"/>
    <circle cx="30" cy="40" r="2" fill="#00D4FF"/>
    <circle cx="30" cy="60" r="2" fill="#0099CC"/>
    <circle cx="30" cy="80" r="2" fill="#FFD700"/>
    <circle cx="98" cy="40" r="2" fill="#00D4FF"/>
    <circle cx="98" cy="60" r="2" fill="#0099CC"/>
    <circle cx="98" cy="80" r="2" fill="#FFD700"/>
  </g>
  
  <!-- 顶部装饰 -->
  <circle cx="64" cy="18" r="3" fill="#FFD700" filter="url(#glow)"/>
  <!-- 底部装饰 -->
  <circle cx="64" cy="110" r="3" fill="#00D4FF" filter="url(#glow)"/>
</svg>`;
  
  return canvas;
}

// 生成不同尺寸的SVG文件
const sizes = [16, 32, 64, 128];

sizes.forEach(size => {
  const svgContent = generateOne1Icon(size);
  const filename = `icon-one1-${size}.svg`;
  fs.writeFileSync(filename, svgContent);
  console.log(`Generated ${filename}`);
});

console.log('All one.1 style icons generated successfully!');
console.log('');
console.log('📝 Next steps:');
console.log('1. Use an online SVG to PNG converter to convert these SVG files to PNG');
console.log('2. Or use a tool like Inkscape: inkscape --export-png=icon.png --export-width=128 icon-one1-128.svg');
console.log('3. Replace the existing icon.png with the new one.1 style icon');
