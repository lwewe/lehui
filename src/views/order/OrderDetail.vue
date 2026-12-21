<template>
  <div class="location">
    <NProgress v-if="loadingflag" />
    <ReturnBack :rcolor="'#fff'" :bcolor="'#CCCCCC'"></ReturnBack>

    <!-- 收货地址（仅普通订单展示，途虎没有） -->
    <div class="addressBox" v-if="thimg != 1 && detail.delivery">
      <div class="address">
        <div class="leftBox">
          <div class="addressIcon">
            <img class="img" src="../../assets/tubiao/dd.png" alt="">
          </div>
          <div>
            <div>
              <span class="userName">{{ detail.delivery.name }}</span>
              <span class="phone">{{ detail.delivery.phone }}</span>
            </div>
            <div class="addressDetail">
              {{ detail.delivery.province_name }}{{ detail.delivery.city_name }}{{ detail.delivery.county_name }}{{
                detail.delivery.addr }}
              <!-- {{ detail.delivery.detail }} -->
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 商品信息（通用） -->
    <div class="addressBox addressBox2">
      <div class="itemTitle">商品信息</div>
      <div class="shopInfo" v-for="(item, index) in detail.items" :key="index">
        <div class="shopImg">
          <span v-if="thimg == 1" class="th-img-fallback">{{ item.product_title }}</span>
          <img v-else style="border-radius: 5px;" class="img" :src="item.product_img || detail.product_img" alt="">
        </div>

        <div class="nameBox">
          <div class="shopName">{{ item.product_title || detail.product_title }}</div>
          <div class="can" v-if="item.spec_name">{{ item.spec_name }}</div>

          <!-- 途虎专属：充值账号 -->
          <div class="can" v-if="thimg == 1 && item.uuid">充值账号：{{ item.uuid }}</div>

          <div class="all">
            <div class="price">
              <span style="font-size: 10px;">￥</span>{{ item.sell_price || detail.sell_price }}
            </div>
            <div class="number">×{{ item.quantity || detail.quantity }}</div>
          </div>
         
          <div style="font-size: 12px;text-align: right;" v-if="item.express_list.length > 0"   @click="goLogistics(item.id, detail.id, detail.delivery)">查看物流
          </div>
        </div>
      </div>
    </div>

    <!-- 快递信息（仅普通订单展示，支持多包裹） -->
    <!-- <div class="addressBox addressBox2" v-if="thimg != 1 && expressList.length > 0">
      <div class="itemTitle" style="display: flex;align-items: center;justify-content: space-between;">
        <span>快递信息</span>
         
        <span style="font-size: 12px;color: #666;" @click="goLogistics(detail.id, detail.delivery)">查看物流</span>
      </div>
      <div class="orderInfo">
        <div class="shopPrice" v-for="(exp, index) in expressList" :key="index">
          <div class="shopPriceText">{{ exp.express_company || '快递' }}</div>
          <div class="price" @click="copyText(exp.express_no)">
            {{ exp.express_no }} <span class="copy-icon">复制</span>
          </div>
        </div>
      </div>
    </div> -->

    <!-- 订单信息（通用） -->
    <div class="addressBox addressBox2">
      <div class="itemTitle df jcsb"><span>订单信息</span> <span v-if="detail.status_name" class="fs12 cl8">{{
        detail.status_name }}</span></div>
      <div class="orderInfo">

        <!-- 通用：订单号 -->
        <div class="shopPrice">
          <div class="shopPriceText">订单号</div>
          <div class="price" @click="copyText(detail.order_no)">{{ detail.order_no }} <span class="copy-icon">复制</span>
          </div>
        </div>

        <!-- 通用：下单时间 -->
        <div class="shopPrice">
          <div class="shopPriceText">下单时间</div>
          <div class="price">{{ formatTime(detail.add_time) }}</div>
        </div>

        <!-- 普通订单专属：商品金额、快递费 -->
        <template v-if="thimg != 1">
          <div class="shopPrice">
            <div class="shopPriceText">商品金额</div>
            <div class="price"><span style="font-size: 10px;">￥</span>{{ detail.total_price }}</div>
          </div>
          <div class="shopPrice">
            <div class="shopPriceText">快递费</div>
            <div class="price"><span style="font-size: 10px;">￥</span>{{ detail.freight }}</div>
          </div>
        </template>

        <!-- 通用：实付金额 -->
        <div class="shopPrice">
          <div class="shopPriceText">实付金额</div>
          <div class="price price1"><span style="font-size: 10px;">￥</span>{{ detail.total_fee }}</div>
        </div>

        <!-- 途虎专属：退款状态与时间 -->
        <div class="shopPrice" v-if="thimg == 1 && detail.refund_status_text">
          <div class="shopPriceText">退款状态</div>
          <div class="price" style="color: #DA0200;">{{ detail.refund_status_text }}</div>
        </div>
        <div class="shopPrice" v-if="thimg == 1 && detail.refund_time_text">
          <div class="shopPriceText">退款时间</div>
          <div class="price">{{ detail.refund_time_text }}</div>
        </div>

      </div>
    </div>
    <div class="addressBox addressBox2" v-if="paymentList.length > 0">
      <div class="itemTitle">支付信息</div>
      <div class="orderInfo">
        <div class="shopPrice" v-for="(item, i) in paymentList" :key="i">
          <div class="shopPriceText">{{ item.payName }}</div>
          <div class="price"><span style="font-size:10px;">￥</span>{{ item.price }}</div>
        </div>
      </div>
    </div>
    <div class="addressBox addressBox2" v-if="detail.after_sale_return_logistics_no">
      <div class="itemTitle">退货单号</div>
      <div class="orderInfo">
        <div class="shopPrice">
          <div class="shopPriceText">{{ detail.after_sale_return_logistics_no }}</div>
          <div style="font-size: 12px;"> {{ detail.after_sale_return_express_name }}</div>

        </div>
      </div>
    </div>


    <!-- 卡券信息（通用） -->
    <div class="addressBox addressBox2" v-if="detail.card_info && detail.card_info.length > 0">
      <div class="itemTitle">卡券信息</div>
      <div class="orderInfo">
        <div class="shopPrice" v-for="(info, index) in detail.card_info" :key="index">
          <div class="shopPriceText">{{ info.label }}</div>
          <div class="price">{{ info.value }}</div>
        </div>
      </div>
    </div>

    <!-- 底部客服 -->
    <div class="service" @click="toKefu">
      <div>如有问题，请联系客服 全年无休(9:00-21:00)</div>
      <div class="serviceBox">
        <img class="img" src="../../assets/kf.png" alt="">
      </div>
    </div>

  </div>
