// index.js
const defaultAvatarUrl = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'

Page({
  data: {
    mingxie: '诛神阎王、爱河、山锁无愁、抖音（帮主）、抖音(5)、三岁开始当主人、杨小雨是糕手、胖汀……',
    icon:[
      {text:'魂玉',imgBg:'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFUJdT5iaR6WHdt0T9ibs5Lut3nF1dABAvVdktMlwAhnMGYiahibIINUL9icw/640?wx_fmt=jpeg&amp;from=appmsg',path:'../huiyu/index'},
      {text:'十殿门',imgBg:'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFjlmVbxzCFO25TOoKD3Acqvic7ZHSViciczTRPNEN9J1At495Nhz3BCE5A/640?wx_fmt=jpeg&amp;from=appmsg',path:'../shidianmen/shidianmen'},
      {text:'诛神秘境',imgBg:'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyF9NzdYnTLapb2BicwDQibYhmXobpqV56dseV0MY5SpHcECt62OoWyUuXA/640?wx_fmt=jpeg&amp;from=appmsg',path:'../mijing/mijing'},
      {text:'诛神潜能',imgBg:'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFyu2cD2FH7n43u3jdmoicGIibSJmNqYGJn29bW5NwKC8lwU8lHaOPl18Q/640?wx_fmt=jpeg&amp;from=appmsg',path:'../qianneng/qianneng'},
      {text:'诛神接单群',imgBg:'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyF8OSkCqxcTvZznF7Wmpys98426tAlSuqs9fumFiblyP0Df25uwiaZLx2A/640?wx_fmt=jpeg&amp;from=appmsg',path:'../logs/logs'},
      {text:'建议反馈',imgBg:'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFdNxbPrKJhOExOE1VIcJISOpuNsS57osyu9XcY4M2Gw83gEiaXNAxib4w/640?wx_fmt=jpeg&amp;from=appmsg',path:''}
    ],
    banners: [
        { id: 1, imgUrl: 'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869SwNEjRu54XSfZw10Ij11MqYmfSqXNAraCtziaWCm4rcs0ey6e8VtAibRU3jPj17ib5goxmQlIIicsQRA/640?wx_fmt=jpeg&amp;from=appmsg',path:'../jiangli/jiangli' }
    ],
    showModal: true,
    canClose: false,
    content: ['在小程序开发过程中，特别感谢以下朋友的支持与帮助：','衷心感谢每一位曾经帮助过我们的朋友！因为有你们的支持与付出，我们才能不断前行。你们的宝贵建议和无私帮助，是我们前进的动力。愿未来的日子里，我们携手共进，共创美好！谢谢你们，一路相伴！ps:(以上排名不区分先后顺序！)'],
    gngxianDetail:[
      {
        name:'诛神阎王',
        text:'十殿门每层怪物的录入'
      },
      {
        name:'爱河',
        text:'秘境信息的录入，魂玉套装信息的录入，诛神潜能的提供'
      },
      {
        name:'山锁无愁',
        text:'小程序全部的开发，以及数据的整理和微信认证，小程序所有人'
      },
      {
        name:'帮主',
        text:'水斩马的教程'
      },
      {
        name:'5',
        text:'诛神秘境传送门图片的提供'
      },
      {
        name:'三岁开始当主人',
        text:'金魂玉图片的提供'
      },
      {
        name:'杨小雨是糕手',
        text:'小程序logo图片的提供'
      },
      {
        name:'胖汀',
        text:'阎王十殿门数据的来源(未直接参与小程序提供中来)'
      },
    ]
  },
  to(event) {
    if (event.currentTarget.dataset.path) {
      wx.navigateTo({
        url: event.currentTarget.dataset.path
      })
    } else {
      wx.navigateToMiniProgram({
        appId: 'wxebadf544ddae62cb',
        path: 'pages/webview/index?sid=23479577&hash=43fe&navigateBackMiniProgram=true',});
      // wx.showToast({
      //   title: '页面未完成开发，请耐心等待',
      //   icon: 'none',
      //   duration: 2000
      // })
    }
    
  },
  onShareAppMessage() {
    return {
      title: '永劫无间手游共斗诛神助手',
      path: '/pages/index/index', // 分享路径，必须是有效页面路径
      imageUrl: 'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFjlmVbxzCFO25TOoKD3Acqvic7ZHSViciczTRPNEN9J1At495Nhz3BCE5A/640?wx_fmt=jpeg&amp;from=appmsg' // 可选，分享图片
    };
  },
  onLoad() {
    // 1秒后允许关闭弹窗
    setTimeout(() => {
      this.setData({ canClose: true });
    }, 1000);
  },

  closeModal() {
    this.setData({ showModal: false });
  }
})
