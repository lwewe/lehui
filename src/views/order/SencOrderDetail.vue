<template>
  <div class="location">
    <NProgress v-if="loadingflag" />
    <ReturnBack :rcolor="'#fff'" :bcolor="'#CCCCCC'"></ReturnBack>

    <!-- 商品信息 -->
    <div class="addressBox addressBox2">
      <div class="itemTitle">商品信息</div>
      <div class="shopInfo" v-for="(item, index) in detail.items" :key="index">
        <div class="nameBox" style="width: 100%;">
          <div class="shopName">{{ item.product_title || detail.product_title }}</div>
          <div class="can" v-if="item.spec_name">{{ item.spec_name }}</div>
          <div class="all">
            <div class="price">
              <span style="font-size: 10px;">￥</span>{{ item.sell_price || detail.sell_price }}
            </div>
            <div class="number">×{{ item.quantity || detail.quantity }}</div>
          </div>
          <div class="fs12 df jcsb pt4">
            <span class="cl8 fs12">{{ item.status_name }}</span>
          </div>
        </div>
      </div>
    </div>



    <!-- 电子凭证 -->
<div class="addressBox addressBox2" v-if="detail.voucher && detail.voucher.hasVoucher">
  <div class="itemTitle">电子凭证</div>
  <div class="orderInfo">
    <!-- 二维码 -->
    <div v-if="detail.voucher.qrcode" style="text-align:center;margin-top:12px;">
      <img v-if="detail.voucher.qrcode.startsWith('http')"
           :src="detail.voucher.qrcode"
           style="width:200px;height:200px;display:inline-block;" />
      <div v-else style="font-size:20px;font-weight:bold;padding:16px;border:1px dashed #ddd;border-radius:8px;display:inline-block;">
        {{ detail.voucher.qrcode }}
      </div>
      <div style="font-size:12px;color:#999;margin-top:6px;">入园请出示此凭证</div>
    </div>

    <!-- 凭证列表 -->
    <div v-if="detail.voucher.list && detail.voucher.list.length > 0" style="margin-top:12px;">
      <div v-for="(v, i) in detail.voucher.list" :key="i" class="shopPrice">
        <div class="shopPriceText">{{ v.voucherName || v.name || `凭证${i + 1}` }}</div>
        <div class="price" @click="copyText(v.voucherCode || v.code)">{{ v.voucherCode || v.code }}
          <span class="copy-icon">复制</span>
        </div>
      </div>
    </div>

    <!-- 凭证码说明 -->
    <div v-if="detail.voucher.tickinfo" class="shopPrice" style="flex-direction:column;align-items:flex-start;">
      <div class="shopPriceText">凭证说明</div>
      <div class="price" style="font-size:12px;font-weight:normal;line-height:1.6;white-space:pre-wrap;margin-top:6px;">{{ detail.voucher.tickinfo }}</div>
    </div>
  </div>
