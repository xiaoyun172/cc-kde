const fs = require('fs');

// 创建一个简单的SVG图标
function createSimpleIcon() {
  // 创建一个简化的SVG图标
  const svgContent = `<svg width="128" height="128" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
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
  </defs>
  
  <!-- 背景圆形 -->
  <circle cx="64" cy="64" r="60" fill="url(#bgGradient)" stroke="url(#mainGradient)" stroke-width="2"/>
  
  <!-- 主要文字区域 -->
  <rect x="20" y="35" width="88" height="58" rx="8" fill="url(#mainGradient)" opacity="0.1"/>
  
  <!-- "one" 文字 -->
  <text x="64" y="55" font-family="Arial, sans-serif" font-size="24" font-weight="bold" 
        text-anchor="middle" fill="#00D4FF">one</text>
  
  <!-- ".1" 文字 -->
  <text x="64" y="80" font-family="Arial, sans-serif" font-size="32" font-weight="bold" 
        text-anchor="middle" fill="#FFD700">.1</text>
  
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
  <circle cx="64" cy="18" r="3" fill="#FFD700"/>
  <!-- 底部装饰 -->
  <circle cx="64" cy="110" r="3" fill="#00D4FF"/>
</svg>`;

  // 保存SVG文件
  fs.writeFileSync('icon-final.svg', svgContent);
  console.log('✅ 生成了 icon-final.svg');
  
  console.log('');
  console.log('🎯 下一步操作：');
  console.log('1. 打开浏览器中的 create-one1-icon.html');
  console.log('2. 点击 "Download 128x128 PNG" 按钮');
  console.log('3. 将下载的文件重命名为 icon.png');
  console.log('4. 替换项目根目录中的 icon.png 文件');
  console.log('');
  console.log('或者使用在线工具：');
  console.log('- 访问 https://convertio.co/svg-png/');
  console.log('- 上传 icon-final.svg');
  console.log('- 下载转换后的PNG文件');
}

createSimpleIcon();
