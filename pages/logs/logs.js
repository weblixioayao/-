Page({
  data: {
    result: '永劫手游共斗诛神接单群',
    imgUrl: 'https://mmbiz.qpic.cn/sz_mmbiz_png/jicg5WN7869RRESIenGSE3NpNcuvr46FYSVm1ImOfDibMaa00GBYP2b2zln8owEPvapJlyNemRiaP8icDZndAx0wng/640?wx_fmt=png&from=appmsg'
  },

  onImageTap() {
    wx.previewImage({
      current: this.data.imgUrl, // 当前显示图片的http链接
      urls: [this.data.imgUrl]    // 需要预览的图片http链接列表
    });
  }
});
