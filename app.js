// app.js
App({
  onLaunch() {
    console.log('App Launch')
    // 初始化应用
    this.initApp()
  },
  onShow() {
    console.log('App Show')
  },
  onHide() {
    console.log('App Hide')
  },
  
  // 全局数据
  globalData: {
    userInfo: null,
    token: null
  },
  
  // 初始化应用
  initApp() {
    // 检查登录状态
    this.checkLoginStatus()
    // 初始化主题
    this.initTheme()
  },
  
  // 检查登录状态
  checkLoginStatus() {
    const token = wx.getStorageSync('token')
    if (token) {
      this.globalData.token = token
      // 验证token有效性
      this.validateToken(token)
    }
  },
  
  // 验证token
  validateToken(token) {
    // 这里可以调用API验证token
    console.log('验证token:', token)
  },
  
  // 初始化主题
  initTheme() {
    // 初始化主题色
    wx.setStorageSync('theme', 'light')
  }
})

