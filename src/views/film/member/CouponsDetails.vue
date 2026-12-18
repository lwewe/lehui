<template>
  <div class="location">
    <ReturnBack :rcolor="'#fff'" :bcolor="'#00000087'"></ReturnBack>
    <NProgress v-if="loadingflag" />
    <div class="bnner">
      <img class="img" :src="detail.img" alt="">
    </div>
    <div class="centerBox">
      <div class="priceBox">
        <div class="price">￥<span class="priceNum">{{ detail.price }}</span></div>
        <div class="title">{{ detail.title }}</div>
        <div class="introduce" v-if="detail.beizhu">{{ detail.beizhu }}</div>
      </div>
      <div class="priceBox specifications">
        <div>规格</div>
        <div>{{ detail.gueige }}</div>
      </div>
      <div class="priceBox detailBox">
        <div class="imgBox" v-html="detail.content"></div>
      </div>
    </div>
    <div class="footer">
      <a :href="kefu">
        <div>
          <div class="serviceBox">
            <img class="img" src="../../../assets/fukaxq/kf.png" alt="">
          </div>
          <div class="serviceText">客服</div>
        </div>
      </a>
      <div class="btnBox">
        <van-button v-if="buy === 0" type="danger" class="btn" @click="toPay">￥{{ detail.price }}
          &nbsp;立即购买</van-button>
        <van-button v-else type="danger" class="btn" disabled>{{ getBuyTip() }}</van-button>
      </div>
    </div>
    <van-popup v-model="show" position="bottom">
      <div>

        <BuyFreeca :detail="detail" :list="list"></BuyFreeca>
        <div class="close" @click="show = false">
          <van-icon size="18px" name="cross" />
        </div>
      </div>
    </van-popup>
  </div>
</template>
<script>
import { getLogo } from "@/api/login"
import BuyFreeca from "./BuyFreeca.vue";
import { kaquanDetails } from "@/api/lehuifilm"

export default {
  name: "CouponsDetail",
  components: {
    BuyFreeca
  },
  data() {
    return {
      welfareList: [],
      show: false,
      id: 0,
      detail: [],
      list: [],
      contentimg: "",
      loadingflag: false,
      kefu: "",
      buy: 0,          // 新增：0-可售 1-没卡 2-超了每日可购买数量 3-超了总限购
    }
  },
  mounted() {
    document.body.scrollTop = 0
    document.documentElement.scrollTop = 0
    window.pageYOffset = 0
    this.id = this.$route.query.id
    this.getCardDetailList()
  },
  methods: {
    getBuyTip() {
      if (this.buy === 1) return "暂无库存"
      if (this.buy === 2) return "已超每日可购买数量"
      if (this.buy === 3) return "已超总限购数量"
      return ""
    },
    isWeiXin() {
      var ua = window.navigator.userAgent.toLowerCase();
      if (ua.match(/MicroMessenger/i) == "micromessenger") {
        return true;
      } else {
        return false;
      }
    },
    toPay() {
      if (this.buy !== 0) {
        this.$toast(this.getBuyTip())
        return
      }
      if (localStorage.getItem("token")) {
        this.show = true
      } else {
        this.$toast("请先登录")
        setTimeout(() => {
          if (this.isWeiXin()) {
            this.$router.replace("/quickLogin")
          } else {
            this.$router.replace("/login")
          }
        }, 1000)
      }
    },
    getCardDetailList() {
      kaquanDetails({
        id: this.id
      }).then(res => {
        this.detail = res.data.show
        this.list = res.data.list
        this.buy = res.data.buy
      })
    },
    getLoginInfo() {
      getLogo().then(res => {
        if (res.code == 200) {
          this.kefu = res.data.zxkf
        }
      })
    },
  },
  created() {
    this.getLoginInfo()
  }
}
</script>

<style scoped lang="less">
.location {
  width: 100%;
  min-height: 100vh;
  background-color: #F0F0F0;
}

.bnner {}

.centerBox {
  padding: 0px 10px 65px;

  .priceBox {
    background-color: white;
    border-radius: 8px;
    margin-top: 10px;
    padding: 10px 15px 16px;
    font-weight: bold;

    .price {
      color: #ED343A;

      .priceNum {
        font-size: 24px;
      }
    }

    .title {
      margin-top: 5px;
      font-size: 17px;
      color: #222222;
    }

    .introduce {
      color: #A6A6A6;
      font-size: 12px;
      margin-top: 4px;
      font-weight: 500;
    }
  }

  .specifications {
    font-size: 15px;
    color: #424242;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 16px;
    padding-bottom: 15px;
  }

  .detailBox {
    .title {
      font-size: 15px;
      color: #424242;
    }

    .detail {
      padding: 13px 17px;

      .minTitle {
        font-size: 15px;
        color: #424242;
      }

      .info {
        font-size: 12px;
        color: #B0B0B0;
        font-weight: 500;
      }

      .info p {
        margin: 5px 0px;
        line-height: 18px;
      }
    }

    .detail2 {
      margin-top: -18px;
    }

    .welfareList {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;

      .welfare {
        width: 25%;
        margin-top: 15px;

        .welfareImg {
          width: 42px;
          margin: auto;
        }

        .welfareText {
          text-align: center;
          padding-top: 4px;
        }
      }
    }

    .none {
      text-align: center;
      font-weight: 500;
      margin-top: 15px;
      font-size: 12px;
      color: #A4A4A4;
    }
  }
}

.footer {
  background-color: white;
  width: 100%;
  height: 55px;
  position: fixed;
  bottom: 0;
  left: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0px 25px 0px 40px;
  box-sizing: border-box;

  .serviceBox {
    width: 21px;
    margin: auto;
  }

  .serviceText {
    color: #4B4B4B;
    font-size: 10px;
    text-align: center;
  }

  .btn {
    border-radius: 30px;
    width: 100%;
    height: 38px;
    font-size: 16px;
    line-height: 38px;
    background-color: #ff2f70 !important;
  }

  .btnBox {
    width: 82%;
  }
}

.van-popup--bottom {
  height: 97vh;
  background-color: #F3F4F8 !important;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  z-index: 1500 !important;
}

/deep/.van-overlay {
  z-index: 1499 !important;
}

.close {
  position: absolute;
  top: 10px;
  right: 10px;
}

.imgBox {
  width: 100%;
}

/deep/ .imgBox img {
  width: 100%;
}
</style>
