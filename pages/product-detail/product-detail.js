// pages/product-detail/product-detail.js
Page({
  data: {
    product: {
      id: 1,
      name: '高品质智能手机',
      price: 2999,
      originalPrice: 3999,
      sales: 1234,
      stock: 99,
      images: [
        'https://picsum.photos/400/400?random=1',
        'https://picsum.photos/400/400?random=2',
        'https://picsum.photos/400/400?random=3'
      ],
      colors: ['黑色', '白色', '蓝色'],
      capacities: ['128GB', '256GB', '512GB']
    },
    selectedSpecs: {
      color: '黑色',
      capacity: '128GB'
    },
    quantity: 1
  },

  onLoad(options) {
    const id = options.id
    if (id) {
      this.loadProductDetail(id)
    }
  },

  // 加载商品详情
  loadProductDetail(id) {
    console.log('加载商品详情:', id)
    // 这里可以根据id加载具体的商品信息
  },

  // 选择规格
  selectSpec(e) {
    const type = e.currentTarget.dataset.type
    const value = e.currentTarget.dataset.value
    this.setData({
      [`selectedSpecs.${type}`]: value
    })
  },

  // 减少数量
  decreaseQuantity() {
    if (this.data.quantity > 1) {
      this.setData({
        quantity: this.data.quantity - 1
      })
    }
  },

  // 增加数量
  increaseQuantity() {
    if (this.data.quantity < this.data.product.stock) {
      this.setData({
        quantity: this.data.quantity + 1
      })
    } else {
      wx.showToast({
        title: '库存不足',
        icon: 'none'
      })
    }
  },

  // 加入购物车
  addToCart() {
    wx.showToast({
      title: '已加入购物车',
      icon: 'success'
    })
  },

  // 立即购买
  buyNow() {
    wx.navigateTo({
      url: '/pages/order/order?type=buy'
    })
  }
})

