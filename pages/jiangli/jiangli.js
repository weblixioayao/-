Page({
  data: {
    images: [
      'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869SwNEjRu54XSfZw10Ij11MqYmfSqXNAraCtziaWCm4rcs0ey6e8VtAibRU3jPj17ib5goxmQlIIicsQRA/640?wx_fmt=jpeg&amp;from=appmsg',
      'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869SwNEjRu54XSfZw10Ij11MqE5CSaI6nzHPpRFpIEJCR8C41w2lmiaooL9ibANtpicic6sytbCbYM7ibIEg/640?wx_fmt=jpeg&amp;from=appmsg',
      'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869SwNEjRu54XSfZw10Ij11MqEicB3bXAsYDe0pvzEaJw2K7IZIafEkF0AjbF6MW4TH20abQYhltHHkQ/640?wx_fmt=jpeg&amp;from=appmsg',
      'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869SwNEjRu54XSfZw10Ij11Mqq8VHQicvNHso0X4MOySlFc3pwDWCV1rmIXfeKG2eSjADcQ7Ot3O0NRA/640?wx_fmt=jpeg&amp;from=appmsg',
      'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869SwNEjRu54XSfZw10Ij11MqSmgPwShBXTaVV31bdnfEXRAz7fE88peyGkSDeb8zgqKBwL6ia6fp4pA/640?wx_fmt=jpeg&amp;from=appmsg',
      'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869SwNEjRu54XSfZw10Ij11MqhOZZsO6v933NFhzODqCaHicxljPtjj2L1rwtV1TL9dW6f9utmb9NTjA/640?wx_fmt=jpeg&amp;from=appmsg',
    ],
    previewVisible: false,
    currentIndex: 0,
  },

  onImageTap(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      previewVisible: true,
      currentIndex: index,
    });
  },

  closePreview() {
    this.setData({
      previewVisible: false,
    });
  },
});