</template>

<script>
import { orderDetail, orderCancel, tuhuOrderDetail } from "@/api/lhjdtm";

export default {
  name: "OrderDetail",
  data() {
    return {
      thimg: 0, // 0: 普通订单, 1: 途虎订单
      loadingflag: true,
      detail: {
        items: [],
        delivery: {},
        card_info: []
      }
    }
  },
  computed: {
    paymentList() {
      const d = this.detail || {}
      let raw = d.fuli || d.fuli_list || []
      if (typeof raw === 'string') {
        try { raw = JSON.parse(raw) } catch (e) { return [] }
      }
      if (!Array.isArray(raw)) return []
      return raw.map(item => ({
        ...item,
        payName: this.getPayName(item.id !== undefined ? item.id : item.pid)
      }))
    },
    // 快递列表：兼容 express_list（字符串/数组）、单条 express_company/express_no
    expressList() {
      const d = this.detail || {}
      let list = []

      // 1) 优先解析 express_list
      if (d.express_list) {
        let raw = d.express_list
        if (typeof raw === 'string') {
          try {
            raw = JSON.parse(raw)
          } catch (e) {
            raw = null
          }
        }
        if (Array.isArray(raw)) {
          list = raw.filter(i => i && i.express_no)
        }
      }

      // 2) 兜底：单条字段
      if (list.length === 0 && d.express_no) {
        list = [{ express_company: d.express_company || '', express_no: d.express_no }]
      }

      // 3) 去重（按 公司+单号）
      const seen = {}
      return list.filter(i => {
        const key = `${i.express_company || ''}__${i.express_no}`
        if (seen[key]) return false
        seen[key] = true
        return true
      })
    }
  },
  methods: {
    goLogistics(tex, orderId, delivery) {
      console.log(tex)
      console.log(orderId)
      console.log(delivery)

      if (!tex) {
        this.$toast('暂无物流信息')
        return
      }
      this.$router.push({
        path: '/shipInfo',
        query: {
          id: tex,
          address: JSON.stringify(delivery || {})   // 只要 JSON.stringify，不要 encodeURIComponent
        }
      })
    },

    getPayName(id) {
      const map = {
        wx: '微信支付', wxpay: '微信支付', weixin: '微信支付',
        1: '乐汇卡', 20: '福利卡', 23: '福利卡'
      }
      return map[id] || '福利卡'
    },
    copyText(text) {
      if (!text) return;
      const str = String(text).trim();
      if (!str) return;
      const showTip = (msg) => this.$toast ? this.$toast(msg) : alert(msg);
      const isIOS = /ipad|iphone|ipod/i.test(navigator.userAgent);
      const el = document.createElement(isIOS ? 'div' : 'textarea');
      if (isIOS) {
        el.contentEditable = 'true';
        el.textContent = str;
      } else {
        el.value = str;
        el.setAttribute('readonly', '');
      }
      el.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;overflow:hidden;';
      document.body.appendChild(el);
      if (isIOS) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      } else {
        el.select();
        el.setSelectionRange(0, str.length);
      }
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { }
      document.body.removeChild(el);
      window.getSelection()?.removeAllRanges?.();
      if (ok) {
        showTip('复制成功');
      } else if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(str).then(() => showTip('复制成功')).catch(() => showTip('复制失败，请长按手动复制'));
      } else {
        showTip('复制失败，请长按手动复制');
      }
    },
    toKefu() {
      window.location.href = localStorage.getItem("kefu")
    },
    formatTime(time) {
      if (!time) return ''
      let date = new Date(time * 1000)
      let y = date.getFullYear()
      let MM = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1
      let d = date.getDate() < 10 ? '0' + date.getDate() : date.getDate()
      let h = date.getHours() < 10 ? '0' + date.getHours() : date.getHours()
      let m = date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()
      return `${y}-${MM}-${d} ${h}:${m}`
    },
    cancelOrder() {
      this.$dialog.confirm({
        title: '取消订单',
        message: '确定要取消该订单吗？',
        confirmButtonColor: 'red'
      }).then(() => {
        orderCancel({ id: this.detail.id }).then(res => {
          if (res.code == 200) {
            this.$toast(res.msg || '订单已取消')
            this.getDetail(this.detail.id)
          } else {
            this.$toast(res.msg || '取消失败')
          }
        })
      }).catch(() => { })
    },
    goPay() {
      this.$router.push({ path: "/payOrder", query: { id: this.detail.id } })
    },
    // 获取普通订单详情
    getDetail(id) {
      orderDetail({ id }).then(res => {
        this.loadingflag = false
        if (res.code == 200) {
          this.detail = res.data || {}
        } else {
          this.$toast(res.msg || '获取订单详情失败')
        }
      }).catch(() => {
        this.loadingflag = false
        this.$toast('网络异常')
      })
    },
    // 获取途虎订单详情
    tuhuOrderDetails(params) {
      tuhuOrderDetail(params).then(res => {
        this.loadingflag = false
        if (res.code == 200) {
          this.detail = res.data || {}
        } else {
          this.$toast(res.msg || '获取订单详情失败')
        }
      }).catch(() => {
        this.loadingflag = false
        this.$toast('网络异常')
      })
    }
  },
  created() {
    const id = this.$route.query.id;
    const orderId = this.$route.query.order_id;

    if (id) {
      this.thimg = 0;
      this.getDetail(id);
    } else if (orderId) {
      this.thimg = 1;
      this.tuhuOrderDetails({ order_id: orderId });
    } else {
      this.loadingflag = false;
      this.$toast('缺少订单参数');
    }
  }
}
</script>

