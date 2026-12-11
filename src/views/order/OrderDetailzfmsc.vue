<template>
  <div class="location">
    <ReturnBack :rcolor="'#fff'" :bcolor="'#CCCCCC'"></ReturnBack>

    <!-- 状态卡片 -->
    <div class="status-card">
      <div class="status-title">{{ detail.type_name || '在线商城订单' }}</div>
      <div class="status-desc">{{ orderStatusText }}</div>
      <!-- 有第三方链接时展示：查看订单状态 -->
      <div class="status-link" v-if="statusUrl" @click="openOrderStatus">
        查看订单状态 <span class="arrow">›</span>
      </div>
    </div>

    <!-- 商品信息（盒马等 other 返回商品数组时展示） -->
    <div class="card goods-card" v-if="goodsList.length">
      <div class="card-title">商品信息</div>
      <div
        class="goods-item"
        v-for="(item, index) in goodsList"
        :key="item.skuId || item.goodsId || index"
        :class="{ 'goods-item--last': index === goodsList.length - 1 }"
      >
        <div class="goods-name">{{ item.name }}</div>
        <div class="goods-bottom">
          <span class="goods-price"><span class="fs10">￥</span>{{ formatPrice(item.price) }}</span>
          <span class="goods-num">×{{ item.num }}</span>
        </div>
      </div>
      <div class="goods-summary">
        <span>共 {{ goodsTotalNum }} 件</span>
        <span>商品合计：<span class="summary-price"><span class="fs10">￥</span>{{ formatPrice(goodsTotalPrice) }}</span></span>
      </div>
    </div>

    <!-- 商品 / 门店信息 -->
    <div class="card" style="display: none;">
      <div class="card-title">商品 / 门店</div>
      <div class="card-row">
        <div class="row-label">名称</div>
        <div class="row-value">{{ orderName }}</div>
      </div>
      <div class="card-row" v-if="detail.type_name">
        <div class="row-label">类型</div>
        <div class="row-value">{{ detail.type_name }}</div>
      </div>
    </div>

    <!-- 支付信息（核心） -->
    <div class="card">
      <div class="card-title">支付信息</div>
      <div class="card-row">
        <div class="row-label">支付状态</div>
        <!-- <div class="row-value" :class="{ unpaid: !detail.pay_time }"> -->
        <div class="row-value" :class="{ unpaid: detail.status !== 1 }">
          {{ detail.status_name || '-' }}
        </div>
      </div>
      <div class="card-row">
        <div class="row-label">支付金额</div>
        <div class="row-value price"><span class="fs10">￥</span>{{ detail.total_fee }}</div>
      </div>
      <div class="card-row" v-if="Number(detail.refund_fee) > 0">
        <div class="row-label">退款金额</div>
        <div class="row-value refund"><span class="fs10">￥</span>{{ detail.refund_fee }}</div>
      </div>
    </div>

    <!-- 订单信息 -->
    <div class="card">
      <div class="card-title">订单信息</div>
      <div class="card-row">
        <div class="row-label">订单号</div>
        <div class="row-value copy-text" @click="copyText(detail.order_no)">
          {{ detail.order_no }} <span class="copy-icon">复制</span>
        </div>
      </div>
        <div class="card-row" v-if="detail.third_order_no">
        <div class="row-label">第三方单号</div>
        <div class="row-value copy-text" @click="copyText(detail.third_order_no)">
          {{ detail.third_order_no }} <span class="copy-icon">复制</span>
        </div>
      </div> 
      <div class="card-row">
        <div class="row-label">下单时间</div>
        <div class="row-value">
          {{ detail.add_time_text || formatTime(detail.add_time) }}
        </div>
      </div>
      <div class="card-row">
        <div class="row-label">订单状态</div>
        <div class="row-value">{{ detail.orderstatus_name || '-' }}</div>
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
import { dingdanDetailsc } from "@/api/lhjdtm";

