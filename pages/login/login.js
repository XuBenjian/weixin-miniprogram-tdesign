// pages/login/login.js
Page({
  data: {
    phone: '',
    code: '',
    codeDisabled: false,
    codeText: '获取验证码',
    loginLoading: false
  },

  // 手机号输入
  onPhoneChange(e) {
    this.setData({
      phone: e.detail.value
    })
  },

  // 验证码输入
  onCodeChange(e) {
    this.setData({
      code: e.detail.value
    })
  },

  // 发送验证码
  sendCode() {
    if (!this.data.phone) {
      wx.showToast({
        title: '请输入手机号',
        icon: 'none'
      })
      return
    }

    if (!/^1[3-9]\d{9}$/.test(this.data.phone)) {
      wx.showToast({
        title: '手机号格式不正确',
        icon: 'none'
      })
      return
    }

    // 模拟发送验证码
    this.setData({
      codeDisabled: true,
      codeText: '60s后重试'
    })

    let countdown = 60
    const timer = setInterval(() => {
      countdown--
      this.setData({
        codeText: `${countdown}s后重试`
      })
      
      if (countdown <= 0) {
        clearInterval(timer)
        this.setData({
          codeDisabled: false,
          codeText: '获取验证码'
        })
      }
    }, 1000)

    wx.showToast({
      title: '验证码已发送',
      icon: 'success'
    })
  },

  // 登录
  handleLogin() {
    if (!this.data.phone) {
      wx.showToast({
        title: '请输入手机号',
        icon: 'none'
      })
      return
    }

    if (!this.data.code) {
      wx.showToast({
        title: '请输入验证码',
        icon: 'none'
      })
      return
    }

    this.setData({
      loginLoading: true
    })

    // 模拟登录
    setTimeout(() => {
      wx.setStorageSync('token', 'mock_token_' + Date.now())
      wx.setStorageSync('userInfo', {
        nickname: '用户' + Math.floor(Math.random() * 10000),
        avatar: 'https://picsum.photos/100/100?random=' + Math.floor(Math.random() * 100),
        phone: this.data.phone
      })

      this.setData({
        loginLoading: false
      })

      wx.showToast({
        title: '登录成功',
        icon: 'success'
      })

      setTimeout(() => {
        wx.navigateBack()
      }, 1500)
    }, 2000)
  }
})

