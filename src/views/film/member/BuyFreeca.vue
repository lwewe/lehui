<template>
  <div class="pageCon">
    <div class="info">
      <div class="imgBox">
        <img class="img" :src="imgBox" alt="">
      </div>
      <div class="priceBox">
        <div class="price">￥<span class="priceNum">{{ fullprice }}</span></div>
        <div class="promptBox">
          <div class="prompt">
            <img class="img" src="../../../assets/fukaxq/ts.png" alt="">
          </div>
          <div>充值商品不支持退换货</div>
        </div>
      </div>
    </div>
    <div class="phoneBox">
      <div>
        <input v-model="phoneNumber" type="text" placeholder="请输入充值账号">
      </div>
      <div @click="phoneNumber = ''">
        <van-icon color="#D9D9D9" name="clear" />
      </div>
    </div>
    <div class="specifications">
      <div class="sTitle">规格</div>
      <div class="specificationsList">
        <div v-for="(item, index) in specificationsList" :key="item.id" class="card" :name="item.sku"
          :style="{ backgroundColor: (selectId == item.id ? '#FEDC01' : '') }"
          @click="changeSpecifications(item, item.id)">
          {{ item.gueige }}
        </div>
      </div>
      <div class="numberBox">
        <div class="sTitle">数量</div>
        <div class="numberOne">1</div>
      </div>
    </div>
    <div>
      <Payment :result1="result" :cardList="cardList" @getResult="getResult"></Payment>
    </div>
    <div class="btnBox">
      <van-button type="danger" class="btn" @click="toPay">￥{{ fullprice * value }} &nbsp;立即购买</van-button>
    </div>

    <van-popup v-model="show" position="bottom">
      <div class="passwordBox">
        <div class="close" @click="show = false">
          <van-icon size="18px" name="cross" />
        </div>
        <div class="title">请输入支付密码</div>
        <div class="flex">
          <div>付款方式</div>
          <div>福利卡</div>
        </div>
        <van-password-input style="margin-top: 15px" :value="pass" @focus="showKeyboard = true" />
        <van-number-keyboard :show="showKeyboard" @input="onInput" @delete="onDelete" @blur="showKeyboard = false" />
      </div>
    </van-popup>
  </div>
</template>
<script>
// import VConsole from 'vconsole';
import Payment from "@/components/Payment.vue";
import {
  kaquanCardlist,
  kaquanPayDate,
  kaquanFlkpay,
  kaquanWxpay,
  kaquanPaySuccess
} from "@/api/lehuifilm";
// ✅ 修正：getUserInfo 回到正确的模块


