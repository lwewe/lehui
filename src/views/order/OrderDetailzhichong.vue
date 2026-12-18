<template>
  <div class="location">
    <ReturnBack :rcolor="'#fff'" :bcolor="'#CCCCCC'"></ReturnBack>



    <!-- 商品信息 -->
    <div class="card">
      <div class="card-title">商品信息</div>
      <div class="product-box">
        <img v-if="kaquan.img" :src="kaquan.img" class="product-img" alt="" />
        <div v-else class="product-img placeholder"></div>
        <div class="product-info">
          <div class="product-title">{{ kaquan.title || '-' }}</div>
          <div class="product-spec" v-if="kaquan.gueige">规格：{{ kaquan.gueige }}</div>
          <div class="product-spec" v-if="kaquan.beizhu">备注：{{ kaquan.beizhu }}</div>
        </div>
      </div>
      <div class="card-row">
        <div class="row-label">单价</div>
        <div class="row-value price">
          <span class="fs10">￥</span>{{ order.danjia ?? kaquan.price ?? 0 }}
        </div>
      </div>
      <div class="card-row">
        <div class="row-label">数量</div>
        <div class="row-value">x{{ order.number || 1 }}</div>
      </div>
    </div>

    <!-- 支付信息 -->
    <div class="card">
      <div class="card-title">支付信息</div>
      <div class="card-row">
        <div class="row-label">支付状态</div>
        <div class="row-value" v-if="order.flag == 0">
          充值失败
        </div>
        <div class="row-value" v-if="order.flag == 1">
          充值成功
        </div>
      </div>
      <div class="card-row">
        <div class="row-label">支付金额</div>
        <div class="row-value price">
          <span class="fs10">￥</span>{{ order.total_fee ?? 0 }}
        </div>
      </div>
      <div class="card-row" v-if="showWxPay">
        <div class="row-label">微信实付</div>
        <div class="row-value"><span class="fs10">￥</span>{{ order.wxtotal_fee }}</div>
      </div>
      <div class="card-row" v-if="order.transaction_id">
        <div class="row-label">微信交易号</div>
        <div class="row-value copy-text" @click="copyText(order.transaction_id)">
          {{ order.transaction_id }} <span class="copy-icon">复制</span>
        </div>
      </div>
      <div class="card-row" v-if="fuliList.length">
        <div class="row-label">支付方式</div>
        <div class="row-value">
          <span v-for="(f, i) in fuliList" :key="i">
            {{ formatFuliName(f.id) }} <span v-if="i < fuliList.length - 1"> + </span>
          </span>
        </div>
      </div>
    </div>

    <!-- 充值信息 -->
    <div class="card" v-if="order.phone">
      <div class="card-title">充值信息</div>
      
      <div class="card-row" v-if="order.type != 2">
        <div class="row-label">充值手机号</div>
        <div class="row-value copy-text" @click="copyText(order.phone)">
          {{ order.phone }} <span class="copy-icon">复制</span>
        </div>
      </div>
      <template v-if="order.type == 2">
        <div class="card-row" v-for="(item, idx) in xunika" :key="idx">
          <div class="row-label">卡号</div>
          <div class="row-value copy-text" @click="copyText(item.num)">
            {{ item.num }} <span class="copy-icon">复制</span>
          </div>
        </div>
        <div class="card-row" v-for="(item, idx) in xunika" :key="'p' + idx">
          <div class="row-label">密码</div>
          <div class="row-value copy-text" @click="copyText(item.pass)">
            {{ item.pass }} <span class="copy-icon">复制</span>
          </div>
        </div>
      </template>
    </div>

    <!-- 订单信息 -->
    <div class="card">
      <div class="card-title">订单信息</div>
      <div class="card-row">
        <div class="row-label">订单号</div>
        <div class="row-value copy-text" @click="copyText(order.order_no)">
          {{ order.order_no }} <span class="copy-icon">复制</span>
        </div>
      </div>
      <div class="card-row" v-if="order.sp_order_no">
        <div class="row-label">供应商单号</div>
        <div class="row-value copy-text" @click="copyText(order.sp_order_no)">
          {{ order.sp_order_no }} <span class="copy-icon">复制</span>
        </div>
      </div>

      <div class="card-row">
        <div class="row-label">下单时间</div>
        <div class="row-value">
          {{ order.add_time_text || formatTime(order.add_time) || '-' }}
        </div>
      </div>
      <!-- <div class="card-row">
        <div class="row-label">订单状态</div>
        <div class="row-value">{{ orderStatusText || '-' }}</div>
      </div> -->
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
import { kqOrderDetail } from "@/api/lehuifilm";

