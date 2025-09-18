# 图标资源指南

## 📱 TabBar 图标

### 当前状态
项目中的 TabBar 图标已暂时移除，使用纯文字导航。这样可以避免图片找不到的错误。

### 添加图标的方法

#### 方法1: 使用在线图标库
1. 访问 [iconfont](https://www.iconfont.cn/) 或 [iconpark](https://iconpark.cn/)
2. 搜索 "首页"、"分类"、"个人中心" 相关图标
3. 下载 PNG 格式，尺寸 81x81px
4. 将图标文件放入 `images/tabbar/` 目录

#### 方法2: 使用设计工具
1. 使用 Figma、Sketch 或 Photoshop 设计图标
2. 导出为 PNG 格式，尺寸 81x81px
3. 确保背景透明
4. 将图标文件放入 `images/tabbar/` 目录

#### 方法3: 使用 AI 生成
1. 使用 Midjourney、DALL-E 等 AI 工具生成图标
2. 调整尺寸为 81x81px
3. 确保背景透明
4. 将图标文件放入 `images/tabbar/` 目录

### 图标文件命名
```
images/tabbar/
├── home.png          # 首页图标（未选中）
├── home-active.png   # 首页图标（选中）
├── category.png      # 分类图标（未选中）
├── category-active.png # 分类图标（选中）
├── profile.png       # 个人中心图标（未选中）
└── profile-active.png # 个人中心图标（选中）
```

### 恢复图标配置
添加图标文件后，在 `app.json` 中恢复图标配置：

```json
{
  "tabBar": {
    "color": "#7A7E83",
    "selectedColor": "#3cc51f",
    "borderStyle": "black",
    "backgroundColor": "#ffffff",
    "list": [
      {
        "pagePath": "pages/index/index",
        "iconPath": "images/tabbar/home.png",
        "selectedIconPath": "images/tabbar/home-active.png",
        "text": "首页"
      },
      {
        "pagePath": "pages/category/category",
        "iconPath": "images/tabbar/category.png",
        "selectedIconPath": "images/tabbar/category-active.png",
        "text": "分类"
      },
      {
        "pagePath": "pages/profile/profile",
        "iconPath": "images/tabbar/profile.png",
        "selectedIconPath": "images/tabbar/profile-active.png",
        "text": "个人中心"
      }
    ]
  }
}
```

## 🎨 其他图片资源

### Logo 图片
- 位置: `images/logo.png`
- 当前使用: TDesign 图标组件
- 如需替换: 将 logo.png 文件放入 `images/` 目录

### 商品图片
- 当前使用: 在线图片 (picsum.photos)
- 生产环境: 建议使用 CDN 或本地图片

## 🔧 快速解决方案

如果暂时不需要图标，可以保持当前的纯文字 TabBar 配置，项目依然可以正常运行。

## 📝 注意事项

1. 图标尺寸必须是 81x81px
2. 背景必须透明
3. 文件格式建议使用 PNG
4. 选中和未选中状态要有明显区别
5. 建议使用统一的风格和色彩
