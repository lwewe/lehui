<template>
  <div class="location">

    <div class="top-banner-wrapper" :style="topBgStyle">

      <!-- 头部：城市 / 搜索 / 客服 -->
      <div class="topBox" ref="topBox">
        <div class="topPage">
          <div class="searchBox">
            <div class="city-wrapper">
              <City :type="1" @getCityId="getCityId"></City>
            </div>
            <div class="searchValue" v-if="!isCityId">
              <van-search background="#fff0" placeholder="搜索你想要的商品" v-model="searchValue" @search="handleSearch"
                @clear="handleSearch" />
            </div>
            <div class="customer" @click="tokf">
              <img class="img" src="@/assets/kf1.png" alt="">
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 顶部 Banner (nav 数据) -->
    <!-- <div class="banner-box" v-if="navList.length > 0">
      <van-swipe :autoplay="3000" indicator-color="#fff">
        <van-swipe-item v-for="item in navList" :key="item.id" >
          <img :src="item.img" alt="" class="banner-img">
        </van-swipe-item>
      </van-swipe>
    </div> -->
    <!-- @click="handleNavClick(item)" -->
    <!-- 大牌蛋糕 (brand 数据) -->

    <!-- ================= 三图拼合专区 ================= -->
    <div class="three-image-section" v-if="threeImages.length >= 3">

      <!-- 左侧大图（生日蛋糕） -->
      <div class="img-box big-box" @click="handleThreeClick(0)">
        <img :src="threeImages[0]" alt="" />
      </div>

      <!-- 右侧两小图（电子券 + 饮品直冲） -->
      <div class="img-col">
        <div class="img-box small-box" @click="handleThreeClick(1)">
          <img :src="threeImages[1]" alt="" />
        </div>
        <div class="img-box small-box" @click="handleThreeClick(2)">
          <img :src="threeImages[2]" alt="" />
        </div>
      </div>

    </div>
    <!-- ================= 结束 ================= -->
    <div class="cakeBrand cakeBrand2" style="display: none;" v-if="brandList.length > 0"
      @click="toOtherNext('/birthdayCake')">
      <div class="brandtitleBox">
        <div class="title"></div>
        <div class="seeAll">
          <!-- 严选原料，一口就是甜蜜享受 -->
        </div>
      </div>
      <div class="cakeBoxImg">
        <div class="imgMax2" v-for="brand in brandList" :key="brand.id" @click.stop="toBrandDetail(brand)">
          <div class="imgMax">
            <img :src="brand.image_path" alt="" style="width: 100%; height: 100%; object-fit: cover;">
          </div>
          <!-- <div class="brand-name">{{ brand.name }}</div> -->
        </div>
      </div>
    </div>

    <!-- 电子券分类 (coupons_list 数据) -->
    <div class="cakeBrand cakeBrand1" style="margin-top: 10px;display: none;" v-if="couponsList.length > 0"
      @click="toOtherNext('/orderfood')">
      <div class="brandtitleBox">
        <div class="title"></div>
        <div class="seeAll">
          <!-- 严选原料，每一口都是甜蜜享受 -->
        </div>
      </div>
      <div class="coupons-grid">
        <div class="coupon-item" v-for="coupon in couponsList" :key="coupon.id"
          :style="{ backgroundColor: coupon.yanse || '#F5F5F5' }" @click.stop="toCouponDetail(coupon)">
          <img :src="coupon.img" alt="">
          <!-- <div class="coupon-title">{{ coupon.title }}</div> -->
        </div>
      </div>
    </div>

    <!-- 更多推荐 / 商品列表 -->
    <div class="listBox">
      <!-- 列表标题与排序筛选 (吸顶) -->
       
      <!-- <div class="list-header" :class="{ 'is-fixed': show }">
        <div class="list-title">更多推荐</div>
        <div class="filter-bar">
          <div class="filter-item" :class="{ active: currentType === 1 }" @click="changeSort(1)">综合推荐</div>
          <div class="filter-item" :class="{ active: currentType === 2 }" @click="changeSort(2)">销量</div>
          <div class="filter-item" :class="{ active: currentType === 4 || currentType === 5 }" @click="changeSort(currentType === 4 ? 5 : 4)">
            价格 <van-icon :name="currentType === 5 ? 'arrow-up' : 'arrow-down'" size="10" />
          </div>
        </div>
      </div> -->
      <div style="margin: auto;width: 100%;text-align: center;">
        <img src="../../assets/tj.png" alt="" style="width: 50%;">
      </div>

      <div style="text-align: center;display: none;">

        <img src="../../assets/dangao/bg22.png" style="width: 100%;margin: auto; position: relative;top: -30px;" alt=""
          v-if="couponsList.length > 0">
        <img src="../../assets/dangao/bg3.png" style="width: 150px;margin: auto;padding-bottom: 10px;" alt="">

      </div>
      <!-- 商品网格 -->
      <!-- ================= Tab 切换栏 ================= -->
      <div class="scroll-tab-wrapper">
        <div class="scroll-tab-scroll">
          <div v-for="(tab, index) in foodTabs" :key="index" class="tab-item"
            :class="{ active: currentFoodTab === tab.id }" @click="switchFoodTab(tab.id)">
            <!-- 主标题 -->
            <div class="tab-title">{{ tab.title }}</div>
            <!-- 副标题（选中时展示，未选中只留文字） -->
            <div class="tab-desc">{{ tab.desc }}</div>
          </div>
        </div>
      </div>
      <div class="product-grid">
        <div class="product-item" v-for="item in productList" :key="item.id" @click="toProductDetail(item)">
          <div class="img-box">
            <img :src="item.image_path" alt="" loading="lazy">
          </div>
          <div class="info-box">
            <div class="name">{{ item.title }}</div>
            <div class="brand">{{ item.brand_name }}</div>
            <div class="bottom">
              <div class="price"><span>¥</span>{{ item.price }}</div>
              <div class="tag" v-if="item.label_name">{{ item.label_name.split(',')[0] }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 加载状态 -->
      <loading style="margin-top: 10px" v-if="isLoading"></loading>
      <div v-if="!isLoading && isScroll && productList.length > 0" class="no-more">没有更多了~</div>
      <div v-if="!isLoading && isScroll && productList.length === 0" class="no-more">暂无相关商品</div>
    </div>
  </div>
</template>

<script>
import { getCakeIndex, getCakeBirthday, getCakeSyProduct } from "@/api/lehuicake";
import City from "@/components/Citycake.vue";

export default {
  name: "IndexView",
  components: { City },
  data() {
    return {
      currentFoodTab: '',       // 当前选中的分类ID（接口 classify 的 id），默认取第一个
      foodTabs: [],             // 分类Tab，来自接口 data.classify
      threeImages: [],          // 三图，来自接口 data.datu 的 img
      currentCityId: '',
      searchValue: "",
      show: false,
      isLoading: false,
      loadingflag: true,
      pageno: 1,
      isScroll: false,
      currentType: 1,

      navList: [],       // Banner 列表
      brandList: [],     // 大牌蛋糕
      couponsList: [],   // 电子券
      noticeText: "",    // 公告文本
      productList: [],   // 商品列表

      isCityId: true,
      kefu: "",
      cid: "",
      reqSeq: 0
    }
  },
  watch: {
    searchValue() {
      clearTimeout(this.searchTimer);
      this.searchTimer = setTimeout(() => {
        this.doSearch();
      }, 400);
    }
  },
  computed: {
    topBgStyle() {
      // 判断是否有 navList 并且有第一张图，有的话就拼出 style 对象
      if (this.navList && this.navList.length > 0 && this.navList[0].img) {
        return {
          // 注意：这里的 url 要用模板字符串包起来
          backgroundImage: `url(${this.navList[0].img})`,
          backgroundSize: 'cover',          // 保证图片铺满
          backgroundPosition: 'center',     // 居中显示
          backgroundRepeat: 'no-repeat'     // 不重复
        };
      }
      // 如果没有图，给个默认的渐变背景（可根据需要改）
      return {
        backgroundImage: 'linear-gradient(to bottom, #FCF1DE, #EFEFEF)'
      };
    }
  },
  methods: {
    switchFoodTab(tabId) {
      if (this.currentFoodTab === tabId) return; // 防止重复点击
      this.currentFoodTab = tabId;

      // 切换分类：重置分页并带上 fid 重新拉取商品
      this.pageno = 1;
      this.isScroll = false;
      this.productList = [];
      this.getCakeProduct(1);

      console.log('切换到了分类:', tabId);
    },
    handleThreeClick(index) {
      console.log(index)
      if (index == 0) {
        this.$router.push({ path: "/birthdayCake" })
      }
      if (index === 2) {
        this.$router.push({ path: "/orderfood" })
      }

      //   const urls = ['/CakeView', '/你电子券的路由', '/DrinkZone'];
      // if (urls[index]) {
      //   this.$router.push(urls[index]);
      // }
    },
    // ✅ 新增方法
    checkAndReloadCity() {
      const cacheCityId = sessionStorage.getItem("cityId");
      if (cacheCityId && cacheCityId !== this.currentCityId) {
        this.currentCityId = cacheCityId;
        this.cid = cacheCityId;
        localStorage.setItem("cid", cacheCityId);
        this.pageno = 1;
        this.isScroll = false;
        this.productList = [];
        this.getCakeIndexList();   // 重新拉首页数据
      }
    },
    doSearch() {
      clearTimeout(this.searchTimer);   // 回车/清空时干掉防抖定时器，避免二次触发
      this.pageno = 1;
      this.isScroll = false;
      this.productList = [];
      this.getCakeProduct(1);
    },

    // ✅ 回车 / 点清空 都走这里
    handleSearch() {
      this.doSearch();
    },

    tokf() {
      window.location.href = this.kefu || 'javascript:;'
    },
    toOtherNext(path) {
      // this.$router.push(path)
      this.$router.push({ path, query: { cid: this.cid } })
    },
    // 点击大牌跳转
    toBrandDetail(brand) {
      this.$router.push({ path: '/birthdayCake', query: { brand_id: brand.brand_id, cid: this.cid } })
    },
    // 点击电子券跳转
    toCouponDetail(coupon) {
      // this.$router.push({ path: '/orderfood', query: { id: coupon.id, cid: this.cid } })
      this.$router.push({ path: "/brandCouPon", query: { id: coupon.id } })
    },
    // 点击商品跳转
    toProductDetail(item) {
      this.$router.push({ path: '/CakeproductDetail', query: { id: item.id, cid: this.cid } })
    },
    // 点击 Banner 跳转 (处理接口返回的 url)
    handleNavClick(nav) {
      if (!nav.url || nav.url === '#' || nav.url === '1') return;
      // 如果是完整链接，可以使用 window.location.href 或提取出路由
      if (nav.url.startsWith('http')) {
        window.location.href = nav.url;
      } else {
        this.$router.push(nav.url);
      }
    },

    // 1. 获取首页基础数据
    getCakeIndexList() {
      this.loadingflag = true;
      getCakeIndex(this.cid).then(res => {
        this.loadingflag = false
        if (res.code == 200) {
          const data = res.data;
          // 数据映射
          this.navList = data.nav || [];
          this.brandList = (data.brand || []).slice(0, 8); // 最多展示8个
          this.couponsList = data.coupons_list || [];
          this.noticeText = data.gonggao ? data.gonggao.gonggao : '';

          // 三图：取 datu 的前 3 张 img
          this.threeImages = (data.datu || []).slice(0, 3).map(item => item.img).filter(Boolean);

          // 分类Tab：classify -> { id, title, desc }，desc 用 xtitle
          this.foodTabs = (data.classify || []).map(item => ({
            id: item.id,
            title: item.title,
            desc: item.xtitle
          }));

          // 默认选中第一个分类
          if (this.foodTabs.length > 0 && !this.currentFoodTab) {
            this.currentFoodTab = this.foodTabs[0].id;
          }

          this.isCityId = false
          // 获取完基础数据后加载商品
          this.getCakeProduct(1)
        }
      }).catch(() => { this.loadingflag = false })
    },

    // 2. 获取商品列表
    getCakeProduct(pageno = 1) {
      if (this.isLoading) return;
      this.isLoading = true;

      // 首页分类商品走 syproduct，带当前分类 id 作为 fid；搜索时仍走原搜索接口
      const isSearch = !!this.searchValue;
      const request = isSearch
        ? getCakeBirthday({ keyword: this.searchValue, cid: this.cid, type: this.currentType, page: pageno, limit: 10 })
        : getCakeSyProduct({ cid: this.cid, fid: 0, page: pageno, limit: 10 });

      request.then(res => {
        this.isLoading = false
        if (res.code == 200) {
          // syproduct 返回 data.product_list.data；搜索接口返回 data.data
          const list = isSearch
            ? (res.data.data || [])
            : ((res.data.product_list && res.data.product_list.data) || [])
          if (list.length === 0) {
            this.isScroll = true
            return
          }
          this.productList = pageno === 1 ? list : [...this.productList, ...list]
        }
      }).catch(() => { this.isLoading = false })
    },

    // 切换排序
    changeSort(type) {
      if (this.currentType === type) return;
      this.currentType = type;
      this.pageno = 1;
      this.isScroll = false;
      this.productList = [];
      this.getCakeProduct(1);
    },

    // 滚动监听：控制吸顶和分页
    handleScroll() {
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const topHeight = this.$refs.topBox ? this.$refs.topBox.getBoundingClientRect().height : 0;
      // 当滑过 Banner、大牌、电子券之后吸顶
      this.show = scrollTop > 450;

      const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
      const clientHeight = document.documentElement.clientHeight || document.body.clientHeight;

      if (Math.ceil(scrollTop + clientHeight) >= scrollHeight - 100) {
        this.onMost()
      }
    },

    onMost() {
      if (!this.isScroll && !this.isLoading) {
        this.pageno++
        this.getCakeProduct(this.pageno)
      }
    },

    // 城市选择回调
    getCityId(e) {
      if (e === "" || e == null) {
        this.loadingflag = false
        this.isCityId = true
        this.$toast("定位失败，请选择城市")
        return
      }
      this.cid = e
      this.currentCityId = e;
      localStorage.setItem("cid", e)
      this.pageno = 1
      this.isScroll = false
      this.productList = []
      this.getCakeIndexList()
    }
  },
  created() {
    this.kefu = localStorage.getItem("kefu") || ''
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
    this.currentCityId = sessionStorage.getItem("cityId") || this.cid || '';
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll)
  }, activated() {
    this.checkAndReloadCity();
  },

  // ✅ 新增：若没用 keep-alive，路由返回也会经过 beforeRouteEnter
  beforeRouteEnter(to, from, next) {
    next(vm => { vm.checkAndReloadCity(); });
  }
}
</script>
<style>
.searchValue .van-search__content {
  background-color: transparent;
}
</style>
<style scoped lang="less">
.location {
  min-height: 100vh;
  background: #f3f4fb;
  padding-bottom: 60px;
  box-sizing: border-box;
}