export default {
  name: "BuyFreeca",
  props: ['detail', 'list'],
  components: { Payment },
  data() {
    return {
      specificationsList: [],
      selectId: 0,
      value: 1,
      detaillist: [],
      result: [],
      cardList: [],
      checked: "",
      token: "",
      wxprice: 0,
      dkprice: 0,
      show: false,
      pass: "",
      showKeyboard: true,
      ka_ids: [],
      fullprice: 0,
      userInfo: {},
      openid: "",
      imgBox: "",
      phoneNumber: localStorage.getItem('userphone') || ''
    }
  },
  watch: {
    // popup 懒渲染 + 接口异步，数据到达后再同步一次
    detail: {
      handler(val) {
        if (val && !Array.isArray(val)) {
          this.detaillist = val
          this.fullprice = val.price
          this.selectId = val.id
          this.imgBox = val.img
        }
      },
      immediate: true
    },
    list: {
      handler(val) {
        if (Array.isArray(val)) this.specificationsList = val
      },
      immediate: true
    }
  },
  methods: {
    isWeiXin() {
      var ua = window.navigator.userAgent.toLowerCase();
      return ua.match(/MicroMessenger/i) == "micromessenger";
    },
    onBridgeReady(params, order_no) {
      var that = this
      WeixinJSBridge.invoke(
        'getBrandWCPayRequest', {
        // "appId": params.appId,
        // "timeStamp": params.timeStamp,
        "appId": params.appId || params.appid,         // ← 改这行
        "timeStamp": params.timeStamp || params.timestamp, // ← 改这行
        "nonceStr": params.nonceStr,
        "package": params.package,
        "signType": params.signType,
        "paySign": params.paySign,
      },
        function (res) {
          if (res.err_msg === "get_brand_wcpay_request:ok") {
            that.$toast('支付成功！');
            kaquanPaySuccess({
              token: that.token,
              order_no
            }).then(res => {
              if (res.code == 200) {
                setTimeout(() => {
                  if (sessionStorage.getItem("change") == 1) {
                    window.location.href = that.$store.state.shopUrl + "/orderInfo?tabIndex=0" + "&token=" + localStorage.getItem("token")
                  } else {
                    that.$router.replace({ path: "/orderInfo", query: { tabIndex: 0 } })
                  }
                }, 1000)
              }
            })
          } else if (res.err_msg === "get_brand_wcpay_request:fail") {
            that.$toast('支付失败！');
          }
        });
    },
    onInput(key) {
      this.pass = (this.pass + key).slice(0, 6);
      if (this.pass.length == 6) {
        this.show = false
        this.flkpay(this.pass)
        this.pass = ""
      }
    },
    onDelete() {
      this.pass = this.pass.slice(0, this.pass.length - 1);
    },
    getResult(result, checked) {
      this.result = result
      this.checked = checked
    },
    flkpay(pass) {
      kaquanFlkpay({
        token: this.token,
        ka_ids: JSON.stringify(this.ka_ids),
        pass: pass,
        ggid: this.selectId,
        number: this.value.toString(),
        phone: this.phoneNumber,
        position: 1
      }).then(res => {
        this.$toast(res.msg)
        if (res.code == 200 && res.data) {
          // 【新增】支付成功后，调 pay_success 让后端确认订单
          kaquanPaySuccess({
            token: this.token,
            order_no: res.data.order_no    // 取 flkpay 返回的订单号
          }).then(suc => {
            if (suc.code == 200) {
              this.getcard()
              setTimeout(() => {
                if (sessionStorage.getItem("change") == 1) {
                  window.location.href = this.$store.state.shopUrl + "/orderInfo?tabIndex=0" + "&token=" + localStorage.getItem("token")
                } else {
                  this.$router.replace({ path: "/orderInfo", query: { tabIndex: 0 } })
                }
              }, 1000)
            } else {
              this.$toast(suc.msg)
            }
          })
        }
      })
    },

    isPay_date() {
      kaquanPayDate({
        token: this.token,
        fulika: this.result.join(","),
        ggid: this.selectId,
        number: this.value,
        position: 1
      }).then(res => {
        if (res.code == 200) {
          this.dkprice = res.data.dkprice
          this.wxprice = res.data.wxprice
          this.ka_ids = res.data.ka_ids
          if (this.wxprice != 0) {
            if (!this.isWeiXin()) {
              this.$toast("请使用微信打开进行支付")
              return
            }
            kaquanWxpay({
              token: this.token,
              ka_ids: JSON.stringify(res.data.ka_ids),
              openid: this.openid,
              ggid: this.selectId,
              number: this.value,
              phone: this.phoneNumber,
              position: 1
            }).then(res => {
              if (res.code == 200) {
                this.onBridgeReady(res.data.jsApiParameters, res.data.order_no)
              } else {
                this.$toast(res.msg)
              }
            })
          } else {
            if (this.dkprice != 0) this.show = true
          }
        }
      })
    },
    toPay() {
      const regex = /[^\u4e00-\u9fa5a-zA-Z0-9]+/g;
      this.phoneNumber = this.phoneNumber.replace(regex, '')
      if (this.phoneNumber == "") {
        this.$toast("请输入充值账号")
        return
      }
      if (this.result.length == 0 && this.checked == "") {
        this.$toast("请选择支付方式")
        return
      }
      if (this.result.length == 0 && this.checked != "") {
        if (!this.isWeiXin()) {
          this.$toast("请使用微信打开进行支付")
          return;
        }
        kaquanWxpay({
          token: this.token,
          ka_ids: [],
          openid: this.openid,
          ggid: this.selectId,
          number: this.value,
          phone: this.phoneNumber,
          position: 1
        }).then(res => {
          if (res.code == 200) {
            this.onBridgeReady(res.data.jsApiParameters, res.data.order_no)
          } else {
            this.$toast(res.msg)
          }
        })
      } else {
        this.isPay_date()
      }
    },
    getcard() {
      this.result = []
      kaquanCardlist({
        token: this.token
      }).then(res => {
        if (res.code == 200) {
          this.cardList = (res.data && res.data.card_list) || res.data || []
          if (this.cardList.length !== 0) {
            this.result.push(this.cardList[0].id)
          }
        }
      })
    },
    changeSpecifications(item, id) {
      this.selectId = id
      this.imgBox = item.img
      this.fullprice = item.price
    },

  },
  created() {
    this.token = localStorage.getItem("token")

    this.getcard()
    if (localStorage.getItem("openid")) {
      this.openid = localStorage.getItem("openid")
    }


    //  this.vConsole = new VConsole()
  }, beforeDestroy() {
    // 【新增】离开页面销毁，避免多个页面叠加
    // if (this.vConsole) this.vConsole.destroy()
  }
}
</script>
<style scoped lang="less">
.pageCon {
  padding: 10px 15px;
  height: 94vh;
  overflow-y: auto;
}

