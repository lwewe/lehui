<template>
  <div class="appliance-page">
    <NProgress v-if="loading" />
    <!-- 2. 顶部大 Banner -->
    <div class="banner-area">
      <img class="banner-img" :src="bannerImg" alt="家电Banner" @click="handleBannerClick" />
    </div>

    <!-- 3. 10个分类图标 -->
    <div class="category-container">
      <div class="category-grid">
        <div class="cat-item" v-for="(item, index) in navList" :key="index" @click="handleNavClick(item)">
          <img class="cat-icon" :src="item.img" alt="" />
          <div class="cat-name">{{ item.title }}</div>
        </div>
      </div>
    </div>

    <!-- 4. 个护健康 (分为左右两部分) -->
    <div class="health-section">
      <!-- 左侧：浅蓝底双列商品卡片 -->
      <div class="health-left-card">
        <!-- 点击标题：跳转个护健康（nav=5） -->
        <div class="health-header" @click="ApplianceRecommend(4, 5, 0)">
          <span class="title">个护健康</span>
          <span class="sub">｜个人护理要注意</span>
        </div>
        <div class="health-inner-grid">
          <div class="h-item" v-for="(item, index) in healthList" :key="index" @click="goToDetail(item)">
            <div class="h-img-box">
              <img class="h-img" :src="item.img" alt="" />
            </div>
            <div class="h-name-tag">{{ item.title }}</div>
            <div class="h-price-row">
              <span class="h-price"><span style="font-size: 10px;">¥</span>{{ item.sell_price }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧：独立方形 Banner -->
      <div class="health-right-banner">
        <!-- 点击右侧图：跳转品质焕新（nav=6） -->
        <img class="h-banner" :src="ghjk" @click="ApplianceRecommend(4, 6, 0)" alt="个护Banner" />
      </div>
    </div>

    <!-- 5. 显示补贴 (横向滚动) -->
    <div class="subsidy-section">
      <div class="subsidy-header-bar">
        <div class="header-content">
          <span class="title">显示补贴</span>
          <span class="divider">|</span>
          <span class="sub">低价好物</span>
        </div>
      </div>

      <div class="subsidy-grid">
        <div class="subsidy-item" v-for="(item, index) in subsidyList" :key="index" @click="goToDetail(item)">
          <img class="subsidy-img" :src="item.img" alt="" />
          <div class="subsidy-name">{{ item.title }}</div>
          <div class="subsidy-bottom">
            <div class="subsidy-price"><span style="font-size: 10px;font-weight: bold;">¥</span>{{ item.sell_price }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 6. 品牌推荐 -->
    <div class="brand-section">
      <div class="brand-wrapper">
        <div class="brand-header">
          <span class="title">品牌推荐</span>
          <span class="sub">｜大牌好物</span>
        </div>
        <div class="brand-grid">
          <div class="brand-item" v-for="(item, index) in brandList" :key="index">
            <img class="brand-banner-img" :src="item.img" alt="" @click="AppBrandRecommend(item)" />
            <div class="brand-name-bar">{{ item.name }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 7. 底部切换 Tab (横向滚动) - 动态从接口获取 -->
    <div class="bottom-tabs">
      <div class="tab-btn" v-for="(tab, index) in tabList" :key="index" :class="{ active: activeTab === index }"
        @click="changeTab(index)">
        {{ tab.name }}
      </div>
    </div>

    <!-- 8. 底部 Tab 对应的商品列表 (双列) - 动态从接口获取 -->
    <div class="tab-goods-grid">
      <div class="goods-item" v-for="(item, index) in currentTabGoods" :key="index" @click="goToDetail(item)">
        <img class="goods-img" :src="item.img" alt="" />
        <div class="goods-info">
          <div class="goods-name">{{ item.title }}</div>
          <span class="platform-tag" v-if="getPlatformName(item.platform)">
            {{ getPlatformName(item.platform, item.jd_type) }}
          </span>
          <div class="goods-bottom">
            <div class="price-box">
              <span class="symbol">¥</span>
              <span class="price">{{ item.sell_price }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 占位防止底部遮挡 -->
    <div style="height: 80px;"></div>
  </div>
</template>

<script>
import { channelDetail, ChannelDetail } from "@/api/lhjdtm";
import { getPlatformName } from '@/utils/platform'
export default {
  name: "ApplianceChannel",
  data() {
    return {
      loading: false,
      ghjk: '',
      activeTab: 0,
      channelData: { banner: [], nav: [] },
      navList: [],
      healthList: [],
      subsidyList: [],
      brandList: [],
      tabList: [],
      tabGoodsData: {}
    }
  },
  computed: {
    currentTabGoods() {
      return this.tabGoodsData[this.activeTab] || [];
    },
    bannerImg() {
      if (this.channelData?.banner?.length > 0) {
        return this.channelData.banner[0]?.img || require('../../assets/lh/cate/jd/b1.png')
      }
      return require('../../assets/lh/cate/jd/b1.png')
    }
  },
  methods: {
    getPlatformName,
    goToDetail(item) {
      this.$goDetail(item);
    },
    fetchChannelData() {
      this.loading = true;

      channelDetail({ id: this.$route.query.id || 4 })
        .then(res => {
          if (res.code !== 200) return;

          this.channelData = res.data;
          const modules = res.data.modules || [];

          // 1. 顶部 Banner
          const bannerModule = modules.find(m => m.type === 'banner');
          if (bannerModule) {
            this.channelData.banner = [{
              img: bannerModule.banner_img || '',
              link: bannerModule.link || ''
            }];
          }

          // 2. 分类图标
          const iconModule = modules.find(m => m.type === 'entry' && m.list_type === 'icon');
          this.navList = (iconModule?.items || []).slice(0, 10);

          // 3. 品牌：type='brand'
          const brandModule = modules.find(m => m.type === 'brand');
          this.brandList = brandModule?.items || [];

          // 4. 个护健康
          const qualityModule = modules.find(m => m.type === 'subpage' && m.sort === 6);
          const healthModule = modules.find(m => m.type === 'subpage' && m.sort === 5);

          if (qualityModule) {
            this.ghjk = qualityModule.img || qualityModule.banner_img || '';
          } else if (healthModule) {
            this.ghjk = healthModule.banner_img || healthModule.img || '';
          }

          if (healthModule) {
            let healthItems = (healthModule.sections || []).flatMap(sec => sec.items || []);
            if (healthItems.length === 0 && qualityModule) {
              healthItems = (qualityModule.sections || []).flatMap(sec => sec.items || []);
            }
            this.healthList = healthItems.slice(0, 2);
          }

          // 5. 显示补贴
          const subsidyModule = modules.find(m => m.type === 'grid' && /补贴/.test(m.title || ''));
          if (subsidyModule) {
            this.subsidyList = (subsidyModule.items || []).slice(0, 6);
          }

          // 6. 底部 Tab
          const tabsModule = modules.find(m => m.type === 'tabs');
          if (tabsModule?.items) {
            this.tabList = tabsModule.items.map(tab => ({
              name: (tab.name || '').trim(),
              cate_id: tab.cate_id || 0
            }));
            this.tabGoodsData = {};
            tabsModule.items.forEach((tab, i) => {
              this.tabGoodsData[i] = tab.items || [];
            });
            this.activeTab = 0;
          }
        })
        .catch(err => console.error('获取频道数据失败:', err))
        .finally(() => { this.loading = false; });
    },

    // ✅ 修复：品牌跳转参数。原代码 channel_id 写了两次，后者覆盖前者；
    //         且品牌主键字段名不统一，统一兼容取值。
    AppBrandRecommend(item) {
      const brandId = item.brand_id ?? item.brandId ?? item.id ?? '';
      if (!brandId) {
        console.warn('品牌缺少 id，无法跳转:', item);
        return;
      }
      this.$router.push({
        path: '/AppBrandRecommend',
        query: {
          brand_id: String(brandId),
          brand_name: item.name || '',
          // 家电频道 id 固定为 4；用本页 route.id 兜底，避免传空
          channel_id: this.$route.query.id || 4
        }
      });
    },

    ApplianceRecommend(id, nav, index) {
      this.$router.push({ path: '/ApplianceRecommend', query: { id: this.$route.query.id, nav: nav, index: index } });
    },

    changeTab(index) {
      this.activeTab = index
    },

    handleBannerClick() {
      if (this.channelData?.banner?.[0]?.link) {
        window.location.href = this.channelData.banner[0].link
      }
    },

    handleNavClick(item) {
      console.log('点击家电图标:', item)
      if (item.link) {
        window.location.href = item.link
        return
      }
      if (item.title) {
        this.$router.push({
          path: '/productList',
          query: { shop_cate_id: item.id }
        })
      }
    },

    addToCart(item) {
      console.log('加入购物车:', item)
    }
  },
  mounted() {
    this.fetchChannelData()
  },
  activated() {
    if (!this.navList.length) {
      this.fetchChannelData()
    }
  },
}
</script>


<style scoped lang="less">
.platform-tag {
  display: inline-block;
  width: max-content;
  background-color: #DD0A09;
  color: #ffffff;
  border-radius: 2px;
  font-size: 10px;
  font-weight: 400;
  line-height: 14px;
  padding: 1px 4px;
  margin-top: 2px;
  margin-bottom: 4px;
}

.appliance-page {
  background: #F4F4F4;
  min-height: 100vh;
}

/* ================= 1. 顶部导航 ================= */
.nav-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  padding-top: calc(12px + env(safe-area-inset-top));
  background: #fff;

  .nav-left,
  .nav-right {
    font-size: 20px;
    color: #333;
    cursor: pointer;
    width: 24px;
  }

  .nav-title {
    font-size: 16px;
    font-weight: 500;
    color: #333;
  }
}

/* ================= 2. Banner ================= */
.banner-area {
  padding: 10px;

  .banner-img {
    width: 100%;
    display: block;
    object-fit: cover;
    height: 140px;
    margin-bottom: 10px;
    border-radius: 10px;
  }
}

/* ================= 3. 分类图标 ================= */
.category-container {
  padding: 16px 0;
  background: #fff;
  margin: -12px 10px 10px 10px;
  border-radius: 12px;
  position: relative;
  z-index: 2;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px 0;

  .cat-item {
    display: flex;
    flex-direction: column;
    align-items: center;

    .cat-icon {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: #f5f6fa;
      margin-bottom: 4px;
    }

    .cat-name {
      font-size: 12px;
      color: #333;
      font-weight: 600;
    }
  }
}

/* ================= 4. 个护健康 (左右分开) ================= */
.health-section {
  display: flex;
  gap: 10px;
  padding: 0 10px 10px 10px;
  align-items: stretch;

  .health-left-card {
    flex: 1;
    background: #E8F6FF;
    border-radius: 12px;
    padding: 12px;

    .health-header {
      display: flex;
      align-items: baseline;
      gap: 6px;
      margin-bottom: 12px;

      .title {
        font-size: 15px;
        font-weight: bold;
        color: #333;
      }

      .sub {
        font-size: 11px;
        color: #888;
      }
    }

    .health-inner-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px;

      .h-item {
        background: #ffffff;
        border-radius: 8px;
        padding: 8px 6px;
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;

        .h-img-box {
          width: 100%;
          aspect-ratio: 1/1;
          margin-bottom: 6px;
        }

        .h-img {
          width: 70px;
          height: 70px;
          object-fit: contain;
        }

        .h-name-tag {
          font-size: 11px;
          color: #333;
          background: #FFF1E0;
          padding: 2px 8px;
          border-radius: 10px;
          margin-bottom: 4px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 60px;
        }

        .h-price-row {
          display: flex;
          align-items: baseline;
          gap: 4px;
          justify-content: center;

          .h-price {
            font-size: 14px;
            color: #d32f2f;
            font-weight: bold;
          }

          .h-old-price {
            font-size: 10px;
            color: #999;
            text-decoration: line-through;
          }
        }
      }
    }
  }

  .health-right-banner {
    flex: 1;
    flex-shrink: 0;
    border-radius: 12px;
    overflow: hidden;

    .h-banner {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      background: #f0f0f0;
    }
  }
}

/* ================= 5. 显示补贴 (网格 3x2) ================= */
.subsidy-section {
  margin: 0 10px 12px 10px;
  border-radius: 12px;
  padding: 0px;

  .subsidy-header-bar {
    background: #3482F7;
    border-radius: 8px 8px 0 0;
    padding: 10px 12px;
    margin-bottom: 10px;

    .header-content {
      display: flex;
      align-items: center;
      color: #fff;

      .title {
        font-size: 16px;
        font-weight: bold;
      }

      .divider {
        font-size: 14px;
        margin: 0 8px;
        opacity: 0.6;
      }

      .sub {
        font-size: 12px;
        opacity: 0.8;
      }
    }
  }

  .subsidy-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;

    .subsidy-item {
      background: #ffffff;
      border-radius: 8px;
      padding: 0px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;

      .subsidy-img {
        width: 100%;
        aspect-ratio: 1/1;
        object-fit: cover;
        margin-bottom: 6px;
        border-radius: 10px 10px 0 0;
      }

      .subsidy-name {
        font-size: 12px;
        color: #333;
        text-align: left;
        line-height: 1.4;
        height: 30px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        margin-bottom: 4px;
        padding: 0 10px;
      }

      .subsidy-bottom {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;

        .subsidy-price {
          padding-left: 10px;
          font-size: 14px;
          color: #ed2e33;
          font-weight: bold;
          padding-bottom: 6px;
          padding-top: 2px;
        }
      }
    }
  }
}

/* ================= 6. 品牌推荐 ================= */
.brand-section {
  padding: 0 10px 12px 10px;

  .brand-wrapper {
    background: linear-gradient(to bottom, #ffffff, #BED5FD);
    border-radius: 12px;
    padding: 12px;

    .brand-header {
      display: flex;
      align-items: baseline;
      gap: 4px;
      margin-bottom: 12px;

      .title {
        font-size: 16px;
        font-weight: bold;
        color: #333;
      }

      .sub {
        font-size: 12px;
        color: #999;
      }
    }

    .brand-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;

      .brand-item {
        background: #fff;
        border-radius: 8px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.02);

        .brand-banner-img {
          width: 100%;
          aspect-ratio: 1 / 1;
          object-fit: cover;
          display: block;
        }

        .brand-name-bar {
          text-align: center;
          padding: 8px 4px;
          font-size: 12px;
          color: #333;
          font-weight: 500;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
    }
  }
}

/* ================= 7. 底部 Tabs (横向滚动) ================= */
.bottom-tabs {
  display: flex;
  overflow-x: auto;
  gap: 10px;
  justify-content: center;
  padding: 0 10px 10px 10px;

  &::-webkit-scrollbar {
    display: none;
  }

  .tab-btn {
    flex-shrink: 0;
    font-size: 14px;
    color: #240003;
    padding: 6px 12px;
    background: #f0f0f0;
    border-radius: 16px;
    cursor: pointer;

    &.active {
      color: #fff;
      background: #ed2e33;
      font-weight: bold;
    }
  }
}

/* ================= 8. 底部 Tab 对应的商品列表 (双列) ================= */
.tab-goods-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  padding: 0 16px 60px 16px;

  .goods-item {
    background: #fff;
    border-radius: 12px;
    overflow: hidden;
    padding-bottom: 2px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);

    .goods-img {
      width: 100%;
      aspect-ratio: 1/1;
      background: #f0f0f0;
      object-fit: cover;
    }

    .goods-info {
      padding: 10px 10px 6px 10px;
    }

    .goods-name {
      font-size: 14px;
      color: #333;
      font-weight: 500;
      margin-bottom: 1px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      line-height: 1.4;
    }

    .goods-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .price-box {
      color: #ed2e33;

      .symbol {
        font-size: 12px;
        font-weight: bold;
      }

      .price {
        font-size: 16px;
        font-weight: bold;
      }
    }
  }
}
</style>
