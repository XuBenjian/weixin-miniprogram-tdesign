// pages/cart/cart.js
Page({
  data: {
    selectAll: false,
    cartList: [
      {
        id: 1,
        name: '高品质智能手机',
        spec: '黑色 128GB',
        price: 2999,
        originalPrice: 3999,
        image: 'https://picsum.photos/200/200?random=1',
        quantity: 1,
        stock: 99,
        selected: true
      },
      {
        id: 2,
        name: '无线蓝牙耳机',
        spec: '白色',
        price: 199,
        originalPrice: 299,
        image: 'https://picsum.photos/200/200?random=2',
        quantity: 2,
        stock: 50,
        selected: true
      },
      {
        id: 3,
        name: '智能手表',
        spec: '蓝色 42mm',
        price: 1299,
        originalPrice: 1599,
        image: 'https://picsum.photos/200/200?random=3',
        quantity: 1,
        stock: 30,
        selected: false
      }
    ]
  },

  onLoad() {
    this.loadCartData()
  },

  onShow() {
    this.updateSelectAll()
  },

  onPullDownRefresh() {
    this.loadCartData()
    setTimeout(() => {
      wx.stopPullDownRefresh()
    }, 1000)
  },

  // 加载购物车数据
  loadCartData() {
    console.log('加载购物车数据')
  },

  // 全选/取消全选
  handleSelectAll(e) {
    const selectAll = e.detail.value
    this.setData({
      selectAll: selectAll
    })
    this.cartList.forEach((item, index) => {
      this.setData({
        [`cartList[${index}].selected`]: selectAll
      })
    })
  },

  // 单个商品选择
  handleItemSelect(e) {
    const index = e.currentTarget.dataset.index
    const selected = e.detail.value
    this.setData({
      [`cartList[${index}].selected`]: selected
    })
    this.updateSelectAll()
  },

  // 更新全选状态
  updateSelectAll() {
    const allSelected = this.data.cartList.length > 0 && this.data.cartList.every(item => item.selected)
    this.setData({
      selectAll: allSelected
    })
  },

  // 减少数量
  decreaseQuantity(e) {
    const index = e.currentTarget.dataset.index
    if (this.data.cartList[index].quantity > 1) {
      this.setData({
        [`cartList[${index}].quantity`]: this.data.cartList[index].quantity - 1
      })
    }
  },

  // 增加数量
  increaseQuantity(e) {
    const index = e.currentTarget.dataset.index
    if (this.data.cartList[index].quantity < this.data.cartList[index].stock) {
      this.setData({
        [`cartList[${index}].quantity`]: this.data.cartList[index].quantity + 1
      })
    } else {
      wx.showToast({
        title: '库存不足',
        icon: 'none'
      })
    }
  },

  // 删除商品
  removeItem(e) {
    const index = e.currentTarget.dataset.index
    wx.showModal({
      title: '提示',
      content: '确定要删除这个商品吗？',
      success: (res) => {
        if (res.confirm) {
          this.data.cartList.splice(index, 1)
          this.setData({
            cartList: this.data.cartList
          })
          this.updateSelectAll()
          wx.showToast({
            title: '已删除',
            icon: 'success'
          })
        }
      }
    })
  },

  // 跳转到结算
  goToCheckout() {
    if (this.data.selectedCount === 0) {
      wx.showToast({
        title: '请选择商品',
        icon: 'none'
      })
      return
    }
    
    wx.navigateTo({
      url: '/pages/order/order?type=checkout'
    })
  },

  // 跳转到首页
  goToIndex() {
    wx.switchTab({
      url: '/pages/index/index'
    })
  },

  // 计算属性
  get selectedCount() {
    return this.data.cartList.filter(item => item.selected).length
  },

  get totalPrice() {
    return this.data.cartList
      .filter(item => item.selected)
      .reduce((total, item) => total + (item.price * item.quantity), 0)
      .toFixed(2)
  }
})