<style scoped lang="less">
.copy-text {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  user-select: none;
}

.copy-icon {
  font-size: 11px;
  color: #DA0200;
  border: 1px solid #DA0200;
  border-radius: 3px;
  padding: 0 3px;
  line-height: 14px;
}

.location {
  background-color: #F0F0F0;
  padding: 10px;
  min-height: 100vh;
  box-sizing: border-box;
  padding-bottom: 80px;
}

.addressBox {
  padding: 13px 10px;
  background-color: white;
  border-radius: 10px;
}

.addressBox .address {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.addressBox .addressIcon {
  width: 20px;
}

.addressBox .phone {
  padding-left: 10px;
  font-size: 12px;
  color: #797979;
}

.addressBox .addressDetail {
  font-size: 13px;
  font-weight: bold;
  margin-top: 3px;
}

.addressBox .userName {
  font-size: 15px;
  font-weight: bold;
}

.addressBox .leftBox {
  display: flex;
  align-items: center;
  gap: 5px;
}

.addressBox2 {
  margin-top: 10px;
  padding: 13px 15px 15px;
}

.itemTitle {
  font-weight: bold;
  font-size: 15px;
}

.express-tip {
  font-size: 12px;
  font-weight: normal;
  color: #999;
  margin-left: 4px;
}

.orderInfo .shopPrice {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
}

.orderInfo .shopPriceText {
  color: #828282;
  font-size: 14px;
}

.orderInfo .price {
  font-size: 14px;
  font-weight: bold;
}

.orderInfo .price1 {
  color: #C93F3D;
}

.shopInfo {
  margin-top: 15px;
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.shopInfo .shopImg {
  width: 77px;
}

.shopInfo .nameBox {
  width: 73%;
}

.shopInfo .shopName {
  font-size: 14px;
  font-weight: bold;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
  -webkit-line-clamp: 2;
}

.shopInfo .can {
  margin-top: 2px;
  font-size: 13px;
  color: #979797;
}

.shopInfo .all {
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 4px;
}

.shopInfo .price {
  color: #C63532;
  font-weight: bold;
  font-size: 15px;
}

.shopInfo .number {
  color: #989898;
}

.th-img-fallback {
  border-radius: 10px;
  font-size: 12px;
  text-align: center;
  background: #f3f3f3;
  display: inline-block;
  width: 100%;
  height: 80px;
  line-height: 80px;
}

.service {
  background-color: white;
  color: #5b5a5a;
  font-size: 13px;
  border-radius: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 15px;
  margin-top: 10px;
}

.service .serviceBox {
  width: 18px;
  padding-top: 1px;
}
</style>