</div>

    <!-- 联系人信息 -->
    <div class="addressBox addressBox2" v-if="detail.contact_name || detail.contact_mobile">
      <div class="itemTitle">联系人信息</div>
      <div class="orderInfo">
        <div class="shopPrice" v-if="detail.contact_name">
          <div class="shopPriceText">联系人</div>
          <div class="price">{{ detail.contact_name }}</div>
        </div>
        <div class="shopPrice" v-if="detail.contact_mobile">
          <div class="shopPriceText">手机号</div>
          <div class="price">{{ detail.contact_mobile }}</div>
        </div>
      </div>
    </div>

    <!-- 游客信息 -->
    <div class="addressBox addressBox2" v-if="detail.passengerList && detail.passengerList.length > 0">
      <div class="itemTitle">游客信息</div>
      <div class="orderInfo">
        <div class="shopPrice" v-for="(p, i) in detail.passengerList" :key="i"
          style="flex-direction:column;align-items:flex-start;">
          <div style="display:flex;justify-content:space-between;width:100%;">
            <div class="shopPriceText">游客{{ i + 1 }}</div>
            <div class="price">{{ p.name }}</div>
          </div>
          <div v-if="p.idCard" style="display:flex;justify-content:space-between;width:100%;margin-top:6px;">
            <div class="shopPriceText">证件号</div>
            <div class="price" style="font-size:13px;font-weight:normal;">{{ p.idCard }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 游玩信息 -->
    <div class="addressBox addressBox2" v-if="detail.piaotype || detail.use_date || detail.useMsg">
      <div class="itemTitle">游玩信息</div>
      <div class="orderInfo">
        <div class="shopPrice" v-if="detail.name">
          <div class="shopPriceText">景区名称</div>
          <div class="price">{{ detail.name }}</div>
        </div>
        <div class="shopPrice" v-if="detail.piaotype">
          <div class="shopPriceText">票种</div>
          <div class="price" style="font-size:13px;font-weight:normal;text-align:right;max-width:70%;">{{ detail.piaotype }}</div>
        </div>
        <div class="shopPrice" v-if="detail.use_date">
          <div class="shopPriceText">游玩日期</div>
          <div class="price">{{ detail.use_date }}</div>
        </div>
        <div class="shopPrice" v-if="detail.third_party_status">
          <div class="shopPriceText">第三方状态</div>
          <div class="price">{{ detail.third_party_status }}</div>
        </div>
        <div class="shopPrice" v-if="detail.useMsg">
          <div class="shopPriceText">入园信息</div>
        </div>
          <div class="price" style=" padding-top: 10px; font-size:12px;font-weight:normal;text-align:left;max-width:100%;line-height:1.5;">{{ detail.useMsg }}</div>

      </div>
    </div>

    <!-- 退款信息 -->
    <div class="addressBox addressBox2" v-if="detail.refundQuantity > 0 || detail.refundAmount > 0">
      <div class="itemTitle">退款信息</div>
      <div class="orderInfo">
        <div class="shopPrice">
          <div class="shopPriceText">退款数量</div>
          <div class="price">{{ detail.refundQuantity }}</div>
        </div>
        <div class="shopPrice">
          <div class="shopPriceText">退款金额</div>
          <div class="price price1">￥{{ detail.refundAmount }}</div>
        </div>
        <div class="shopPrice" v-if="detail.refundDetail" style="flex-direction:column;align-items:flex-start;">
          <div class="shopPriceText">退改说明</div>
          <div class="price" style="font-size:12px;font-weight:normal;line-height:1.6;white-space:pre-wrap;margin-top:6px;">{{ detail.refundDetail }}</div>
        </div>
      </div>
    </div>

    <!-- 订单信息 -->
    <div class="addressBox addressBox2">
      <div class="itemTitle">订单信息</div>
      <div class="orderInfo">
        <div class="shopPrice">
          <div class="shopPriceText">订单号</div>
          <div class="price" @click="copyText(detail.order_no)">{{ detail.order_no }} <span class="copy-icon">复制</span></div>
        </div>
        <div class="shopPrice" v-if="detail.thirdOrderId">
          <div class="shopPriceText">第三方订单号</div>
          <div class="price" style="font-size:12px;font-weight:normal;" @click="copyText(detail.thirdOrderId)">{{ detail.thirdOrderId }} <span class="copy-icon">复制</span></div>
        </div>
        <div class="shopPrice">
          <div class="shopPriceText">下单时间</div>
          <div class="price">{{ formatTime(detail.add_time) }}</div>
        </div>
        <div class="shopPrice">
          <div class="shopPriceText">实付金额</div>
          <div class="price price1"><span style="font-size: 10px;">￥</span>{{ detail.total_fee }}</div>
        </div>
        <div class="shopPrice" v-if="Number(detail.unsubscribePrice) > 0">
          <div class="shopPriceText">退款金额</div>
          <div class="price" style="color:#C93F3D;">￥{{ detail.unsubscribePrice }}</div>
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
import { getOrderDetail } from "@/api/lehuisenic";

export default {
  name: "OrderDetail",
  data() {
    return {
      loadingflag: true,
      detail: {
        items: [],
        delivery: null,
        card_info: []
      }
    }
  },
  methods: {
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

    // 景区订单详情
    getScenicDetail(id) {
      getOrderDetail({ id }).then(res => {
        this.loadingflag = false
        if (res.code == 200) {
          const orderShow = res.data?.order_show || {}
          const thirdOrder = res.data?.order || {}
          this.detail = this.mapScenicDetail(orderShow, thirdOrder)
        } else {
          this.$toast(res.msg || '获取订单详情失败')
        }
      }).catch(() => {
        this.loadingflag = false
        this.$toast('网络异常')
      })
    },

    // 景区订单字段映射
    mapScenicDetail(orderShow, thirdOrder) {
      const res = (orderShow.resource_data && orderShow.resource_data[0]) || {}
      const qty = Number(res.quantity || 1)
      const total = Number(orderShow.total_price || 0)
      const singlePrice = qty > 0 ? (total / qty).toFixed(2) : total

      return {
        ...orderShow,
        order_no: orderShow.order_no || thirdOrder.orderCode || '',
        add_time: orderShow.add_time,
        total_price: total,
        total_fee: total,
        freight: 0,
        delivery: null,
        items: [{
          product_title: orderShow.piaotype || orderShow.name || '景区门票',
          product_img: '',
          spec_name: orderShow.use_date ? `游玩日期：${orderShow.use_date}` : '',
          sell_price: singlePrice,
          quantity: qty,
          status_name: orderShow.status_name || orderShow.third_party_status || '',
          express_list: []
        }],
        card_info: [],
        fuli: '',
        status: orderShow.status,
        status_name: orderShow.status_name,
        third_party_status: orderShow.third_party_status,
        piaotype: orderShow.piaotype,
        name: orderShow.name,
        use_date: orderShow.use_date,
        travel_order_detail: orderShow.travel_order_detail || [],
        thirdOrder: thirdOrder,

        // 联系人
        contact_name: orderShow.contact_info?.name || orderShow.user_name || '',
        contact_mobile: orderShow.contact_info?.mobile?.mobileNumber || orderShow.mobile_number || '',

        // 游客列表
        passengerList: (orderShow.passenger_data || []).map(p => {
          const qs = p.questionAnswerList || [];
          const nameQ = qs.find(q => q.questionCode === 'P_CNAME' || q.questionCode === 'P_NAME');
          const idQ = qs.find(q => q.questionCode === 'P_ID_CARD');
          return {
            name: nameQ?.answerList?.[0] || '',
            idCard: idQ?.answerList?.[0] || ''
          };
        }),

        // 入园说明：tickinfo 为空时用 travel_order_detail 兜底
        useMsg: orderShow.tickinfo || (orderShow.travel_order_detail?.[0]?.productUseMsg) || '',

        // 第三方订单号
        thirdOrderId: orderShow.third_orderid || thirdOrder.orderCode || '',

        // 退款金额
        unsubscribePrice: orderShow.unsubscribe_price || '0.00',
        unsubscribe: orderShow.unsubscribe,

        // 第三方退款信息
        refundQuantity: thirdOrder.totalRefundQuantity || 0,
        refundAmount: thirdOrder.totalRefundAmount || 0,
        refundDetail: thirdOrder.refundDetail || ''
      }
    }
  },

  created() {
    const id = this.$route.query.id;
    if (id) {
      this.getScenicDetail(id);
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