.info {
  display: flex;
  align-items: flex-end;
  gap: 10px;

  .imgBox {
    width: 88px;
    height: 88px;
    border-radius: 8px;
    overflow: hidden;
  }

  .priceBox {
    padding-bottom: 10px;

    .price {
      color: #ED343A;
      font-weight: bold;
    }

    .priceNum {
      font-size: 20px;
    }

    .promptBox {
      color: #FCA426;
      font-size: 10px;
      display: flex;
      align-items: center;
      margin-top: 2px;
      gap: 4px;

      .prompt {
        width: 15px;
        height: 15px;
      }
    }
  }
}

.phoneBox {
  background-color: white;
  margin-top: 10px;
  border-radius: 5px;
  padding: 15px;
  font-size: 15px;
  color: #404040;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.phoneBox input {
  width: 100%;
  border: none;
}

.specifications {
  background-color: white;
  margin-top: 10px;
  border-radius: 5px;
  padding: 15px;

  .sTitle {
    font-weight: bold;
  }

  .specificationsList {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 10px;
    flex-wrap: wrap;

    .card {
      background-color: #F6F6F6;
      border-radius: 30px;
      width: 83px;
      height: 32px;
      line-height: 33px;
      text-align: center;
      font-size: 13px;
      font-weight: bold;
      color: #393100;
    }
  }

  .numberBox {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 20px;
    padding-bottom: 6px;
  }
}

.btn {
  border-radius: 30px;
  width: 100%;
  height: 38px;
  font-size: 16px;
  line-height: 38px;
  background-color: #FF2F70;
}

.btnBox {
  width: 70%;
  margin: 15px auto;
}

.van-popup--bottom {
  height: 54%;
  border-top-left-radius: 15px;
  border-top-right-radius: 15px;
}

.passwordBox {
  padding: 15px;
  position: relative;
}

.close {
  position: absolute;
  top: 10px;
  right: 10px;
}

.title {
  text-align: center;
  font-size: 13px;
}

.flex {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: #9b9b9b;
  margin-top: 15px;
  padding: 0px 10px;
}

.numberOne {
  font-size: 14px;
  width: 32px;
  height: 28px;
  text-align: center;
  line-height: 28px;
  color: #676767;
}
</style>