export default {
  name: "OrderDetailZfmsc",
  data() {
    return {
      detail: {}
    }
  },
  computed: {
    // other 后端可能返回字符串 / 数组 / 空，统一解析成对象
    other() {
      const val = this.parseData(this.detail.other)
      return val && typeof val === 'object' && !Array.isArray(val) ? val : {}
    },
    // 商品列表：盒马等平台 other 返回商品数组 [{goodsName, price, num}]
    goodsList() {
      const val = this.parseData(this.detail.other)
      if (!Array.isArray(val)) return []
      return val
        .filter(item => item && typeof item === 'object' && (item.goodsName || item.name || item.title))
        .map(item => ({
          goodsId: item.goodsId || '',
          skuId: item.skuId || '',
          name: item.goodsName || item.name || item.title || '',
          price: item.price != null ? item.price : (item.goodsPrice || 0),
          num: Number(item.num || item.quantity || 1)
        }))
    },
    // 商品总件数
    goodsTotalNum() {
      return this.goodsList.reduce((sum, item) => sum + (Number(item.num) || 0), 0)
    },
    // 商品合计金额
    goodsTotalPrice() {
      return this.goodsList.reduce(
        (sum, item) => sum + (Number(item.price) || 0) * (Number(item.num) || 0),
        0
      )
    },
    // 商品/门店名：美团系取 goodsName，饿了么取 subject/body，其余兜底 type_name
    orderName() {
      const o = this.other
      if (o.goodsName) return o.goodsName
      if (o.subject) return o.subject
      if (o.body) return o.body
      return this.detail.type_name || this.detail.platform_name || '在线商城'
    },
    payTimeText() {
      return this.formatTime(this.detail.pay_time) || '未支付'
    },
    orderStatusText() {
      return this.detail.orderstatus_name || this.detail.status_name || ''
    },
    // 第三方查看状态链接：按优先级取第一个合法 http(s) 地址
    statusUrl() {
      const d = this.detail || {}

      // 美团团购到店(type 6)、美团小象超市(type 7)返回的是 returnUrl 收银台链接，
      // 支付时限一过就会超时跳回，这两类不展示「查看订单状态」按钮
      if (d.type === 6 || d.type === 7 || d.type === 5) {
        return ''
      }

      const o = this.other
      const candidates = [
        d.detailurl, d.resulturl, d.url, d.orderurl,
        o.detailUrl, o.detailurl, o.resultUrl, o.resulturl,
        o.redirectUrl, o.backUrl, o.returnUrl, o.url
      ]
      for (const item of candidates) {
        if (typeof item !== 'string' || !item.trim()) continue
        // 兼容 JSON 中的 https:\/\/ 转义写法
        const url = item.trim().replace(/\\\//g, '/')
        if (/^https?:\/\//i.test(url)) return url
      }
      return ''
    }
  },
  methods: {
    async fetchDetail(order) {
  const { id, type } = order
  if (!id || !type) return
  this.detailLoading = true
  try {
    const res = await dingdanDetailsc({ id: String(id), type: String(type) })
    const data = res && res.code === 200 ? res.data : null
    const detail = data && data.order_show   // ← 主体在 order_show，不是 data
    if (!detail || !Object.keys(detail).length) return
    const merged = { ...order, ...detail }
    // 顺带挂上第三方数据，方便商品列表等扩展读取
    merged.order_product = data.order_product || {}
    merged.third_order = data.order || {}
    // 接口只给 status 数字，补页面要显示的状态文字
    const payStatusText = { 0: '未支付', 1: '已支付', 2: '已退款' }
    merged.status_name = payStatusText[detail.status] || order.status_name || '-'
    this.detail = merged
  } catch (e) {
    console.error('获取订单详情失败:', e)
  } finally {
    this.detailLoading = false
  }
},

    parseData(val) {
      if (!val) return {}
      if (typeof val === 'object') return val
      try {
        return JSON.parse(val)
      } catch (e) {
        return {}
      }
    },
    formatTime(time) {
      if (!time) return ''
      const date = new Date(Number(time) * 1000)
      const y = date.getFullYear()
      const MM = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1
      const d = date.getDate() < 10 ? '0' + date.getDate() : date.getDate()
      const h = date.getHours() < 10 ? '0' + date.getHours() : date.getHours()
      const m = date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()
      return `${y}-${MM}-${d} ${h}:${m}`
    },
    // 价格统一保留两位小数
    formatPrice(price) {
      const num = Number(price)
      return (isNaN(num) ? 0 : num).toFixed(2)
    },
    copyText(text) {
      if (!text) return
      const str = String(text).trim()
      if (!str) return
      const showTip = (msg) => this.$toast ? this.$toast(msg) : alert(msg)
      const isIOS = /ipad|iphone|ipod/i.test(navigator.userAgent)
      const el = document.createElement(isIOS ? 'div' : 'textarea')
      if (isIOS) {
        el.contentEditable = 'true'
        el.textContent = str
      } else {
        el.value = str
        el.setAttribute('readonly', '')
      }
      el.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;overflow:hidden;'
      document.body.appendChild(el)
      if (isIOS) {
        const range = document.createRange()
        range.selectNodeContents(el)
        const sel = window.getSelection()
        sel.removeAllRanges()
        sel.addRange(range)
      } else {
        el.select()
        el.setSelectionRange(0, str.length)
      }
      let ok = false
      try { ok = document.execCommand('copy') } catch (e) { }
      document.body.removeChild(el)
      window.getSelection()?.removeAllRanges?.()
      if (ok) {
        showTip('复制成功')
      } else if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(str).then(() => showTip('复制成功')).catch(() => showTip('复制失败，请长按手动复制'))
      } else {
        showTip('复制失败，请长按手动复制')
      }
    },
    // 打开第三方订单状态页：优先新窗口，失败则当前页跳转
    openOrderStatus() {
      const url = this.statusUrl
      if (!url) return
      let win = null
      try {
        win = window.open(url, '_blank')
      } catch (e) { }
      if (!win || win.closed) {
        window.location.href = url
      }
    },
    // 跳转客服
    toKefu() {
      window.location.href = localStorage.getItem("kefu")
    }
  },
  // created() {
  //   // 列表跳转时传的是整条订单数据，这里兼容对象 / JSON 字符串两种形式
  //   const raw = this.$route.query.order_id
  //   if (!raw) {
  //     this.$toast && this.$toast('缺少订单参数')
  //     return
  //   }
  //   if (typeof raw === 'object') {
  //     this.detail = raw
  //   } else {
  //     try {
  //       this.detail = JSON.parse(raw)
  //     } catch (e) {
  //       this.$toast && this.$toast('订单数据解析失败')
  //     }
  //   }
  // }
  created() {
  const raw = this.$route.query.order_id
  if (!raw) { this.$toast && this.$toast('缺少订单参数'); return }
  let order = null
  if (typeof raw === 'object') order = raw
  else {
    try { order = JSON.parse(raw) } catch (e) {
      this.$toast && this.$toast('订单数据解析失败'); return
    }
  }
  this.detail = order        // 路由数据兜底，接口失败不白屏
  this.fetchDetail(order)    // 调接口刷新
},

}
</script>

<style scoped lang="less">
.copy-icon {
  font-size: 11px;
  color: #DA0200;
  border: 1px solid #DA0200;
  border-radius: 3px;
  padding: 0 3px;
  line-height: 14px;
  margin-left: 6px;
  white-space: nowrap;
}

.copy-text {
  cursor: pointer;
  user-select: none;
  word-break: break-all;
}

.fs10 { font-size: 10px; }

.location {
  background-color: #F0F0F0;
  padding: 10px;
  min-height: 100vh;
  box-sizing: border-box;
}

.status-card {
  background-color: #fff;
  border-radius: 10px;
  padding: 20px 15px;
  text-align: center;
}

.status-title {
  font-size: 17px;
  font-weight: bold;
  color: #333;
}

.status-desc {
  font-size: 13px;
  color: #999;
  margin-top: 6px;
}

/* 查看订单状态按钮 */
.status-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 14px;
  padding: 7px 18px;
  border: 1px solid #DA0200;
  border-radius: 18px;
  color: #DA0200;
  font-size: 13px;
  background: #fff;
}

