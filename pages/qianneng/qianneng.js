Page({
  data: {
    bossList: [
      {
        bigBoss: '1',
        smallBoss: '火焰守卫',
        location: '阴阳套潜能',
        imageUrl: 'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869SwNEjRu54XSfZw10Ij11MqRjY1GknbIRzp1bMwLiaa8L1MzLov1B9HhnHggCMh4MAdzZtiaiaYjHyGg/640?wx_fmt=jpeg&amp;from=appmsg'
      },
      {
        bigBoss: '2',
        smallBoss: '冰霜卫士',
        location: '猛火套潜能',
        imageUrl: 'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFyu2cD2FH7n43u3jdmoicGIibSJmNqYGJn29bW5NwKC8lwU8lHaOPl18Q/640?wx_fmt=jpeg&amp;from=appmsg'
      }
      // 可以继续添加更多数据
    ]
  },
  onShareAppMessage() {
    return {
      title: '永劫无间手游共斗诛神助手',
      path: '/pages/qianneng/qianneng', // 分享路径，必须是有效页面路径
      imageUrl: 'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFjlmVbxzCFO25TOoKD3Acqvic7ZHSViciczTRPNEN9J1At495Nhz3BCE5A/640?wx_fmt=jpeg&amp;from=appmsg' // 可选，分享图片
    };
  },
  previewImage(e) {
    const currentUrl = e.currentTarget.dataset.src;
    wx.previewImage({
      current: currentUrl,
      urls: [currentUrl]
    });
  },
  
});
