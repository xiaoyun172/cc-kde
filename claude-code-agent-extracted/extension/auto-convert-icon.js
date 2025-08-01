const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

console.log('🎨 Claude code agent no.1 - 自动图标转换器');
console.log('');

// 检查是否存在SVG文件
const svgFiles = [
  'icon-one1.svg',
  'icon-final.svg', 
  'icon-temp.svg'
];

let selectedSvg = null;
for (const file of svgFiles) {
  if (fs.existsSync(file)) {
    selectedSvg = file;
    break;
  }
}

if (!selectedSvg) {
  console.log('❌ 未找到SVG图标文件');
  console.log('');
  console.log('🎯 请使用以下方法之一：');
  console.log('1. 打开浏览器中的 create-one1-icon.html');
  console.log('2. 点击 "Download 128x128 PNG" 按钮');
  console.log('3. 将下载的文件重命名为 icon.png');
  process.exit(1);
}

console.log(`✅ 找到SVG文件: ${selectedSvg}`);

// 创建一个简单的HTML页面来转换SVG
const htmlContent = `<!DOCTYPE html>
<html>
<head>
    <title>Auto Convert SVG to PNG</title>
</head>
<body>
    <canvas id="canvas" width="128" height="128" style="display: none;"></canvas>
    <script>
        // 读取SVG内容
        const svgContent = \`${fs.readFileSync(selectedSvg, 'utf8')}\`;
        
        // 创建图像
        const img = new Image();
        const canvas = document.getElementById('canvas');
        const ctx = canvas.getContext('2d');
        
        img.onload = function() {
            ctx.drawImage(img, 0, 0, 128, 128);
            
            // 转换为PNG
            canvas.toBlob(function(blob) {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'icon.png';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                
                console.log('✅ PNG图标已生成并下载');
            }, 'image/png');
        };
        
        // 将SVG转换为Data URL
        const svgBlob = new Blob([svgContent], {type: 'image/svg+xml'});
        const url = URL.createObjectURL(svgBlob);
        img.src = url;
    </script>
</body>
</html>`;

// 保存HTML文件
fs.writeFileSync('auto-convert.html', htmlContent);

console.log('✅ 已创建自动转换页面: auto-convert.html');
console.log('');
console.log('🚀 正在自动打开浏览器...');

// 自动打开浏览器
const htmlPath = path.resolve('auto-convert.html');
const command = process.platform === 'win32' ? `start "" "${htmlPath}"` : 
               process.platform === 'darwin' ? `open "${htmlPath}"` : 
               `xdg-open "${htmlPath}"`;

exec(command, (error) => {
  if (error) {
    console.log('❌ 无法自动打开浏览器');
    console.log('');
    console.log('🎯 请手动操作：');
    console.log(`1. 打开浏览器`);
    console.log(`2. 访问: file://${htmlPath}`);
    console.log(`3. 图标将自动下载为 icon.png`);
  } else {
    console.log('✅ 浏览器已打开，图标将自动下载');
    console.log('');
    console.log('📥 下载完成后：');
    console.log('1. 将下载的 icon.png 文件移动到项目根目录');
    console.log('2. 替换现有的 icon.png 文件');
    console.log('3. 运行: npm run compile && vsce package');
  }
});

// 等待几秒后清理
setTimeout(() => {
  console.log('');
  console.log('🎯 如果自动下载没有开始，请：');
  console.log('1. 检查浏览器是否阻止了下载');
  console.log('2. 手动右键保存图标');
  console.log('3. 或使用在线SVG转PNG工具');
}, 5000);
