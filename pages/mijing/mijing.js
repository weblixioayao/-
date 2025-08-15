Page({
  data: {
    bossList: [
      {
        bigBoss: '万象·金罡',
        smallBoss: '万象·烁金，万象·狱炎',
        location: '天人城',
        imageUrl: 'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869SwNEjRu54XSfZw10Ij11MqbQBQUov4ibXBRNknCj3HLd3Z8s7bTRll6A2aXD2GxqoVYnjFY0mqcGQ/640?wx_fmt=jpeg&amp;from=appmsg'
      },
      {
        bigBoss: '万象·金罡',
        smallBoss: '万象·烁金，万象·狱炎',
        location: '天人城',
        imageUrl: 'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869SwNEjRu54XSfZw10Ij11MqeuUhbLsHdIx7Frx7swPvdCrLuAIZwtVvzvtGTphUoiaCKTDO36gwUqw/640?wx_fmt=jpeg&amp;from=appmsg'
      },
      {
        bigBoss: '万象·焚噬',
        smallBoss: '万象·烁金，万象·狱炎',
        location: '落日寺',
        imageUrl: 'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869SwNEjRu54XSfZw10Ij11MqAlV7gicMycHXUcZCLicz781ibpf0wakbzVSibKzBV1IicI8q5mDERkc5j4Q/640?wx_fmt=jpeg&amp;from=appmsg'
      },
      {
        bigBoss: '万象·兽',
        smallBoss: '万象·魁石，万象·魈',
        location: '不舟滩',
        imageUrl: 'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869SwNEjRu54XSfZw10Ij11MqQdgKLI8H1VvlFibPq9JwVuUq4HjRdZMiaiblb5PfElLicsibLNQK9E847Aw/640?wx_fmt=jpeg&amp;from=appmsg'
      },
      {
        bigBoss: '万象·岩魃',
        smallBoss: '万象·魁石，万象·魈',
        location: '百炼洞',
        imageUrl: 'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869SwNEjRu54XSfZw10Ij11MqBNUdULRDNlQFSlr6Or34bSV7VV1YiagmOTCa2jtKSSsLUW8R3iaH0H0Q/640?wx_fmt=jpeg&amp;from=appmsg'
      },
      {
        bigBoss: '万象·兽',
        smallBoss: '万象·魁石，万象·魈',
        location: '不舟滩',
        imageUrl: 'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869SwNEjRu54XSfZw10Ij11MqibCINubgdwiaQ78GUYdW7rSSwFBaYqzH7hQcDAca3YlWZ1riaHzXDUgiaA/640?wx_fmt=jpeg&amp;from=appmsg'
      },
      {
        bigBoss: '万象·焚噬',
        smallBoss: '万象·烁金，万象·狱炎',
        location: '落日寺',
        imageUrl: 'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869SwNEjRu54XSfZw10Ij11Mqd2UhlG7GOGsrMUw1MOvs3Z1cNCGd2Ddqg1xcmntsGPQq6Y7DUcHGSg/640?wx_fmt=jpeg&amp;from=appmsg'
      },
      {
        bigBoss: '万象·岩魃',
        smallBoss: '万象·魁石，万象·魈',
        location: '百炼洞',
        imageUrl: 'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869SwNEjRu54XSfZw10Ij11MqMqzc7wvcBJf4nL45TIribeZb6AzEMwx4jeO55QHa40m539LAzEbWKnw/640?wx_fmt=jpeg&amp;from=appmsg'
      },
      {
        bigBoss: '万象·焚噬',
        smallBoss: '万象·烁金，万象·狱炎',
        location: '落日寺',
        imageUrl: 'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869SwNEjRu54XSfZw10Ij11MqQzA014icBtbjy3np4p8T1VBdicCjMtiauwRkYem1icicZTZInicfdyNBdJOg/640?wx_fmt=jpeg&amp;from=appmsg'
      },
      {
        bigBoss: '万象·岩魃',
        smallBoss: '万象·魁石，万象·魈',
        location: '百炼洞',
        imageUrl: 'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869SwNEjRu54XSfZw10Ij11MqbEicYiaoficicZvxKXbzdNs687Hc9ib0h9ITn7XYibb9r36S5p12y7fyNrZg/640?wx_fmt=jpeg&amp;from=appmsg'
      }
      // 可以继续添加更多数据
    ]
  },
  onShareAppMessage() {
    return {
      title: '永劫无间手游共斗诛神助手',
      path: '/pages/mijing/mijing', // 分享路径，必须是有效页面路径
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
