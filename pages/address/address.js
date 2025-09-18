// pages/address/address.js
Page({
  data: {
    addressList: [
      {
        id: 1,
        name: '张三',
        phone: '13800138000',
        detail: '北京市朝阳区三里屯街道工体北路8号',
        isDefault: true
      },
      {
        id: 2,
        name: '李四',
        phone: '13900139000',
        detail: '上海市浦东新区陆家嘴金融贸易区',
        isDefault: false
      }
    ]
  },

  onLoad() {
    this.loadAddressList()
  },

  // 加载地址列表
  loadAddressList() {
    console.log('加载地址列表')
  },

  // 添加地址
  addAddress() {
    wx.navigateTo({
      url: '/pages/address-edit/address-edit'
    })
  },

  // 编辑地址
  editAddress(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/address-edit/address-edit?id=${id}`
    })
  },

  // 删除地址
  deleteAddress(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '提示',
      content: '确定要删除这个地址吗？',
      success: (res) => {
        if (res.confirm) {
          // 删除地址逻辑
          wx.showToast({
            title: '删除成功',
            icon: 'success'
          })
        }
      }
    })
  }
})