/* 顶部 */
.topBox {
  // background: linear-gradient(to bottom, #FCE4E5, #F8F8F8);
  padding-bottom: 10px;

  .topPage {
    padding: 10px 15px 0;

    .searchBox {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .city-wrapper {
      flex-shrink: 0;
    }

    .searchValue {
      flex: 1;
      min-width: 0;
    }

    .van-search {
      padding: 0;
      background: transparent;
    }

    .van-search .van-cell {
      background-color: rgba(255, 255, 255, 0.8);
      border-radius: 30px;
      padding: 6px 12px;
    }

    /deep/ .van-field__control {
      color: #92716D;
      font-size: 13px;
    }

    .customer {
      width: 26px;
      flex-shrink: 0;

      .img {
        width: 100%;
        height: auto;
      }
    }
  }
}

/* 公告栏 */
.notice-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0 10px 10px;
  padding: 8px 12px;
  background: #FFF5E6;
  border-radius: 8px;
  font-size: 12px;
  color: #B5595B;

  .notice-text {
    flex: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}

/* Banner 轮播 */
.banner-box {
  margin: 0 10px 10px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

  .banner-img {
    width: 100%;
    height: 140px;
    /* 根据实际图片比例调整 */
    object-fit: cover;
    display: block;
  }
}

.cakeBrand1 {
  background: url('../../assets/dangao/bg2.png') no-repeat;
  background-size: cover;
}

.cakeBrand2 {
  background: url('../../assets/dangao/bg1.png') no-repeat;
  background-size: cover;
}

/* 品牌与分类区块 */
.cakeBrand {

  //  linear-gradient(180deg, #FFC029 0%, #FFDC4F 100%);
  margin: 10px 10px 0;
  border-radius: 12px;
  padding: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);

  .brandtitleBox {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;

    .title {
      font-size: 16px;
      font-weight: bold;
      color: #333;
      display: flex;
      align-items: center;

      &::before {
        content: '';
        display: inline-block;
        width: 4px;
        height: 16px;
        // background: #F99E9B;
        border-radius: 2px;
        margin-right: 6px;
      }
    }

    .seeAll {
      font-size: 12px;
      color: #ffffff;
      display: flex;
      align-items: center;
      gap: 2px;
    }
  }

  /* 大牌蛋糕图片样式 */
  .cakeBoxImg {
    padding-top: 4px;
    display: flex;
    flex-wrap: wrap;
    gap: 10px 0;
    justify-content: space-between;

    .imgMax2 {
      width: 23%;
      // margin-bottom: 8px;
      cursor: pointer;
    }

    .imgMax {
      width: 100%;
      height: 36px;
      aspect-ratio: 1 / 1;
      border-radius: 8px;
      overflow: hidden;
      background: #fff;
      border: 1px solid #F0F0F0;
    }

    .brand-name {
      font-size: 12px;
      text-align: center;
      margin-top: 4px;
      color: #333;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  /* 电子券卡片样式 */
  .coupons-grid {
    padding-top: 4px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    /* 一行3个 */
    gap: 10px;

    .coupon-item {
      border-radius: 8px;
      padding: 8px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;

      img {
        width: 100%;
        max-height: 24px;
        object-fit: contain;
        margin-bottom: 4px;
      }

      .coupon-title {
        font-size: 12px;
        color: #333;
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        width: 100%;
        text-align: center;
      }
    }
  }
}

/* 商品列表区 */
.listBox {
  padding: 0 10px;
  margin-top: 10px;

  .list-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 15px 0 10px;
    transition: all 0.2s;
    background: #F8F8F8;
    padding: 10px 0;
    z-index: 99;

    &.is-fixed {
      position: sticky;
      top: 0;
      margin: 0 -10px;
      padding: 10px;
      background: #fff;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    }

    .list-title {
      color: #BB3F42;
      font-weight: bold;
      font-size: 16px;
    }

    .filter-bar {
      display: flex;
      gap: 10px;
      font-size: 12px;
      color: #666;

      .filter-item {
        display: flex;
        align-items: center;
        gap: 2px;
        cursor: pointer;
        padding: 4px 8px;
        border-radius: 4px;

        &.active {
          color: #BB3F42;
          font-weight: bold;
          background: #FFF0F0;
        }
      }
    }
  }
}

/* 商品网格 */
.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;

  .product-item {
    background: #fff;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
    cursor: pointer;

    .img-box {
      width: 100%;
      aspect-ratio: 1 / 1;
      background: #f5f5f5;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    .info-box {
      padding: 8px;

      .name {
        font-size: 14px;
        font-weight: 600;
        color: #333;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 1;
        overflow: hidden;
        line-height: 1.4;
        height: 18px;
      }

      .brand {
        font-size: 11px;
        color: #999;
        margin-top: 4px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .bottom {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        margin-top: 8px;

        .price {
          color: #BB3F42;
          font-weight: bold;
          font-size: 18px;

          span {
            font-size: 12px;
            margin-right: 2px;
          }
        }

        .tag {
          font-size: 10px;
          color: #B5595B;
          background: #FFF0F0;
          padding: 2px 6px;
          border-radius: 4px;
          white-space: nowrap;
          max-width: 60px;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
    }
  }
}

.no-more {
  text-align: center;
  color: #999;
  font-size: 12px;
  padding: 15px 0;
}

.top-banner-wrapper {
  position: relative;
  /* 如果图片太亮，加一层黑色半透明渐变遮罩 */
  background: linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0)), #f0f0f0;
  background-size: cover;
  background-position: center;
  padding-bottom: 20px;
  height: 210px;
}

// 
/* ================= 三图拼合专区 ================= */
.three-image-section {
  display: flex;
  gap: 8px;
  /* 左右间距 */
  padding: 0 10px 10px 10px;
  /* 外层留白 */
  width: 100%;
  box-sizing: border-box;
  margin-bottom: 10px;

  /* 通用的卡片容器 */
  .img-box {
    width: 100%;
    border-radius: 12px;
    /* 圆角 */
    overflow: hidden;
    cursor: pointer;

    img {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: cover;
      /* 保证图片铺满且不拉伸 */
    }
  }

  /* 左边大图：占据 50% */
  .big-box {
    flex: 1;
  }

  /* 右侧两小图列：占据 50% */
  .img-col {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 8px;
    /* 上下两张图的间距 */

    .small-box {
      flex: 1;
      /* 上下平分高度 */
    }
  }
}

// 

/* ================= 平分宽度的四宫格 Tab ================= */
.scroll-tab-wrapper {
  width: 100%;
  margin-bottom: 10px;
  box-sizing: border-box;

  .scroll-tab-scroll {
    display: flex;
    align-items: center;
    /* 去掉 overflow-x: auto */
  }

  .tab-item {
    flex: 1;
    /* ✅ 核心：让四个 Tab 平分 100% 宽度 */
    display: flex;
    flex-direction: column;
    align-items: center;
    /* 文字居中 */
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease-in-out;

    /* 未选中状态 */
    .tab-title {
      font-size: 15px;
      color: #333;
      font-weight: 500;
      line-height: 20px;
      margin-bottom: 4px;
    }

    .tab-desc {
      font-size: 11px;
      color: #999;
      line-height: 14px;
      padding: 2px 8px;
      border-radius: 12px;
      background-color: transparent;
      white-space: nowrap;
    }

    /* 选中状态 */
    &.active {
      .tab-title {
        font-size: 16px;
        font-weight: bold;
        color: #2a1a14;
      }

      .tab-desc {
        color: #fff;
        background: linear-gradient(90deg, #FF8E8E 0%, #FF6464 100%);
        box-shadow: 0 2px 4px rgba(255, 100, 100, 0.2);
      }
    }
  }
}
</style>