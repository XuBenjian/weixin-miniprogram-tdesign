#!/bin/bash

# 微信小程序启动脚本

echo "🚀 启动微信小程序项目..."
echo ""

# 检查Node.js环境
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 未找到Node.js环境，请先安装Node.js"
    exit 1
fi

# 检查npm环境
if ! command -v npm &> /dev/null; then
    echo "❌ 错误: 未找到npm环境，请先安装npm"
    exit 1
fi

# 检查是否已安装依赖
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖包..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ 依赖安装失败"
        exit 1
    fi
    echo "✅ 依赖安装完成"
    echo ""
fi

echo "✅ 项目准备完成！"
echo ""
echo "📱 使用微信开发者工具打开项目："
echo "1. 打开微信开发者工具"
echo "2. 选择 '导入项目'"
echo "3. 选择项目目录: $(pwd)"
echo "4. 填写 AppID (测试号即可)"
echo "5. 点击 '导入' 开始开发"
echo ""
echo "🎉 项目结构："
echo "├── pages/          # 页面目录"
echo "├── images/         # 图片资源"
echo "├── app.js         # 应用入口"
echo "├── app.json       # 应用配置"
echo "└── app.wxss       # 全局样式"
echo ""
echo "📚 技术栈："
echo "- 原生微信小程序"
echo "- TDesign 组件库"
echo "- JavaScript"
echo "- WXSS"
echo ""
echo "🔧 开发说明："
echo "- 所有页面已创建完成"
echo "- 使用 TDesign 组件库"
echo "- 参照 uni-page-vue3 功能实现"
echo "- 支持 TabBar 导航（当前为纯文字模式）"
echo "- 包含完整的电商功能模块"
echo ""
echo "📱 图标说明："
echo "- TabBar 图标已暂时移除，避免图片找不到错误"
echo "- 查看 ICON_GUIDE.md 了解如何添加图标"
echo "- 项目可以正常运行，无需图标也能使用"
echo ""
echo "✨ 开始开发吧！"