.status-link .arrow {
  font-size: 17px;
  line-height: 1;
}

.card {
  background-color: #fff;
  border-radius: 10px;
  padding: 13px 15px 15px;
  margin-top: 10px;
}

.card-title {
  font-weight: bold;
  font-size: 15px;
  margin-bottom: 4px;
}

/* 商品信息 */
.goods-card {
  padding-bottom: 13px;
}

.goods-item {
  padding: 12px 0;
  border-bottom: 1px solid #f2f2f2;
}

.goods-item--last {
  border-bottom: none;
}

.goods-name {
  color: #333;
  font-size: 14px;
  line-height: 1.5;
}

.goods-bottom {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-top: 6px;
}

.goods-price {
  color: #c93f3d;
  font-size: 14px;
  font-weight: bold;
}

.goods-num {
  color: #999;
  font-size: 13px;
}

.goods-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 4px;
  padding-top: 12px;
  border-top: 1px dashed #e5e5e5;
  color: #828282;
  font-size: 13px;
}

.summary-price {
  color: #c93f3d;
  font-size: 14px;
  font-weight: bold;
}

.card-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 12px;
  font-size: 14px;
}

.row-label {
  color: #828282;
  flex-shrink: 0;
}

.row-value {
  color: #333;
  text-align: right;
  word-break: break-all;
}

.row-value.price {
  color: #C93F3D;
  font-weight: bold;
  font-size: 16px;
}

.row-value.refund {
  color: #52c41a;
  font-weight: bold;
}

.row-value.unpaid {
  color: #DA0200;
}

/* 底部客服 */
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
