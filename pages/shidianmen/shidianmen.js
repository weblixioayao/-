// pages/shidianmen/shidianmen.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    act:'30',
    dataList:[
      { "index": 1, "guai": "小怪+小怪+开山鬼", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFcSpq4MQKZtqMN74rkylXJXzlJAEfib6SsxyiaXA5Z8vlnOciazym1dFzA/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 2, "guai": "万象·魁石", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFYx0FcDibcY7LvzzoRrEXvdibPKcBj9eUZl324pMZTHjfMNiahfIL3fpgA/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 3, "guai": "万象·狱炎", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFqv4YSMoTIwZAT3RvY4LYI6dQ8ZbxPBzDZxicJbdAT189GovmdIydeJA/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 4, "guai": "小怪+小怪+泰逢", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFAlUqynKibiawYTIib7fYGpQ9ibORgfRiaGgprcJnyPTUTWh6Ku55b8qhVng/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 5, "guai": "万象·魈", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFUbV9fJ5wwrwAUDtbibw0RWeb3ibhsPxkuYJe35VDpU5KMhzG9f8esIiaw/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 6, "guai": "万象·烁金", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyF7G8TxZGC6nbbm8hJReic8sdLz6KcwjLlubOgZ0Zmhd45gZnYNxpatvQ/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 7, "guai": "小怪+小怪+俎鬼", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFaT35wvPVE6XBnsmVwUcjt4iagNoYezcBAGDxmsB5yKHb46iabAL2uu7g/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 8, "guai": "万象·狱炎", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFqv4YSMoTIwZAT3RvY4LYI6dQ8ZbxPBzDZxicJbdAT189GovmdIydeJA/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 9, "guai": "万象·魁石", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFYx0FcDibcY7LvzzoRrEXvdibPKcBj9eUZl324pMZTHjfMNiahfIL3fpgA/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 10, "guai": "石夷+泰逢", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFAlUqynKibiawYTIib7fYGpQ9ibORgfRiaGgprcJnyPTUTWh6Ku55b8qhVng/640?wx_fmt=jpeg&from=appmsg","https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFygrDfMvGKFH4SVbq9iaXUxy7OyhmRV3CEicp2Oh9Tlb8BlR5vxQrSZVA/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 11, "guai": "小怪+小怪+万象·魈", "dafa": "", "taozhuang": "", "img":["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFUbV9fJ5wwrwAUDtbibw0RWeb3ibhsPxkuYJe35VDpU5KMhzG9f8esIiaw/640?wx_fmt=jpeg&from=appmsg"]  },
      { "index": 12, "guai": "万象·金罡", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFa9NB6XZ8bX0lDGWAhgQWq02GgEibTVnJibE8ZRRVkiaUWPJSqyKX9Odlg/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 13, "guai": "万象·焚噬", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFH7fmEkB98PtdFzZTcMnicf0YmZP81vx6KrambHWYhZ2X3HBW5VyWhpA/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 14, "guai": "小怪+小怪+万象·魁石", "dafa": "", "taozhuang": "", "img":["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFYx0FcDibcY7LvzzoRrEXvdibPKcBj9eUZl324pMZTHjfMNiahfIL3fpgA/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 15, "guai": "万象·魈+俎鬼", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFUbV9fJ5wwrwAUDtbibw0RWeb3ibhsPxkuYJe35VDpU5KMhzG9f8esIiaw/640?wx_fmt=jpeg&from=appmsg","https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFaT35wvPVE6XBnsmVwUcjt4iagNoYezcBAGDxmsB5yKHb46iabAL2uu7g/640?wx_fmt=jpeg&from=appmsg"]  },
      { "index": 16, "guai": "万象·金罡", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFa9NB6XZ8bX0lDGWAhgQWq02GgEibTVnJibE8ZRRVkiaUWPJSqyKX9Odlg/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 17, "guai": "小怪+小怪+万象·狱炎", "dafa": "", "taozhuang": "", "img":["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFqv4YSMoTIwZAT3RvY4LYI6dQ8ZbxPBzDZxicJbdAT189GovmdIydeJA/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 18, "guai": "万象·岩魃", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFCDv1NaW67HXtIPntP7wk1pk4WguWpWZb9l8IMFIiaJrK2o4Thzf9zVg/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 19, "guai": "万象·兽", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFWWF7pOeosniaJgjBAzicKBPSVO1W7EtBgXlQAWFiaLmcUFFdA9sg9Zaqw/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 20, "guai": "万象·金罡+万象·烁金", "dafa": "推荐单刷，注意怪物攻击节奏，利用四像化叠猛火层数", "taozhuang": "焚神怒套装+四化衍一套装", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFa9NB6XZ8bX0lDGWAhgQWq02GgEibTVnJibE8ZRRVkiaUWPJSqyKX9Odlg/640?wx_fmt=jpeg&from=appmsg","https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyF7G8TxZGC6nbbm8hJReic8sdLz6KcwjLlubOgZ0Zmhd45gZnYNxpatvQ/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 21, "guai": "小怪+（小怪+焚噬）", "dafa": "", "taozhuang": "", "img":["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFH7fmEkB98PtdFzZTcMnicf0YmZP81vx6KrambHWYhZ2X3HBW5VyWhpA/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 22, "guai": "万象·岩魃+万象·狱炎", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFCDv1NaW67HXtIPntP7wk1pk4WguWpWZb9l8IMFIiaJrK2o4Thzf9zVg/640?wx_fmt=jpeg&from=appmsg","https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFqv4YSMoTIwZAT3RvY4LYI6dQ8ZbxPBzDZxicJbdAT189GovmdIydeJA/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 23, "guai": "万象·兽", "dafa": "", "taozhuang": "", "img":["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFWWF7pOeosniaJgjBAzicKBPSVO1W7EtBgXlQAWFiaLmcUFFdA9sg9Zaqw/640?wx_fmt=jpeg&from=appmsg"]},
      { "index": 24, "guai": "万象金罡+中途召唤开山鬼", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFa9NB6XZ8bX0lDGWAhgQWq02GgEibTVnJibE8ZRRVkiaUWPJSqyKX9Odlg/640?wx_fmt=jpeg&from=appmsg","https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFcSpq4MQKZtqMN74rkylXJXzlJAEfib6SsxyiaXA5Z8vlnOciazym1dFzA/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 25, "guai": "万象·焚噬+俎鬼", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFH7fmEkB98PtdFzZTcMnicf0YmZP81vx6KrambHWYhZ2X3HBW5VyWhpA/640?wx_fmt=jpeg&from=appmsg","https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFaT35wvPVE6XBnsmVwUcjt4iagNoYezcBAGDxmsB5yKHb46iabAL2uu7g/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 26, "guai": "小怪+小怪+俎鬼", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFaT35wvPVE6XBnsmVwUcjt4iagNoYezcBAGDxmsB5yKHb46iabAL2uu7g/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 27, "guai": "万象·狱炎", "dafa": "推荐单打，注意怪物攻击节奏，利用四像化叠猛火层数，攻击节奏快，注意躲避，振刀后大概率出蓝刀（3-5次）", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFqv4YSMoTIwZAT3RvY4LYI6dQ8ZbxPBzDZxicJbdAT189GovmdIydeJA/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 28, "guai": "万象·魁石", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFYx0FcDibcY7LvzzoRrEXvdibPKcBj9eUZl324pMZTHjfMNiahfIL3fpgA/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 29, "guai": "开山鬼+石夷", "dafa": "推荐单刷，注意怪物攻击节奏，利用四像化叠猛火层数", "taozhuang": "焚神怒套装+四化衍一套装", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFcSpq4MQKZtqMN74rkylXJXzlJAEfib6SsxyiaXA5Z8vlnOciazym1dFzA/640?wx_fmt=jpeg&from=appmsg","https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFAlUqynKibiawYTIib7fYGpQ9ibORgfRiaGgprcJnyPTUTWh6Ku55b8qhVng/640?wx_fmt=jpeg&from=appmsg"] },
       { "index": 30, "guai": "万象·兽", "dafa": "抖音搜帮主，作品有本层怪物的动作详解", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFWWF7pOeosniaJgjBAzicKBPSVO1W7EtBgXlQAWFiaLmcUFFdA9sg9Zaqw/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 31, "guai": "万象·金罡中途召唤两个小怪", "dafa": "", "taozhuang": "", "img": ["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFa9NB6XZ8bX0lDGWAhgQWq02GgEibTVnJibE8ZRRVkiaUWPJSqyKX9Odlg/640?wx_fmt=jpeg&from=appmsg"] },
      { "index": 32, "guai": "小怪+小怪+万象·狱炎", "dafa": "", "taozhuang": "", "img":["https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFqv4YSMoTIwZAT3RvY4LYI6dQ8ZbxPBzDZxicJbdAT189GovmdIydeJA/640?wx_fmt=jpeg&from=appmsg"]}
    ]
    
    
    
    
  },
  active(event) {
    this.setData({
      act: event.currentTarget.dataset.i
    });
  },
  onShareAppMessage() {
    return {
      title: '永劫无间手游共斗诛神助手',
      path: '/pages/shidianmen/shidianmen', // 分享路径，必须是有效页面路径
      imageUrl: 'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFjlmVbxzCFO25TOoKD3Acqvic7ZHSViciczTRPNEN9J1At495Nhz3BCE5A/640?wx_fmt=jpeg&amp;from=appmsg' // 可选，分享图片
    };
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})