export default {
  name: "OrderDetailKq",
  data() {
    return {
      order: {},
      kaquan: {},
      xunika: "",
      detailLoading: false
    };
  },
  computed: {
    // 充值成功：state=2 且 flag=1
    isPaid() {
      return Number(this.order.state) === 2 && Number(this.order.flag) === 1;
    },
    // 充值失败：state=2 且 flag=0
    isFailed() {
      return Number(this.order.state) === 2 && Number(this.order.flag) === 0;
    },
    // 支付状态文案
    payStatusText() {
      if (this.isFailed) {
        return this.order.sp_order_msg || '充值失败';
      }
      if (this.isPaid) {
        return '充值成功';
      }
      const map = { 0: '未支付', 1: '处理中', 2: '已完成', 3: '已退款' };
      return map[Number(this.order.state)] || this.order.status_name || '-';
    },
    // 订单状态文案
    orderStatusText() {
      if (this.isFailed) {
        return this.order.sp_order_msg || '充值失败';
      }
      if (this.isPaid) {
        return '充值成功';
      }
      if (this.order.sp_order_msg) return this.order.sp_order_msg;
      const map = { 0: '待支付', 1: '处理中', 2: '已完成', 3: '已退款' };
      return map[Number(this.order.state)] || this.order.status_name || '';
    },
    // 微信实付：> 0 才显示
    showWxPay() {
      return Number(this.order.wxtotal_fee) > 0;
    },
    // 解析 fuli 支付明细
    fuliList() {
      if (!this.order.fuli) return [];
      try {
        const arr = JSON.parse(this.order.fuli);
        return Array.isArray(arr) ? arr : [];
      } catch (e) {
        return [];
      }
    }
  },
  methods: {
    async fetchDetail(id) {
      if (!id) return;
      this.detailLoading = true;
      try {
        const res = await kqOrderDetail({ id: String(id) });
        const data = res && res.code === 200 ? res.data : null;
        if (!data) return;
        this.order = data.order || {};
        this.kaquan = (data.order && data.order.kaquan) || {};
        this.xunika = data.xunika || '';
      } catch (e) {
        console.error('获取卡券订单详情失败:', e);
      } finally {
        this.detailLoading = false;
      }
    },
    formatFuliName(id) {
      if (id === 'wx') return '微信';
      return `福利卡`;
    },
    formatTime(time) {
      if (!time) return '';
      const date = new Date(Number(time) * 1000);
      const y = date.getFullYear();
      const MM = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1;
      const d = date.getDate() < 10 ? '0' + date.getDate() : date.getDate();
      const h = date.getHours() < 10 ? '0' + date.getHours() : date.getHours();
      const m = date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes();
      return `${y}-${MM}-${d} ${h}:${m}`;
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
      window.location.href = localStorage.getItem("kefu");
    }
  },
  created() {
    const query = this.$route.query || {};
    // 兼容 id / order_id
    const raw = query.order_id ?? query.id;

    let id = '';
    let routeOrder = null;

    if (raw !== undefined && raw !== null && raw !== '') {
      if (typeof raw === 'object') {
        routeOrder = raw;
        id = raw.id;
      } else {
        const str = String(raw).trim();
        try {
          const parsed = JSON.parse(str);
          if (parsed && typeof parsed === 'object') {
            routeOrder = parsed;
            id = parsed.id;
          } else {
            id = parsed; // JSON.parse('5') => 5
          }
        } catch (e) {
          id = str; // 纯 id 字符串
        }
      }
    }

    if (routeOrder) {
      this.order = routeOrder;
      this.kaquan = routeOrder.kaquan || {};
    }

    if (!id) {
      this.$toast && this.$toast('缺少订单参数');
      return;
    }

    this.fetchDetail(id);
  }
};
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

.fs10 {
  font-size: 10px;
}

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

.status-desc.success {
  color: #52c41a;
}

.status-desc.failed {
  color: #DA0200;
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

.row-value.unpaid {
  color: #DA0200;
}

.row-value.success {
  color: #52c41a;
}

/* 商品信息 */
.product-box {
  display: flex;
  margin-top: 12px;
}

.product-img {
  width: 72px;
  height: 72px;
  border-radius: 6px;
  object-fit: cover;
  background: #f5f5f5;
  flex-shrink: 0;
}

.product-img.placeholder {
  background: #eee;
}

.product-info {
  flex: 1;
  margin-left: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.product-title {
  font-size: 14px;
  color: #333;
  line-height: 1.4;
}

.product-spec {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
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