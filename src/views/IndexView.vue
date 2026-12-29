<template>
  <div class="location" :style="cssVars">
    <NProgress v-if="loadingflag" />
    <!-- <div class="model" v-if="isShow"></div> -->
    <!--    头部-->
    <div class="topBox" ref="topBox">
      <div class="topPage">

        <div class="searchBox">
          <div style="font-size: 14px;">
            <!--      地址-->
            <City @getCity="getCity"></City>
          </div>

          <!-- 自定义搜索框 (还原截图样式) -->
          <div class="searchValue" @click="toOther('/productList')" v-if="$store.state.festivals != 2">
            <div class="custom-search-box">
              <input type="text" placeholder="请输入商品名称" v-model="searchValue" />
              <span class="custom-search-btn">搜索</span>
            </div>
          </div>
          <div class="customer" @click="toCustomer">
            <img class="img" src="../assets/kf1.png" style="position: relative;top: 2px;" alt="">
          </div>
        </div>
      </div>
      <!--  banner-->

      <div class="banner">
        <van-swipe :autoplay="3000" indicator-color="white" @change="onChange">
          <van-swipe-item class="bannerImg" v-for="item in bannerList" :key="item.img" @click="toBanner(item)">

            <img class="img" :src="item.img" alt="" style="border-radius: 4px;">
          </van-swipe-item>
        </van-swipe>
      </div>

      <div class="sortBox">
        <div class="sortScroll">
          <div class="sortTop">
            <div v-for="(item, index) in classList.slice(0, 5)" :key="index" @click="toClass(item, index)">
              <div class="iconBox">
                <img class="img" :src="item.img" alt="" loading="lazy">
              </div>
              <div class="sortText">{{ item.title }}</div>
            </div>
          </div>
        </div>


        <div class="sortWrapper" v-if="sortList.length > 0">
          <!-- <div class="sortSwiper" ref="sortSwiper" @scroll="onSortScroll">
            <div class="sortTop sortCenter" v-for="(page, pageIndex) in sortPages" :key="pageIndex">
              <div class="sortItem" v-for="item in page" :key="item.title" @click="toSort(item)">
                <div class="iconImg" :style="{ width: $store.state.festivals == 2 ? '50px' : '' }">
                  <img class="img" :src="item.img" alt="">
                </div>
                <div class="sortText">{{ item.title }}</div>
              </div>
            </div>
          </div>

          <div class="sortPagination" v-if="sortPages.length > 1">
            <span v-for="(page, index) in sortPages" :key="index" class="paginationDot"
              :class="{ active: index === currentSortPage }" @click="goToSortPage(index)"></span>
          </div> -->

          <div class="sortSwiper" ref="sortSwiper" @scroll="onSortScroll">
            <div class="sortTop sortCenter" v-for="(page, pageIndex) in flIndexPages" :key="pageIndex">
              <div class="sortItem" v-for="item in page" :key="item.id" @click="toSortFl(item)">
                <div class="iconImg" :style="{ width: $store.state.festivals == 2 ? '50px' : '' }">
                  <img class="img" :src="item.tbimg" alt="" />
                </div>
                <div class="sortText">{{ item.name }}</div>
              </div>
            </div>
          </div>

          <div class="sortPagination" v-if="flIndexPages.length > 1">
            <span v-for="(page, index) in flIndexPages" :key="index" class="paginationDot"
              :class="{ active: index === currentSortPage }" @click="goToSortPage(index)"></span>
          </div>





        </div>

      </div>
      <!--      甄选-->
      <!-- <div v-if="gonggao" style="margin-top: 5px" @click="toNext('/notification')">
        <van-notice-bar :text="gonggao" left-icon="volume-o" />
      </div> -->

      <!-- gundont -->

      <!-- 222 -->
      <div class="addbg2">


        <!--      限时抢购 @click="HomeFlashSalePage()"addff-->
        <div class="card-header" style="margin-bottom: 0;border-radius: 10px 10px 0 0;">
          <span style="display: flex; align-items: center;">

            <span class="title title1">生活服务 <span style="font-size: 12px;"> | 解锁生活新方式</span></span>
          </span>
          <span class="sub" @click="goToFour()">查看更多 <img src="../assets/idjt.png" style="width: 10px;height: 10px;">
          </span>
        </div>
        <div class="bgfff pd10   mb10" style=" border-radius: 0 0 10px 10px;   background:#E9F3FC;">

          <div class="imageSlider">
            <div class="sliderContainer">
              <div class="sliderItem" v-for="(item, index) in imageList" :key="index">
                <img :src="item.img" @click="goToFour(index, item)" alt="" class="sliderImg">
                <span style="width: 100%;
    text-align: center;
    font-size: 12px;
    display: inline-block; padding-top: 4px;">{{ item.title }}</span>
              </div>
            </div>
          </div>
        </div>

        <!--  -->
        <div class="product-row">
          <!-- 特价好物 -->
          <div class="product-card">
            <div class="card-header" @click="HomeFlashSalePage()">
              <span style="display: flex; align-items: center;">

                <span class="title">特价好物</span>
              </span>
              <span class="sub">热抢中...<img src="../assets/idjt.png" style="width: 10px;height: 10px;"> </span>
            </div>
            <div class="product-list">
              <div class="product-item" v-for="(item, index) in arr1" :key="item.id" @click="goToDetail(item)">
                <img class="product-img" :src="item.img" alt="">
                <div class="tag-row">
                  <span class="name">{{ item.title }}</span>
                </div>
                <div class="price-row">
                  <span class="current"><span style="font-size: 10px;">￥</span>{{ item.sell_price }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- 热卖好物 -->
          <div class="product-card">
            <div class="card-header" @click="JingzaoSuperValue()">
              <span style="display: flex; align-items: center;">

                <span class="title">热卖好物</span>
              </span>
              <span class="sub">门店热销 <img src="../assets/jtlff.png" style="width: 10px;height: 10px;"></span>
            </div>


            <div class="product-list">
              <div class="product-item" v-for="(item, index) in arr2" :key="item.id" @click="goToDetail(item)">
                <img class="product-img" :src="item.img" alt="">
                <div class="tag-row1">
                  <span class="name">{{ item.title }}</span>
                </div>
                <div class="price-row">
                  <span class="current"><span style="font-size: 10px;">￥</span>{{ item.sell_price }}</span>
                </div>
              </div>
            </div>


          </div>
        </div>
      </div>

      <!--  -->
      <!-- ================= 图片 Tab 切换 ================= -->
      <div class="img-tab-section">
        <!-- 顶部图片 Tab -->
        <div class="img-tab-header">
          <div v-for="(tab, index) in imgTabs" :key="index" class="img-tab-item"
            :class="{ active: currentImgTab === index }" @click="currentImgTab = index">
            <img v-if="currentImgTab !== index" :src="tab.icon" class="tab-icon" alt="" />
            <img v-else :src="tab.activeIcon" class="tab-icon active-icon" alt="" />
            <span class="tab-text" :class="{ textActive: currentImgTab === index }">{{ tab.name }}</span>
          </div>
        </div>

        <!-- 下方展示该 Tab 对应的内容 -->
        <div class="tab-content-box" v-if="imgTabs[currentImgTab]">

          <!-- ✅ 1. 文娱会员：一行多个 -->
          <div class="grid-four" v-if="imgTabs[currentImgTab].fourImgs">
            <div class="four-item" v-for="(item, idx) in imgTabs[currentImgTab].fourImgs" :key="idx"
              @click="handleImgTabClick(item)">
              <img :src="item.img" alt="" />
            </div>
          </div>

          <!-- ✅ 2. 左大图 + 右两小图 -->
          <div class="grid-special" v-else>
            <!-- 左侧大图 -->
            <div class="content-left" @click="handleImgTabClick(imgTabs[currentImgTab].main)">
              <img :src="imgTabs[currentImgTab].mainImg" alt="" />
              <div class="img-tag tag-left" v-if="imgTabs[currentImgTab].mainTag">
                {{ imgTabs[currentImgTab].mainTag }}
              </div>
            </div>

            <!-- 右侧两张小图 -->
            <div class="content-right">
              <div class="right-item" @click="handleImgTabClick(imgTabs[currentImgTab].sub1)">
                <img :src="imgTabs[currentImgTab].subImg1" alt="" />
                <div class="img-tag tag-right" v-if="imgTabs[currentImgTab].subTag1">
                  {{ imgTabs[currentImgTab].subTag1 }}
                </div>
              </div>
              <div class="right-item" @click="handleImgTabClick(imgTabs[currentImgTab].sub2)">
                <img :src="imgTabs[currentImgTab].subImg2" alt="" />
                <div class="img-tag tag-right" v-if="imgTabs[currentImgTab].subTag2">
                  {{ imgTabs[currentImgTab].subTag2 }}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      <!-- ================= 新增：多分类聚合板块 ================= -->

      <div class="multiCategorySection">
        <div class="category-block" v-for="(block, index) in multiCategoryData" :key="index">
          <!-- 板块头部 -->
          <div class="block-header" :class="block.type">
            <div class="title-area">
              <span class="title">{{ block.title }}</span>
              <span class="desc">{{ block.desc }}</span>
            </div>
            <div class="more-btn" v-if="block.showMore" @click="Morediancan(index)">
              查看更多 <img src="../assets/8.png" style="width: 14px;height: 14px;" alt="">
            </div>
          </div>

          <!-- ✅ 特殊布局：蛋糕 或 电影频道 (左图 + 右网格) -->
          <div class="block-grid-special" v-if="block.type === 'cake' || block.type === 'movie'">
            <div class="left-banner">
              <img :src="block.banner" alt="" />
            </div>
            <div class="right-grid">
              <div class="grid-item" v-for="(item, idx) in block.list" :key="idx"
                @click="handleMultiCategoryClick(item)">
                <div class="icon-box">
                  <img :src="item.img" alt="" />
                </div>
                <div class="item-name">标题名称{{ item.name }}</div>
              </div>
            </div>
          </div>

          <!-- 普通布局：其它板块 (纯网格) -->
          <div class="block-grid" v-else>
            <div class="grid-item" v-for="(item, idx) in block.list" :key="idx" @click="handleMultiCategoryClick(item)">
              <div class="icon-box">
                <img :src="item.img" alt="" />
              </div>
              <div class="item-name">{{ item.name }}</div>
            </div>
          </div>
        </div>
      </div>
      <!-- ================= 新增结束 ================= -->



      <div>



      </div>

    </div>

    <!--    tab切换-->


    <!--    tab切换 (改为: 由 zoneList 过滤出 id=10,11,12,13 的板块) :class="{ tabbar2: show }"  -->
    <div class="tabbar" ref="topScroll" v-if="currentTabs.length > 1">
      <!-- <div v-if="isLoading" class="isTab" :style="'width:' + currentTabs.length * 90 + 'px;'"></div> -->
      <div class="tabbarBox">
        <div class="tabItem" v-for="(item, index) in currentTabs" :key="item.id" @click="changeTab(item.id, index)">
          <div class="tabTop " :class="{ tabTop2: active == item.id }">{{ item.title }}<span class="lines"></span>
          </div>
        </div>
      </div>
    </div>
    <!--    列表-->
    <!-- 商品瀑布流列表 -->
    <div class="listMax">
      <div v-if="shopList.length === 0 && !loadingflag && !isLoading && page === 1"
        style="flex: 1; display: flex; align-items: center; justify-content: center; color: #999; font-size: 14px; padding-top: 50px;">
        暂无相关商品
      </div>
      <div class="waterfall-container" v-if="shopList.length > 0">

        <!-- 左列 -->
        <div class="waterfall-column">
          <div class="bannerBox" v-if="active == 0 && activityList.length > 0">
            <!-- 如果只有1张图，设置 autoplay 为 0 不轮播；多张图则自动轮播 -->
            <van-swipe :autoplay="activityList.length > 1 ? 3000 : 0" indicator-color="white">
              <van-swipe-item class="bannerImg" v-for="(item, index) in activityList" :key="index"
                @click="handleActivityClick(item)">
                <img class="img" :src="item.img" alt="">
              </van-swipe-item>
            </van-swipe>
          </div>

          <div v-for="(item, index) in leftList" :key="item.id || index" class="shop-item">
            <div class="product-card1" @click="toDetail(item)">
              <div class="product-img-box">
                <img :src="item.img" alt="" class="product-img" v-if="item.img">
                <div class="img-placeholder" v-else>暂无图片</div>
              </div>
              <div class="product-info">
                <div class="product-title">{{ item.title }}</div>
                <span class="platform-tag" v-if="getPlatformName(item.platform, item.jd_type)">
                  {{ getPlatformName(item.platform, item.jd_type) }}

                </span>
                <!-- <div class="product-subtitle" v-if="item.subtitle">{{ item.subtitle }}</div> -->
                <div class="product-price-row">
                  <span class="sell-price">{{ item.sell_price }}</span>
                  <span class="market-price" v-if="item.sell_price < item.market_price">￥{{ item.market_price }}</span>
                </div>
                <!-- <div class="product-sales" v-if="item.sale_num">
                  已售{{ item.sale_num }}
                </div> -->
              </div>
            </div>
          </div>
        </div>

        <!-- 右列 -->
        <div class="waterfall-column">
          <div v-for="(item, index) in rightList" :key="item.id || index" class="shop-item">
            <div class="product-card1" @click="toDetail(item)">
              <div class="product-img-box">
                <img :src="item.img" alt="" class="product-img" v-if="item.img">
                <div class="img-placeholder" v-else>暂无图片</div>
              </div>
              <div class="product-info">
                <div class="product-title">{{ item.title }}</div>
                <span class="platform-tag" v-if="getPlatformName(item.platform, item.jd_type)">
                  {{ getPlatformName(item.platform, item.jd_type) }}

                </span>
                <!-- <div class="product-subtitle" v-if="item.subtitle">{{ item.subtitle }}</div> -->
                <div class="product-price-row">
                  <span class="sell-price">{{ item.sell_price }}</span>
                  <span class="market-price" v-if="item.sell_price < item.market_price">￥{{ item.market_price }}</span>
                </div>
                <!-- <div class="product-sales" v-if="item.sale_num">
                  已售{{ item.sale_num }}
                </div> -->
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-if="isLoading && shopList.length > 0"
        style="text-align: center; padding: 20px 0 40px 0; color: #999; font-size: 13px;">
        加载中...
      </div>

      <!-- ✅ 已全部展示提示 -->
      <div v-if="!hasMore && shopList.length > 0 && !isLoading"
        style="text-align: center; padding: 20px 0 60px 0; color: #999; font-size: 12px;">
        已全部展示
      </div>
      <!-- <loading style="margin-top: 2px" v-if="isLoading"></loading> -->
    </div>


  </div>
</template>
<script>
import City from "@/components/City.vue";
import { getDiancanBrand } from "@/api/diancan";
import { getElemaLoginUrlshangcheng } from "@/api/elemashangcheng";
import { getIndexList } from "@/api/lhcard";
import { brandList, productLists, categoryList, channelList, homeInd, zoneList } from "@/api/lhjdtm";
import { getYonghuiLoginUrl } from "@/api/yonghui";
import { getDingdongLoginUrl, createDingdongOrder, queryDingdongPayStatus } from "@/api/dingdong";
import { getYonghuiZhanfumaLoginUrl } from "@/api/yonghuiZhanfuma";
import { getGuoquanLoginUrl } from "@/api/guoquan";
import { getWumeiLoginUrl } from "@/api/wumei";
import { getDarunfaLoginUrl } from "@/api/darunfa";
import { getHaidilaoLoginUrl } from "@/api/haidilao";
import { getShanmuLoginUrl } from "@/api/shanmu";
import { getZhongshihuaLoginUrl } from "@/api/zhongshihua";
import { getJdJiazhengLoginUrl } from "@/api/jdjiazheng";
import { getJiudianLoginUrl } from "@/api/jiudian";
import { getElemaLoginUrl } from "@/api/elema";
import { getHemaLoginUrl } from "@/api/hema";
import { getDacheLoginUrl } from "@/api/dache";
import { getMaidelongLoginUrl } from "@/api/maidelong";
import { getQuchenshiLoginUrl } from "@/api/quchenshi";
import { getDongfangLoginUrl } from "@/api/dongfang";
import { getPlatformName } from '@/utils/platform'

import { getJuheShangchaoLoginUrl } from "@/api/juheshangchao";
import { getMeituanLoginUrl } from "@/api/meituan";
import { getTuangouLoginUrl } from "@/api/meituantuangou";
import { getXiaoxiangLoginUrl } from "@/api/xiaoxiang";
import { getHemaLoginUrlshangcheng } from "@/api/hemashangcheng";

import { getTuanyouLoginUrl } from "@/api/tuanyou";


import { getClassifyList } from "@/api/classify";

import { getBrandList } from '@/api/lehuicake'

export default {
  name: "IndexView",
  components: {
    City,
  },
  computed: {
    flIndexPages() {
      const pageSize = 10
      const list = Array.isArray(this.flIndex) ? this.flIndex : []
      const pages = []
      for (let i = 0; i < list.length; i += pageSize) {
        pages.push(list.slice(i, i + pageSize))
      }
      return pages.length > 0 ? pages : [[]]
    },
    cssVars() {
      const colors = this.backColor.split(',')
      return {
        '--gradient-top': colors[0]?.trim() || '#FCF1DE',
        '--gradient-bottom': colors[1]?.trim() || '#EFEFEF'
      }
    },
    sortPages() {
      const pageSize = 10
      const pages = []
      for (let i = 0; i < this.sortList.length; i += pageSize) {
        pages.push(this.sortList.slice(i, i + pageSize))
      }
      return pages.length > 0 ? pages : [[]]
    }
  },
  data() {
    return {
      gonggao: '元旦假期发货安排如下：1. 自营实物商品以及礼包覆盖商品2026年12月31日上午10点起陆续停止发货，2027年1月4日起陆续恢复发货;2. 商品元旦期间可正常下单，元旦后陆续发出;3. 生日蛋糕商品不同品牌的停止发货时间不同，具体以实际下单可选日期为准;电子券、直充、点餐可正常下单;',
      currentImgTab: 0, // 默认选中第0个（电影频道）
      imgTabs: [],
      flIndex: [],
      img44: '',
      img55: '',
      img66: '',
      img77: '',


      arr1: '',
      arr3: '',
      arr2: '',
      arr4: '',
      arr5: '',
      arr6: '',
      reqId: 0,
      activityList: [],
      // 新增：多分类聚合板块的数据
      multiCategoryData: [],
      categoryBlocks: [],       // getIndex 的本地生活/在线点餐/便民服务
      brandCategoryBlock: null, // getBrandList 的品牌板块
      dingdongPosition: {
        latitude: "",
        longitude: ""
      },
      isGettingLocation: false,
      imageList: [

      ],
      brandList: [],
      picList1: [],
      picList2: [],
      currentSortPage: 0,
      lastLoadTime: 0,
      searchValue: "",
      bannerList: [],
      classList: [],
      sortList: [],
      backColor: "",

      active: 0,

      shopSwiper: [],
      itemHeight: 0,
      swiperHeight: 0,
      flashSale: [],
      shopList: [],
      leftList: [],
      rightList: [],
      page: 1,
      isScroll: false,
      timer: null,
      isHeight: false,
      isFixed: false,
      kefu: localStorage.getItem("kefu"),
      timeDowm: 1800,
      countdown: "",
      loadingflag: true,
      isLoading: false,
      show: false,
      timer2: null,
      support_farmers: '',
      isTab: false,
      // isShow: true,

      brandPick: '',
      hasLoaded: false,
      zoneData: [],        // 存放 zoneList 返回的全部专区列表
      zoneGoods1: [],      // 存放第一个专区（特价好物）的商品
      zoneGoods2: [],      // 存放第二个专区（热卖好物）的商品

      currentTabs: [],     // 存放过滤后的 Tab (id为 10,11,12,13 的板块)
      zoneTabGoods: {},    // 存放各个板块的商品数据 (按 id 索引)

      hasMore: true,   // ✅ 新增


      currentTabIsJingxuan: true,
      currentShopCateId: 0,

      yanse11: '',
      yanse22: '',
      yanse33: '',
      yanse44: '',
      yanse55: '',
      yanse66: '',
      yanse88: '',
      yanse99: '',

      img31: '',
      img32: '',
      homeFlg: ''
    }
  },
  methods: {
    handleImgTabClick(item) {
      if (!item) return
      const url = item.url
      if (!url || url === '#') return

      // 站内路由
      if (url.startsWith('/')) {
        this.$router.push(url)
        return
      }
      // 外部链接
      window.location.href = url
    },
    buildImgTabs(d) {
      const moduleList = d.module || []
      const filmList = d.film || []
      const performList = d.perform || []
      const memberList = d.member || []
      const cakeList = d.cake || []

      const pickByTitle = (list, title) => (list || []).find(i => i.title === title) || null
      // 统一成 { img, url, title } 结构
      const normalize = (item) => item ? { img: item.img, url: item.url || '', title: item.title } : null

      this.imgTabs = moduleList.map(m => {
        const tab = {
          name: m.title,
          icon: m.img,
          activeIcon: m.img
        }

        if (m.title === '蛋糕甜品') {
          tab.main = normalize(cakeList[0])
          tab.sub1 = normalize(cakeList[1])
          tab.sub2 = normalize(cakeList[2])
          tab.mainImg = cakeList[0] ? cakeList[0].img : ''
          tab.subImg1 = cakeList[1] ? cakeList[1].img : ''
          tab.subImg2 = cakeList[2] ? cakeList[2].img : ''
          // tab.mainTag = cakeList[0] ? cakeList[0].title : ''
          // tab.subTag1 = cakeList[1] ? cakeList[1].title : ''
          // tab.subTag2 = cakeList[2] ? cakeList[2].title : ''
        } else if (m.title === '电影频道') {
          tab.main = normalize(pickByTitle(filmList, '正在热映'))
          tab.sub1 = normalize(pickByTitle(filmList, '即将上映'))
          tab.sub2 = normalize(pickByTitle(filmList, '影城'))
          tab.mainImg = tab.main ? tab.main.img : ''
          tab.subImg1 = tab.sub1 ? tab.sub1.img : ''
          tab.subImg2 = tab.sub2 ? tab.sub2.img : ''
          tab.mainTag = tab.main.title
          tab.subTag1 = tab.sub1.title
          tab.subTag2 = tab.sub2.title
        } else if (m.title === '演出频道') {
          tab.main = normalize(pickByTitle(performList, '必看演出'))
          tab.sub1 = normalize(pickByTitle(performList, '即将演出'))
          tab.sub2 = normalize(pickByTitle(performList, '演出榜单'))
          tab.mainImg = tab.main ? tab.main.img : ''
          tab.subImg1 = tab.sub1 ? tab.sub1.img : ''
          tab.subImg2 = tab.sub2 ? tab.sub2.img : ''
          tab.mainTag = tab.main.title
          tab.subTag1 = tab.sub1.title
          tab.subTag2 = tab.sub2.title
        } else if (m.title === '文娱会员') {
          // ✅ 从 string[] 改成对象数组
          tab.fourImgs = memberList.map(i => ({ img: i.img, url: i.url || '', title: i.title }))
        }

        return tab
      })
    },
    rebuildMultiCategory() {
      const blocks = this.categoryBlocks.slice()
      if (this.brandCategoryBlock) blocks.push(this.brandCategoryBlock)
      this.multiCategoryData = blocks   // 一次性整体重建，不会重复、不怕先后顺序
    },
    brandnews() {
      return getBrandList().then(res => {
        if (res.code == 200 && res.data) {
          const list = (res.data || []).filter(i => i.logo)

          this.brandCategoryBlock = list.length ? {
            type: 'brand',
            title: '随心付',
            desc: '| 蛋糕、饮品、甜品',
            showMore: true,
            list: list.slice(0, 10).map(item => ({
              type: 'brand',          // 给每项打标, 防 id 撞车
              id: item.brand_id,
              brandId: item.brand_id,
              name: item.name,
              img: item.logo           // 模板里叫 img, 接口叫 logo
            }))
          } : null
          this.rebuildMultiCategory()
        }
      }).catch(err => console.error('品牌列表加载失败:', err))
    },
    mors() {
      this.$router.push('/Homefood');
    },
    Morediancan(idx) {
      const block = this.multiCategoryData[idx]

      // 品牌专区排在最后，按 type 判断，不能再用固定下标
      if (block && block.type === 'brand') {
        this.$router.push('/Homefood');
        return;
      }

      // if (idx === 0) {

      //   this.$router.push({ path: "/CakeView" })
      // }


      if (idx === 0) {
        this.$router.push('/StoreNew');
      }
      if (idx === 1) {
        this.$router.push('/Morediancan');
      }
      if (idx === 2) {
        this.$router.push('/ServiceNew');
      }

    },
    // 跳转到点餐品牌首页
    async goToDiancan(brandCode) {
      if (this.isGettingLocation) return;
      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转点餐...',
          forbidClick: true,
          duration: 0
        });

        const res = await getDiancanBrand({ brandCode });

        this.$toast.clear();
        console.log('点餐品牌接口返回:', res);

        // 接口返回 { url, url_token }
        if (res.code === 200 && res.data && res.data.url) {
          window.location.href = res.data.url;
        } else {
          this.$toast.fail(res.msg || '获取跳转链接失败');
        }
      } catch (error) {
        console.error('点餐跳转失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    handleActivityClick(item) {
      console.log('点击了活动图:', item);
      if (item.url) {
        // 如果是站内路由：
        this.$router.push(item.url);
        // 如果是外部链接，请换成：window.location.href = item.link;
      }
    },

    // 跳转到美团小象超市免密登录
    async goToXiaoxiang() {
      if (this.isGettingLocation) return;

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转美团小象超市...',
          forbidClick: true,
          duration: 0
        });

        const res = await getXiaoxiangLoginUrl();

        this.$toast.clear();

        console.log('美团小象超市免密登录接口返回:', res);

        // ✅ 和饿了么、美团外卖、美团到店一样，res.data 本身就是 URL 字符串
        if (res.code === 200 && res.data) {
          const loginUrl = res.data;
          console.log('美团小象超市免密登录URL:', loginUrl);
          window.location.href = loginUrl;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('美团小象超市免密登录失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // 跳转到美团到店(美食团购)免密登录
    async goToTuangou() {
      if (this.isGettingLocation) return;

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转美团到店...',
          forbidClick: true,
          duration: 0
        });

        const res = await getTuangouLoginUrl();

        this.$toast.clear();

        console.log('美团到店免密登录接口返回:', res);

        // ✅ 和饿了么、美团外卖一样，res.data 本身就是 URL 字符串
        if (res.code === 200 && res.data) {
          const loginUrl = res.data;
          console.log('美团到店免密登录URL:', loginUrl);
          window.location.href = loginUrl;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('美团到店免密登录失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // 跳转到美团外卖免密登录
    async goToMeituan() {
      if (this.isGettingLocation) return;

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转美团外卖...',
          forbidClick: true,
          duration: 0
        });

        const res = await getMeituanLoginUrl();

        this.$toast.clear();

        console.log('美团外卖免密登录接口返回:', res);

        // ✅ 和饿了么一样，res.data 本身就是 URL 字符串
        if (res.code === 200 && res.data) {
          const loginUrl = res.data;
          console.log('美团外卖免密登录URL:', loginUrl);
          window.location.href = loginUrl;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('美团外卖免密登录失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // 跳转到饿了么(开票版)免密登录
    async goToElemaLoginshangcheng() {
      if (this.isGettingLocation) return;

      this.isGettingLocation = true;

      try {
        // 1. 提示获取位置
        this.$toast.loading({
          message: '正在获取位置...',
          forbidClick: true,
          duration: 0
        });

        // 2. 拿经纬度
        const position = await this.getCurrentPosition();
        console.log('饿了么获取到的位置:', position);

        // 3. 更新提示
        this.$toast.loading({
          message: '正在跳转饿了么...',
          forbidClick: true,
          duration: 0
        });

        // 4. 传经纬度调接口
        const res = await getElemaLoginUrlshangcheng({
          latitude: position.latitude,
          longitude: position.longitude
        });

        this.$toast.clear();

        console.log('饿了么免密登录接口返回:', res);

        // ✅ 饿了么特殊：res.data 本身就是 URL 字符串
        if (res.code === 200 && res.data) {
          const loginUrl = res.data;
          console.log('饿了么免密登录URL:', loginUrl);
          window.location.href = loginUrl;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('饿了么免密登录失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // 跳转到聚合商超免密登录
    async goToJuheShangchao() {
      // 防止重复点击
      if (this.isGettingLocation) return;

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转聚合商超...',
          forbidClick: true,
          duration: 0
        });

        const res = await getJuheShangchaoLoginUrl();

        this.$toast.clear();

        console.log('聚合商超免密登录接口返回:', res);

        // ✅ 注意：返回的是 data.jdUrl
        if (res.code === 200 && res.data && res.data.jdUrl) {
          const jdUrl = res.data.jdUrl;
          console.log('聚合商超免密登录URL:', jdUrl);

          // 跳转到聚合商超
          window.location.href = jdUrl;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('聚合商超免密登录失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // 跳转到盒马免密登录
    async goToHemashangcheng() {
      if (this.isGettingLocation) return;

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转盒马商城...',
          forbidClick: true,
          duration: 0
        });

        const res = await getHemaLoginUrlshangcheng();

        this.$toast.clear();

        console.log('盒马商城免密登录接口返回:', res);

        // ✅ 商城返回的是 data.data
        if (res.code === 200 && res.data && res.data.data) {
          const loginUrl = res.data.data;
          console.log('盒马商城免密登录URL:', loginUrl);
          window.location.href = loginUrl;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('盒马商城免密登录失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // 跳转到东方甄选
    async goToDongfang() {
      if (this.isGettingLocation) return;

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转东方甄选...',
          forbidClick: true,
          duration: 0
        });

        const res = await getDongfangLoginUrl();

        this.$toast.clear();

        console.log('东方甄选响应:', res);

        if (res.code === 200 && res.data && res.data.h5Url) {
          const h5Url = res.data.h5Url;
          console.log('东方甄选H5URL:', h5Url);

          // 跳转到东方甄选
          window.location.href = h5Url;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('东方甄选跳转失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // 跳转到麦德龙
    async goToMaidelong() {
      if (this.isGettingLocation) return;
      this.isGettingLocation = true;
      try {
        this.$toast.loading({
          message: '正在跳转麦德龙...',
          forbidClick: true,
          duration: 0
        });
        const res = await getMaidelongLoginUrl();
        this.$toast.clear();
        console.log('麦德龙免密登录接口返回:', res);
        if (res.code === 200 && res.data && res.data.h5Url) {
          window.location.href = res.data.h5Url;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('麦德龙免密登录失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },

    // 跳转到屈臣氏
    async goToQuchenshi() {
      if (this.isGettingLocation) return;
      this.isGettingLocation = true;
      try {
        this.$toast.loading({
          message: '正在跳转屈臣氏...',
          forbidClick: true,
          duration: 0
        });
        const res = await getQuchenshiLoginUrl();
        this.$toast.clear();
        console.log('屈臣氏免密登录接口返回:', res);
        if (res.code === 200 && res.data && res.data.h5Url) {
          window.location.href = res.data.h5Url;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('屈臣氏免密登录失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // 跳转到盒马
    async goToHema() {
      if (this.isGettingLocation) return;

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转盒马...',
          forbidClick: true,
          duration: 0
        });

        const res = await getHemaLoginUrl();

        this.$toast.clear();

        console.log('盒马免密登录接口返回:', res);

        if (res.code === 200 && res.data && res.data.h5Url) {
          const h5Url = res.data.h5Url;
          console.log('盒马H5URL:', h5Url);

          window.location.href = h5Url;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('盒马免密登录失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // 跳转到特惠打车
    async goToDache() {
      if (this.isGettingLocation) return;

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转打车...',
          forbidClick: true,
          duration: 0
        });

        const res = await getDacheLoginUrl();

        this.$toast.clear();

        console.log('打车免密登录接口返回:', res);

        if (res.code === 200 && res.data && res.data.h5Url) {
          const h5Url = res.data.h5Url;
          console.log('打车H5URL:', h5Url);

          window.location.href = h5Url;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('打车免密登录失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // 跳转到饿了么免密登录
    async goToElemaLogin() {
      if (this.isGettingLocation) {
        return;
      }

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转饿了么...',
          forbidClick: true,
          duration: 0
        });

        // 调用饿了么免密登录接口（无需参数）
        const res = await getElemaLoginUrl();

        this.$toast.clear();

        console.log('饿了么免密登录接口返回:', res);

        if (res.code === 200 && res.data && res.data.data) {
          const loginUrl = res.data.data;
          console.log('饿了么免密登录URL:', loginUrl);

          // 跳转到饿了么
          window.location.href = loginUrl;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('饿了么免密登录失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // 跳转到酒店
    async goToJiudian() {
      if (this.isGettingLocation) return;

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转酒店...',
          forbidClick: true,
          duration: 0
        });

        // 调用酒店免密登录接口（无需参数）
        const res = await getJiudianLoginUrl();

        this.$toast.clear();

        console.log('酒店免密登录接口返回:', res);

        if (res.code === 200 && res.data && res.data.h5Url) {
          const h5Url = res.data.h5Url;
          console.log('酒店H5URL:', h5Url);

          // 跳转到酒店
          window.location.href = h5Url;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('酒店免密登录失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // 跳转到京东家政
    async goToJdJiazheng() {
      if (this.isGettingLocation) return;

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转京东家政...',
          forbidClick: true,
          duration: 0
        });

        // 调用京东家政免密登录接口（无需参数）
        const res = await getJdJiazhengLoginUrl();

        this.$toast.clear();

        console.log('京东家政免密登录接口返回:', res);

        if (res.code === 200 && res.data && res.data.h5Url) {
          const h5Url = res.data.h5Url;
          console.log('京东家政H5URL:', h5Url);

          // 跳转到京东家政
          window.location.href = h5Url;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('京东家政免密登录失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // 跳转到山姆
    async goToShanmu() {
      if (this.isGettingLocation) return;

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转山姆...',
          forbidClick: true,
          duration: 0
        });

        const res = await getShanmuLoginUrl();

        this.$toast.clear();

        console.log('山姆响应:', res);

        if (res.code === 200 && res.data && res.data.h5Url) {
          const h5Url = res.data.h5Url;
          console.log('山姆H5URL:', h5Url);

          // 跳转到山姆
          window.location.href = h5Url;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('山姆跳转失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },

    // 跳转到海底捞
    async goToHaidilao() {
      if (this.isGettingLocation) return;

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转海底捞...',
          forbidClick: true,
          duration: 0
        });

        const res = await getHaidilaoLoginUrl();

        this.$toast.clear();

        console.log('海底捞响应:', res);

        if (res.code === 200 && res.data && res.data.h5Url) {
          const h5Url = res.data.h5Url;
          console.log('海底捞H5URL:', h5Url);

          // 跳转到海底捞
          window.location.href = h5Url;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('海底捞跳转失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },

    // 跳转到叮咚买菜免密登录
    async goToDingdongLogin() {
      // 防止重复点击
      if (this.isGettingLocation) {
        return;
      }

      this.isGettingLocation = true;

      try {
        // 显示加载提示
        this.$toast.loading({
          message: '正在获取位置...',
          forbidClick: true,
          duration: 0
        });

        // 获取当前位置
        const position = await this.getCurrentPosition();

        console.log('获取到的位置:', position);

        // 更新加载提示
        this.$toast.loading({
          message: '正在跳转叮咚买菜...',
          forbidClick: true,
          duration: 0
        });

        // 调用免密登录接口
        const res = await getDingdongLoginUrl({
          latitude: position.latitude,
          longitude: position.longitude
        });

        // 关闭加载提示
        this.$toast.clear();

        console.log('免密登录接口返回:', res);

        if (res.code === 200 && res.data && res.data.data) {
          // 获取免密登录URL
          const loginUrl = res.data.data;
          console.log('免密登录URL:', loginUrl);

          // 跳转到叮咚买菜
          window.location.href = loginUrl;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('免密登录失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },

    // 获取当前位置

    // 创建叮咚订单
    async createDingdongOrder(orderData) {
      try {
        const res = await createDingdongOrder(orderData);

        if (res.code === 200 && res.success) {
          // 订单创建成功
          const { cashierUrl, thirdOrderNo } = res.data;

          // 跳转到收银台
          if (cashierUrl) {
            window.location.href = cashierUrl;
          }

          return res.data;
        } else {
          this.$toast.fail('创建订单失败');
          return null;
        }
      } catch (error) {
        console.error('创建订单失败:', error);
        this.$toast.fail('创建订单失败');
        return null;
      }
    },

    // 查询支付状态
    async queryPayStatus(orderNo, tradeNo) {
      try {
        const res = await queryDingdongPayStatus({
          orderNo: orderNo,
          tradeNo: tradeNo
        });

        if (res.code === 200) {
          return res.data;
        } else {
          return null;
        }
      } catch (error) {
        console.error('查询支付状态失败:', error);
        return null;
      }
    },

    // 跳转到物美展码付
    async goToWumei() {
      if (this.isGettingLocation) return;

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转物美展码付...',
          forbidClick: true,
          duration: 0
        });

        const res = await getWumeiLoginUrl();

        this.$toast.clear();

        console.log('物美展码付响应:', res);

        if (res.code === 200 && res.data && res.data.h5Url) {
          const h5Url = res.data.h5Url;
          console.log('物美展码付H5URL:', h5Url);

          // 跳转到物美展码付
          window.location.href = h5Url;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('物美展码付跳转失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // 跳转到锅圈
    async goToGuoquan() {
      if (this.isGettingLocation) return;

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转锅圈...',
          forbidClick: true,
          duration: 0
        });

        const res = await getGuoquanLoginUrl();

        this.$toast.clear();

        console.log('锅圈响应:', res);

        if (res.code === 200 && res.data && res.data.h5Url) {
          const h5Url = res.data.h5Url;
          console.log('锅圈H5URL:', h5Url);

          // 跳转到锅圈
          window.location.href = h5Url;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('锅圈跳转失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // 跳转到永辉展码付
    async goToYonghuiZhanfuma() {
      if (this.isGettingLocation) return;

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转永辉展码付...',
          forbidClick: true,
          duration: 0
        });

        const res = await getYonghuiZhanfumaLoginUrl();

        this.$toast.clear();

        console.log('永辉展码付响应:', res);

        if (res.code === 200 && res.data && res.data.h5Url) {
          const h5Url = res.data.h5Url;
          console.log('永辉展码付H5URL:', h5Url);

          // 跳转到永辉展码付
          window.location.href = h5Url;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('永辉展码付跳转失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // 跳转到大润发
    async goToDarunfa() {
      if (this.isGettingLocation) return;

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转大润发...',
          forbidClick: true,
          duration: 0
        });

        const res = await getDarunfaLoginUrl();

        this.$toast.clear();

        console.log('大润发响应:', res);

        if (res.code === 200 && res.data && res.data.h5Url) {
          const h5Url = res.data.h5Url;
          console.log('大润发H5URL:', h5Url);

          // 跳转到大润发
          window.location.href = h5Url;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('大润发跳转失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // 跳转到中石油
    async goToZhongshihua() {
      if (this.isGettingLocation) return;

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转中石油...',
          forbidClick: true,
          duration: 0
        });

        const res = await getZhongshihuaLoginUrl();

        this.$toast.clear();

        console.log('中石油响应:', res);

        if (res.code === 200 && res.data && res.data.h5Url) {
          const h5Url = res.data.h5Url;
          console.log('中石油H5URL:', h5Url);

          // 跳转到中石油
          window.location.href = h5Url;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('中石油跳转失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // goToDetail(item) {
    //   this.$goDetail(item);

    // },
    goToDetail(item) {
      this.$goDetail(item, {
        extraQuery: { homeFlg: 1 }
      });
    },
    // 跳转到永辉彩食鲜免密登录
    async goToYonghuiLogin() {
      if (this.isGettingLocation) {
        return;
      }

      this.isGettingLocation = true;

      try {
        this.$toast.loading({
          message: '正在跳转永辉彩食鲜...',
          forbidClick: true,
          duration: 0
        });

        // 调用永辉免密登录接口（无需参数）
        const res = await getYonghuiLoginUrl();

        this.$toast.clear();

        console.log('永辉免密登录接口返回:', res);

        if (res.code === 200 && res.data && res.data.data) {
          const loginUrl = res.data.data;
          console.log('永辉免密登录URL:', loginUrl);

          // 跳转到永辉彩食鲜
          window.location.href = loginUrl;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('永辉免密登录失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    // 获取分类列表
    IndexchannelList() {
      channelList().then(res => {
        if (res.code == 200) {

          let tubiaoData = res.data || [];

          tubiaoData.sort((a, b) => {
            return (a.sort || 0) - (b.sort || 0)
          })

          this.classList = tubiaoData.slice(1, 6)  // 前8个作为主分类

        }
      })
    },
    indexFourImg() {
      homeInd().then(res => {
        if (res.code == 200) {

          this.imageList = res.data.activity

        }
      })
    },
    zoneListIndex8() {
      zoneList({ pid: 0 }).then(res => {
        if (res.code == 200) {

          this.activityList = res.data.list.filter(item => item.id === 60);

          const datas = res.data.list.filter(item => item.id === 44);
          const datas1 = res.data.list.filter(item => item.id === 45);
          const datas2 = res.data.list.filter(item => item.id === 46);
          const datas6 = res.data.list.filter(item => item.id === 65);
          this.img44 = datas[0].banner;

          this.yanse11 = datas[0].yanse1;
          this.yanse22 = datas[0].yanse2;

          this.img55 = datas1[0].banner;

          this.yanse33 = datas1[0].yanse1;
          this.yanse44 = datas1[0].yanse2;

          this.img66 = datas2[0].banner;

          this.yanse55 = datas2[0].yanse1;
          this.yanse66 = datas2[0].yanse2;

          this.img77 = datas6[0].banner;

          this.yanse88 = datas6[0].yanse1;
          this.yanse99 = datas6[0].yanse2;


          const datas3 = res.data.list.filter(item => item.id === 31);

          const datas4 = res.data.list.filter(item => item.id === 32);

          this.img31 = datas3[0].banner;
          this.img32 = datas4[0].banner;



        }
      });
    },
    zoneListIndex1() {
      zoneList({ pid: 31 }).then(res => {
        if (res.code == 200) {
          this.arr1 = res.data.list[0].goods.slice(0, 2) || [];

        }
      });
    },
    zoneListIndex2() {
      zoneList({ pid: 32 }).then(res => {
        if (res.code == 200) {
          this.arr2 = res.data.list[0].goods.slice(0, 2) || [];

        }
      });
    },
    zoneListIndex3() {
      zoneList({ pid: 44 }).then(res => {
        if (res.code == 200) {
          this.arr3 = res.data.list || [];

        }
      });
    },
    zoneListIndex4() {
      zoneList({ pid: 45 }).then(res => {
        if (res.code == 200) {
          this.arr4 = res.data.list || [];

        }
      });
    },
    zoneListIndex5() {
      zoneList({ pid: 46 }).then(res => {
        if (res.code == 200) {
          this.arr5 = res.data.list || [];

        }
      });
    },
    zoneListIndex6() {
      zoneList({ pid: 47 }).then(res => {
        if (res.code == 200) {
          this.arr6 = res.data.list || [];

        }
      });
    },
    getCategoryTabs() {
      getClassifyList({          // ✅ 改成 getClassifyList
        page: 1,
        limit: 100,
        per_page: 100,
        pid: 0,
        with_children: 1
      }).then(res => {
        console.log('[getClassifyList 返回]', res);

        const list = res?.data?.data || res?.data?.list || [];
        if (res.code == 200 && list.length > 0) {
          const tabList = list
            .filter(item => Number(item.rxtuij) === 1)
            .sort((a, b) => (Number(b.px) || 0) - (Number(a.px) || 0));

          const jingxuanTab = {
            id: 0,
            title: '精选推荐',
            isJingxuanTab: true,
            shopCateId: 0,
            children: []
          };

          const otherTabs = tabList.map(item => ({
            id: item.id,
            title: item.name,
            isJingxuanTab: false,
            shopCateId: item.id,
            children: item.children || []
          }));

          this.currentTabs = [jingxuanTab, ...otherTabs];
          this.initDefaultTab();
        } else {
          this.buildTabsFromZone();
        }
      }).catch(err => {
        console.error('getClassifyList 失败，回退 zoneList:', err);
        this.buildTabsFromZone();
      });
    },

    // ✅ 回退：用 zoneList 10~13
    buildTabsFromZone() {
      if (!this.zoneData || this.zoneData.length === 0) return;
      const targetIds = [10, 11, 12, 13];
      this.currentTabs = this.zoneData
        .filter(item => targetIds.includes(item.id))
        .map((item, idx) => ({
          id: item.id,
          title: item.title,
          isJingxuanTab: idx === 0,
          shopCateId: item.shop_cate_id || item.cate_id || 0
        }));
      this.initDefaultTab();
    },

    // ✅ 初始化默认 Tab + 首次拉商品
    initDefaultTab() {
      if (this.currentTabs.length === 0) return;
      const defaultTab = this.currentTabs[0];
      this.active = defaultTab.id;
      this.currentTabIsJingxuan = defaultTab.isJingxuanTab;
      this.currentShopCateId = defaultTab.shopCateId || defaultTab.id || 0;
      this.page = 1;
      this.hasMore = true;
      this.isScroll = false;
      this.getGoodPickByCategory(this.currentShopCateId, 1, this.currentTabIsJingxuan);
    },
    IndexcategoryList() {
      categoryList({
        page: 1,
        per_page: 100 // 强行告诉后端，我全都要
      }).then(res => {
        if (res.code == 200) {
          let rawData = res.data;

          // 1. 打印看看，看看到底是 10 条还是 30 条
          console.log('第一层 data:', rawData);

          let finalList = [];

          // 2. 解析真实数组所在的位置
          if (Array.isArray(rawData.data)) {
            // 情况A：axios 拦截器扒了一层皮，真实数组在 res.data.data
            finalList = rawData.data;
          } else if (rawData && Array.isArray(rawData.list)) {
            // 情况B：真实数组叫 list
            finalList = rawData.list;
          } else if (Array.isArray(rawData)) {
            // 情况C：直接就是数组
            finalList = rawData;
          }

          console.log('解析出来的数组长度:', finalList.length);

          // 3. 如果确实只有 10 条，说明后端接口有猫腻，直接用循环发请求把 3 页全拿回来
          if (finalList.length === 10 && rawData.total > 10) {
            console.warn('后端接口强制分页，开始拉取全部页面数据...');

            // 计算总页数
            const totalPages = Math.ceil(rawData.total / 10);
            const requests = [];

            // 从第 1 页请求到最后一页
            for (let i = 1; i <= totalPages; i++) {
              requests.push(categoryList({ page: i, per_page: 10 }));
            }

            // 批量请求，合并结果
            Promise.all(requests).then(results => {
              let allList = [];
              results.forEach(r => {
                if (r.code == 200 && r.data && Array.isArray(r.data.data)) {
                  allList = allList.concat(r.data.data);
                }
              });

              // this.flIndex = allList;
              this.flIndex = allList.filter(item => Number(item.tuij) === 1);
              console.log('==== 强行拉取后，flIndex 总长度 ====:', this.flIndex.length);
            });
          } else {
            // 如果已经有 30 条了，直接赋值
            this.flIndex = finalList;
            console.log('==== 直接赋值成功，长度 ====:', this.flIndex.length);
          }
        }
      });
    },
    // 跳转到商品详情
    toDetail(item) {
      // this.$goDetail(item);
      this.$goDetail(item, {
        extraQuery: { homeFlg: 1 }
      });
    },

    splitShopList(list) {
      this.leftList = []
      this.rightList = []

      if (!Array.isArray(list) || list.length === 0) return

      let leftHeight = 0
      let rightHeight = 0

      // 如果左侧有活动图(Banner)，给左侧一个初始高度权重，防止左侧过长
      // 如果当时没有显示Banner，这段逻辑也不会报错
      if (this.active == 0 && this.activityList.length > 0) {
        leftHeight = 200 // 假设Banner高度占据约200的权重
      }

      list.forEach((item) => {
        // 估算每个商品卡片的高度权重 (图片方形+文字，约260左右)
        const itemWeight = 260

        // 核心逻辑：谁短，下一个商品就给谁
        if (leftHeight <= rightHeight) {
          this.leftList.push(item)
          leftHeight += itemWeight
        } else {
          this.rightList.push(item)
          rightHeight += itemWeight
        }
      })
    },
    onSortScroll(e) {
      const scrollLeft = e.target.scrollLeft
      const pageWidth = e.target.offsetWidth
      const pageIndex = Math.round(scrollLeft / pageWidth)
      this.currentSortPage = pageIndex
    },
    goToFour(index, item) {


      sessionStorage.setItem('fromClassification', 'true');
      this.$router.push({
        path: "/productList",
        query: { shop_cate_id: 18, t: Date.now() } // query 里现在是 shop_cate_id
      });


      return false
      console.log(item)

      let pid = '';
      let ys1 = '';
      let ys2 = '';
      let imgs = '';

      // 根据你轮播图的索引，对应不同的专区 ID
      if (index === 1) {

        pid = 44;
        imgs = this.img44;
        ys1 = this.yanse11
        ys2 = this.yanse22

      } else if (index === 2) {
        ys1 = this.yanse33
        ys2 = this.yanse44

        pid = 45;
        imgs = this.img55;

      } else if (index === 3) {
        pid = 46;
        imgs = this.img66;
        ys1 = this.yanse55
        ys2 = this.yanse66



      } else if (index === 0) {

        pid = 65;
        imgs = this.img77;
        ys1 = this.yanse88
        ys2 = this.yanse99
        // this.$router.push('/activityList')

      }

      // 如果传过来的不是索引，而是具体的 item 对象（请检查你模板里是不是 @click="goToFour(item)"）
      // 如果是对象，你要改成 pid = item.id;

      if (pid) {
        this.$router.push({ path: 'HomeActives', query: { pid: pid, banners: imgs, bg1: ys1, bg2: ys2 } });
      }
    },
    goToSortPage(index) {
      this.currentSortPage = index
      const sortSwiper = this.$refs.sortSwiper
      if (sortSwiper) {
        sortSwiper.scrollLeft = index * sortSwiper.offsetWidth
      }
    },

    async initPageData() {
      if (this.hasLoaded) return
      this.hasLoaded = true

      console.log('开始初始化数据...')

      try {
        await this.getIndex()
        console.log('getIndex 完成')


      } catch (error) {
        console.error('数据加载失败:', error)
      }
    },



    toBanner(item) {
      console.log(item)
    },

    toSortFl(item) {
      this.$router.push({
        path: "/productList",
        query: {

          shop_cate_id: item.id,

          t: Date.now()
        }
      });
    },
    toSort(item) {
      //   alert(item.id)
      // return false
      if (item.id == 10) {//xiaoxiang
        this.goToXiaoxiang();
        return;
      }
      if (item.id == 6) {//meituan
        this.goToMeituan();
        return;
      }
      if (item.id == 11) {//meituan daodian tuangou
        this.goToTuangou();
        return;
      }
      if (item.id == 80) {
        this.goToJuheShangchao();
        return;
      }
      if (item.id == 7) {
        this.goToElemaLoginshangcheng();
        return;
      }

      if (item.id == 15) {
        this.$router.push({
          path: "/TuhuZone",

        });
        return;
      }
      if (item.id == 78) {
        this.$router.push({
          path: "/FlowerZone",

        });
        return;
      }

      if (item.id == 26) {
        this.goToMaidelong();
        return;
      }
      if (item.id == 27) {
        this.goToQuchenshi();
        return;
      }




      if (item.id == 71) {
        this.goToDache();
        return;
      }
      if (item.id == 13) {
        // this.goToHemashangcheng();
        this.$router.push({ path: "/HemaFresh" })
        return;
      }
      if (item.id == 80) {
        this.goToJuheShangchao();
        return;
      }
      // 酒店
      if (item.id == 7) {
        this.goToElemaLogin();
        return;
      }
      // 酒店
      if (item.id == 74) {
        this.goToJiudian();
        return;
      }


      console.log(item)
      if (item.id == 73) {
        this.goToJdJiazheng();
        return;
      }

      if (item.id == 45) {
        this.goToShanmu();
        return;
      }
      if (item.id == 46) {
        this.goToZhongshihua();
        return;
      }
      if (item.id == 22) {
        //永辉的展码付
        this.goToYonghuiZhanfuma();
        return;
      }
      if (item.id == 23) {
        this.goToHaidilao();
        return;
      }
      if (item.id == 21) {
        //锅圈的展码付
        this.goToGuoquan();
        return;
      }
      if (item.id == 24) {
        this.goToWumei();
        return;
      }

      if (item.id == 25) {

        this.goToDarunfa();
        return;
      }

      if (item.id == 8) {
        this.goToDingdongLogin();
        return;
      }
      if (item.id == 14) {
        this.goToYonghuiLogin();
        return;
      }
      const url = item.url;
      const externalPaths = ['/cake/']
      if (externalPaths.some(path => url.startsWith(path))) {
        window.location.href = url
        return
      }
      if (url.includes('#')) {
        this.$router.push(url.split('#')[1])
        return
      }
      this.$router.push(url)
    },

    JingzaoSuperValue() {
      this.$router.push({ path: '/HomeHot', query: { img: this.img32 } });
    },

    toClass(item, index) {
      console.log(item)
      console.log('点击分类', item.title, 'index=', index, 'ixd=', index + 1)   // ← 加这行
      const ixd = index + 1;
      if (item.id == 1) this.$router.push({ path: "/FoodDelivery", query: { id: item.id } })
      if (item.id == 4) this.$router.push({ path: "/ApplianceChannel", query: { id: item.id } })
      if (item.id == 8) this.$router.push({ path: "/DrinkZone", query: { id: item.id } })
      if (item.id == 3) this.$router.push({ path: "/BeautyZone", query: { id: item.id } })
      if (item.id == 2) this.$router.push({ path: "/TissueZone", query: { id: item.id } })
      if (item.id == 5) this.$router.push({ path: "/SnackZone", query: { id: item.id } })
      if (item.id == 9) this.$router.push({ path: "/filmindex" })   // ← 加这行
      if (item.id == 10) this.$router.push({ path: "/yanchuIndex" })   // ← 加这行
      if (item.id == 7) this.$router.push({ path: "/CakeView" })   // dangao
    },

    toCustomer() {
      window.location.href = this.kefu
    },

    getGoodPickByCategory(shopCateId, page = 1, isJingxuanTab = true) {
      const currentReqId = ++this.reqId;

      // ✅ 请求开始，开启底部 loading（防止重复上拉）
      this.isLoading = true;

      const params = {
        shop_cate_id: shopCateId || 0,
        platform: 0,
        page,
        pagesize: 10,
      };
      if (isJingxuanTab) {
        params.jingxuan = 1;
      } else {
        params.hot = 1;
      }

      productLists(params).then(res => {
        // ✅ 丢弃过期请求
        if (currentReqId !== this.reqId) {
          return;
        }

        this.loadingflag = false;
        this.isLoading = false;

        if (res.code == 200) {
          let productData = []
          if (res.data && Array.isArray(res.data)) {
            productData = res.data
          } else if (res.data && res.data.data && Array.isArray(res.data.data)) {
            productData = res.data.data
          } else if (res.data && res.data.product_list && Array.isArray(res.data.product_list)) {
            productData = res.data.product_list
          } else if (res.data && res.data.list && Array.isArray(res.data.list)) {
            productData = res.data.list
          }

          // ✅ 关键修复 1：处理为空的情况
          if (productData.length === 0) {
            this.hasMore = false;
            this.isScroll = true;
            // ⚠️ 只有在请求第一页返回为空时，才清空页面显示“暂无商品”
            // 如果是上拉加载（page > 1）返回空，千万不要清空已有数据！
            if (page === 1) {
              this.shopList = [];
              this.leftList = [];
              this.rightList = [];
            }
            return;
          }

          // ✅ 返回数据小于 10 条，说明是最后一页了
          if (productData.length < 10) {
            this.hasMore = false;
          }

          // ✅ 关键修复 2：如果是第一页，才清空旧数据
          if (page === 1) {
            this.shopList = [];
            this.leftList = [];
            this.rightList = [];
          }

          // ✅ 追加数据
          productData.forEach(item => {
            this.shopList.push(item);
          })

          this.splitShopList(this.shopList)
        }
      }).catch(error => {
        this.loadingflag = false;
        this.isLoading = false;
        console.error('获取商品失败:', error)
      })
    },

    changeTab(id, index) {
      this.loadingflag = false
      this.isScroll = false
      this.hasMore = true
      this.page = 1         // ✅ 切 Tab 重置为 1
      this.active = id

      // ✅ 瞬间清空旧数据
      this.shopList = []
      this.leftList = []
      this.rightList = []

      const tab = this.currentTabs.find(t => t.id === id)
      this.currentTabIsJingxuan = tab ? tab.isJingxuanTab : false
      this.currentShopCateId = tab ? (tab.shopCateId || tab.id || 0) : 0

      this.getGoodPickByCategory(this.currentShopCateId, 1, this.currentTabIsJingxuan)
    },

    toNext(path) {
      this.$router.push(path)
    },
    schengWeb1(item) {
      console.log(item)
      if (item.id == 40) {
        this.goToMaidelong();
        return;
      }
      if (item.id == 44) {
        this.goToQuchenshi();
        return;
      }
      if (item.id == 79) {
        this.goToDongfang();
        return;
      }

      if (item.id == 77) {
        this.goToZhongshihua();
        return;
      }
      if (item.id == 76) {
        this.goToHema();
        return;
      }
      if (item.id == 70) {
        this.goToDache();
        return;
      }
      // 酒店
      if (item.id == 75) {
        this.goToJiudian();
        return;
      }
      // 京东家政
      if (item.id == 69) {
        this.goToJdJiazheng();
        return;
      }
      console.log(item)
      if (item.id == 45) {
        this.goToShanmu();
        return;
      }
      if (item.id == 46) {
        this.goToZhongshihua();
        return;
      }
      if (item.id == 22) {
        //永辉的展码付
        this.goToYonghuiZhanfuma();
        return;
      }
      if (item.id == 41) {
        this.goToHaidilao();
        return;
      }
      if (item.id == 37) {
        //锅圈的展码付
        this.goToGuoquan();
        return;
      }
      if (item.id == 36) {
        this.goToWumei();
        return;
      }

      if (item.id == 38) {

        this.goToDarunfa();
        return;
      }

      if (item.id == 8) {
        this.goToDingdongLogin();
        return;
      }
      if (item.id == 39) {//yonghui
        this.goToYonghuiLogin();
        return;
      }


    },
    schengWeb(items) {
      console.log(items)
      if (items.id == 16) {
        this.goToXiaoxiang();
        return;
      }
      if (items.id == 17) {
        // this.$router.push({ path: "/HemaFresh" })// 和马
        this.goToHemashangcheng();
        return;
      }

      if (items.id == 18) {
        this.goToYonghuiLogin();
        return;
      }
      if (items.id == 19) {
        this.goToDingdongLogin();
        return;
      }
    },
    BrandSeasonPage() {
      this.$router.push('/BrandSeasonPage');
    },

    HomeFlashSalePage() {
      this.$router.push({ path: '/HomeFlashSalePage', query: { img: this.img31 } });
    },

    onChange(index) {
      if (this.bannerList[index] && this.bannerList[index].yanse1) {
        this.backColor = this.bannerList[index].yanse1 + ',' + this.bannerList[index].yanse2
      }
    },

    brandLists() {
      brandList({ platform: 3 }).then(res => {
        console.log('分类数据:', res);
        if (res.code == 200) {
          // 处理品牌数据
        }
      })
    },

    getIndex() {
      return getIndexList().then(res => {
        if (res.code != 200) return
        const d = res.data
        this.buildImgTabs(d)

        // banner
        this.bannerList = d.banner || []
        if (this.bannerList.length > 0 && this.bannerList[0].yanse1) {
          this.backColor = this.bannerList[0].yanse1 + ',' + this.bannerList[0].yanse2
        }

        // 图标下半部分（第 9 条起）
        this.sortList = (d.tubiao || []).slice(8, 100)

        // 品牌推荐 + 展付码滚动（原 online / zhanuma 已没了，改用真实字段）
        this.brandList = (d.tubiao || []).slice(0, 4)
        const life = d.life || []
        const lifePid3 = life.filter(i => Number(i.pid) === 3)
        this.picList1 = lifePid3.slice(0, 6)
        this.picList2 = lifePid3.slice(6, 20)

        // ===== 多分类板块（4 个，合并版）=====
        const diancan = d.diancan || []
        const toItem = (i) => ({ id: i.id, name: i.title, img: i.img, url: i.url, pid: i.pid })

        const blocks = []

        // const cakeList = [
        //   { id: 1, name: '味多美', img: 'https://image.bjyxfl.com/upload/syclass/20261103/2026110317234100086701.png' },
        //   { id: 2, name: '巴黎贝甜', img: 'https://image.bjyxfl.com/upload/syclass/20261103/2026110317234100086701.png' },
        //   { id: 3, name: 'DQ', img: 'https://image.bjyxfl.com/upload/syclass/20261103/2026110317234100086701.png' },
        //   { id: 4, name: '元祖食品', img: 'https://image.bjyxfl.com/upload/syclass/20261103/2026110317234100086701.png' },
        //   { id: 5, name: '百果园', img: 'https://image.bjyxfl.com/upload/syclass/20261103/2026110317234100086701.png' },
        //   { id: 6, name: '爷爷不泡茶', img: 'https://image.bjyxfl.com/upload/syclass/20261103/2026110317234100086701.png' }
        // ]

        // if (cakeList.length) {
        //   blocks.push({
        //     type: 'cake',
        //     title: '生日蛋糕',
        //     desc: '| 蛋糕、饮品、甜品',
        //     showMore: true,
        //     banner: 'http://lh.bjyxfl.com/webIndex/imgs/dg4.png', // 替换为你截图里的左侧大图
        //     list: cakeList.slice(0, 6).map(toItem)
        //   })
        // }

        // 2. 电影频道板块（同理）
        // 如果后续接口有数据，请换成： const movieList = d.movie || []
        // const movieList = [
        //   { id: 1, name: '腾讯视频', img: 'https://image.bjyxfl.com/upload/syclass/20261103/2026110317234100086701.png' },
        //   { id: 2, name: '爱奇艺', img: 'https://image.bjyxfl.com/upload/syclass/20261103/2026110317234100086701.png' },
        //   { id: 3, name: '优酷视频', img: 'https://image.bjyxfl.com/upload/syclass/20261103/2026110317234100086701.png' },
        //   { id: 4, name: '芒果TV', img: 'https://image.bjyxfl.com/upload/syclass/20261103/2026110317234100086701.png' },
        //   { id: 5, name: 'QQ音乐', img: 'https://image.bjyxfl.com/upload/syclass/20261103/2026110317234100086701.png' },
        //   { id: 6, name: '哔哩哔哩', img: 'https://image.bjyxfl.com/upload/syclass/20261103/2026110317234100086701.png' }
        // ]

        // if (movieList.length) {
        //   blocks.push({
        //     type: 'movie',
        //     title: '电影频道',
        //     desc: '| 视听会员、电影、演出',
        //     showMore: true,
        //     banner: 'https://img2.baidu.com/it/u=2655500753,3128264819&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500', // 替换为你截图里的左侧大图
        //     list: movieList.slice(0, 6).map(toItem)
        //   })
        // }



        if (life.length) {
          blocks.push({ title: '本地生活', desc: '| 外卖、生鲜、商超、团购', showMore: true, list: life.map(toItem) })
        }
        if (diancan.length) {
          blocks.push({ title: '在线点餐', desc: '| 奶茶、咖啡、炸鸡、汉堡', showMore: true, list: diancan.map(toItem) })
        }
        if ((d.service || []).length) {
          blocks.push({ title: '便民服务', desc: '| 加油、洗车、酒店、打车', showMore: true, list: d.service.map(toItem) })
        }
        // // 会员专区（pid=7）
        // if ((d.member || []).length) {
        //   blocks.push({
        //     title: '会员专区',
        //     desc: '| 视频、音乐、阅读、网络',
        //     showMore: true,
        //     list: d.member.map(toItem)
        //   })
        // }

        // // 随心兑（pid=8）
        // if ((d.dangao || []).length) {
        //   blocks.push({
        //     title: '随心兑',
        //     desc: '| 蛋糕、饮品、甜品',
        //     showMore: true,
        //     list: d.dangao.map(toItem)
        //   })
        // }

        this.categoryBlocks = blocks
        this.rebuildMultiCategory()
        console.log('multiCategoryData:', this.multiCategoryData)
      }).catch(err => console.error('getIndex 失败:', err))
    },
    // 跳转到团油（同锅圈：跳收银台，卡+微信）
    async goToTuanyou() {
      if (this.isGettingLocation) return;
      this.isGettingLocation = true;
      try {
        this.$toast.loading({ message: '正在跳转团油...', forbidClick: true, duration: 0 });
        const res = await getTuanyouLoginUrl();
        this.$toast.clear();
        console.log('团油响应:', res);
        if (res.code === 200 && res.data && res.data.h5Url) {
          window.location.href = res.data.h5Url;
        } else {
          this.$toast.fail(res.msg || '获取登录链接失败');
        }
      } catch (error) {
        console.error('团油跳转失败:', error);
        this.$toast.clear();
        this.$toast.fail('跳转失败，请重试');
      } finally {
        this.isGettingLocation = false;
      }
    },
    handleMultiCategoryClick(item) {
      console.log(item)

      if (item.id === 121) {//jiguq
        this.$toast('马上上线 敬请期待')
        // this.$router.push({ path: '/sencIndexView' })
        return false
      }
      if (item.id === 117) {
        return this.goToTuanyou()
        //this.$toast('测试中~');
        return
      }
      console.log('==============')

      // return false
      // 品牌专区：item.id 是 brand_id，会和下面的硬编码 id 撞车，必须先分流
      if (item.type === 'brand') {
        this.$router.push({ path: '/Homefood', query: { brandId: item.brandId } })
        return
      }

      const pid = Number(item.pid)


      if (item.id == 34) { return this.goToMeituan() }              // 美团外卖
      if (item.id == 93) { return this.goToTuangou() }             // 美团到店
      if (item.id == 92) { return this.goToElemaLoginshangcheng() }  // 淘宝闪购 / 饿了么商城
      if (item.id == 90) { this.$router.push({ path: "/HemaFresh" }); return } // 盒马货盘
      if (item.id == 33) { this.$router.push({ path: 'TmallSupermarket' }); return } // 天猫超市
      if (item.id == 91) { /* 京东秒送逻辑, 视情况补 */ return }  // 京东秒送
      if (item.id == 16) { return this.goToXiaoxiang() }          // 小象超市
      if (item.id == 17) {
        this.$router.push('/StoreNewhm'); return
        // return this.goToHemashangcheng() 
      }                  // 盒马鲜生
      if (item.id == 18) { return this.goToYonghuiLogin() }       // 永辉彩食鲜
      if (item.id == 19) { return this.goToDingdongLogin() }        // 叮咚买菜
      if (item.id == 40) { return this.goToMaidelong() }          // 麦德龙
      if (item.id == 41) { return this.goToHaidilao() }          // 海底捞
      if (item.id == 38) { return this.goToDarunfa() }           // 大润发
      if (item.id == 39) { return this.goToYonghuiZhanfuma() }    // 永辉超市(展码付)
      if (item.id == 37) { return this.goToGuoquan() }            // 锅圈(展码付)
      if (item.id == 36) { return this.goToWumei() }

      if (item.id == 44) { return this.goToQuchenshi() }
      if (item.id == 76) { return this.goToHema() }

      if (item.id == 87) {
        this.goToZhongshihua();
        return;
      }

      if (item.id == 86) {
        this.$router.push({
          path: "/FlowerZone",

        });
        return;
      }


      if (item.id == 88) {
        this.goToDache();
        return;
      }

      if (item.id == 89) {
        this.goToJiudian();
        return;
      }

      if (item.id == 89) {
        this.goToDache();
        return;
      }

      if (item.id == 85) {
        this.$router.push({
          path: "/TuhuZone",

        });
        return;
      }



      // 在线点餐 / 饮品直充 → 点餐品牌
      if (pid === 4 || pid === 5) {
        const brandMap = {
          '麦当劳': 'mcd', '星巴克': 'sbk', '肯德基': 'kfc', '瑞幸': 'lk',
          '必胜客': 'pzh', '霸王茶姬': 'chagee', '德克士': 'dicos', '喜茶': 'xc',
          '库迪': 'cot', '塔斯汀': 'tas', '奈雪': 'nx', '茉莉奶白': 'molly', '古茗': 'guming'

        }
        if (brandMap[item.name]) { this.goToDiancan(brandMap[item.name]); return }
      }

      // 有 url 走 url
      if (item.url && item.url !== '#') {
        if (item.url.startsWith('/')) this.$router.push(item.url)
        else window.location.href = item.url
        return
      }

      // 其他按 id 走 toSort（小象/美团/麦德龙…都在里面）
      this.toSort(item)
    },

    // 获取商品列表
    getGoodPick(page = this.page) {
      console.log('getGoodPick 开始，页码:', page)

      if (this.isTab) {
        this.shopList = []
      }
      this.isLoading = true

      return productLists({
        cate_id: 10,
        platform: 0,

        page,
        pagesize: 10
      }).then(res => {
        console.log('productList 完整返回:', res)

        this.isLoading = false
        setTimeout(() => {
          this.loadingflag = false
        }, 500)

        if (res.code == 200) {
          let productData = []

          // 兼容多种数据结构
          if (res.data && Array.isArray(res.data)) {
            productData = res.data
          } else if (res.data && res.data.data && Array.isArray(res.data.data)) {
            productData = res.data.data
          } else if (res.data && res.data.product_list && Array.isArray(res.data.product_list)) {
            productData = res.data.product_list
          } else if (res.data && res.data.list && Array.isArray(res.data.list)) {
            productData = res.data.list
          }

          console.log('解析后的商品数据:', productData)

          if (productData.length === 0) {
            console.log('商品数据为空')
            this.isScroll = true
            return
          }

          // 如果是第一页，清空数据
          if (page === 1) {
            this.shopList = []
          }

          // 添加数据
          // productData.forEach(item => {
          //   this.shopList.push(item)
          // })

          // 分割数据到左右两列
          this.splitShopList(this.shopList)

          console.log('shopList 最终长度:', this.shopList.length)

          this.isTab = false
        } else {
          console.error('接口返回错误:', res)
        }
      }).catch(error => {
        console.error('获取商品列表失败:', error)
        this.isLoading = false
      })
    },

    getCity(city) {
      console.log('收到城市:', city);
      this.isShow = false;

      // 如果收到的是对象，取 name 属性
      if (city && typeof city === 'object') {
        city = city.name || '';
      }

      // 存储城市名
      if (city && typeof city === 'string') {
        sessionStorage.setItem("cityName", city);
      }
    },



    toOther(path) {
      this.$router.push(path)
    },
    handleScroll(e) {
      if (!this.hasLoaded) return;

      // ✅ 加上这行：如果没有商品数据，或者已经到底了，直接返回
      if (this.shopList.length === 0 || this.isScroll || !this.hasMore) return;

      let scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      let scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
      let clientHeight = document.documentElement.clientHeight || document.body.clientHeight;

      if (Math.ceil(scrollTop + clientHeight) >= scrollHeight && !this.isTab) {
        this.onMost()
      }
    },

    onMost() {
      // ✅ 如果正在加载中，或者没数据、已经到底了，直接拦住，防止把 page 疯狂往上加
      if (this.isLoading || this.shopList.length === 0 || this.isScroll || !this.hasMore) {
        return;
      }

      this.page++
      this.getGoodPickByCategory(
        this.currentShopCateId,
        this.page,
        this.currentTabIsJingxuan
      )
    },
    // 获取当前位置并跳转叮咚免密登录

    // 获取当前位置
    getCurrentPosition() {
      return new Promise((resolve, reject) => {
        // 默认坐标（北京）
        const defaultPosition = {
          latitude: "39.923125",
          longitude: "116.382997"
        };

        if (!navigator.geolocation) {
          console.warn('浏览器不支持定位，使用默认坐标');
          resolve(defaultPosition);
          return;
        }

        // 设置超时
        const timeout = setTimeout(() => {
          console.warn('定位超时，使用默认坐标');
          resolve(defaultPosition);
        }, 8000);

        navigator.geolocation.getCurrentPosition(
          (position) => {
            clearTimeout(timeout);
            resolve({
              latitude: position.coords.latitude.toString(),
              longitude: position.coords.longitude.toString()
            });
          },
          (error) => {
            clearTimeout(timeout);
            console.warn('定位失败，使用默认坐标', error.message);
            resolve(defaultPosition);
          },
          {
            enableHighAccuracy: true,
            timeout: 8000,
            maximumAge: 30000
          }
        );
      });
    },


    // 获取平台名称
    getPlatformName,

  },
  created() {
    console.log('组件创建')

    this.$router.options.routes.forEach(item => {
      if (item.path === '/index' && item.meta) {
        item.meta.keepAlive = true
      }
    })

    this.initPageData();


    // if (sessionStorage.getItem("cityName") || sessionStorage.getItem("promptcity") == 2) {
    //   this.isShow = false
    // }
  },
  mounted() {
    console.log('组件挂载')
    // this.brandnews();
    this.IndexchannelList()
    this.brandLists();
    this.IndexcategoryList();
    this.indexFourImg()
    this.zoneListIndex1()
    this.zoneListIndex2()
    this.zoneListIndex3()
    this.zoneListIndex4()
    this.zoneListIndex5()
    this.zoneListIndex6()

    this.zoneListIndex8()

    this.getCategoryTabs()
    // window.addEventListener('scroll', this.handleScroll);
    this.$nextTick(() => {
      setTimeout(() => {
        window.addEventListener('scroll', this.handleScroll);
      }, 500);
    });

  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll, false);

  },
}
</script>

<style scoped lang="less">
.platform-tag {
  display: inline-block;
  background-color: #DD0A09;
  color: #ffffff;
  border-radius: 2px;
  font-size: 10px;
  font-weight: 400;
  line-height: 14px;
  padding: 1px 4px;
  margin-top: 4px;
}

.location {
  padding-bottom: 50px;
  background-color: #F0F0F0;
  min-height: 100vh;
  position: relative;
  /* 为伪元素定位做准备 */
  z-index: 1;
}

.location::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 400px;
  background-image: linear-gradient(to bottom,
      var(--gradient-top, #FCF1DE),
      var(--gradient-bottom, #EFEFEF));
  z-index: -1;
  /* 放在最底层 */
}

/deep/ .van-swipe__indicator {
  display: none;
}

.topBox {
  padding: 6px 10px 10px 10px;
  overflow: hidden;

  //头部
  .topPage {
    padding: 0px 0px;

    .title {
      text-align: center;
      color: white;
      font-size: 14px;
    }

    .address {
      display: flex;
      align-items: center;
      gap: 8px;
      color: white;
    }

    .searchBox {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }


    .searchValue {
      width: 66%;
    }

    .van-search {
      padding-bottom: 6px;
      padding-top: 6px;
    }

    .van-search .van-cell {
      background-color: transparent;
    }

    .van-search__content {
      background-color: #FFFFFF;
      border-radius: 30px;
    }

    /deep/ .van-field__control {
      color: #92716D;
    }

    .customer {
      width: 23px;
    }
  }

  .banner {
    width: calc(100%);
    // width: calc(100% + 30px);
    box-sizing: border-box;
    //margin-left: -15px;
    border-radius: 8px;
    margin-top: 6px;
  }

  .sortBox {
    border-radius: 10px;
    background-color: #ffffff6e;
    padding: 19px 7px 10px 7px;
    margin-top: 5px;


    .sortWrapper {
      position: relative;
      margin-top: 16px;
    }

    .sortSwiper {
      display: flex;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scroll-behavior: smooth;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;

      &::-webkit-scrollbar {
        display: none;
      }

      >div {
        flex: 0 0 100%;
        scroll-snap-align: start;
      }
    }

    .sortPagination {
      display: flex;
      justify-content: center;
      gap: 2px;
      margin-top: 6px;

      .paginationDot {
        width: 8px;
        height: 4px;
        border-radius: 4px;
        background-color: #CCCCCC;
        cursor: pointer;
        transition: all 0.3s;

        &.active {
          background-color: #f57512;
          width: 20px;
          border-radius: 4px;
        }
      }
    }

    .sortTop {
      /* ✅ 固定5个，等宽平分整行 */
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      align-items: center;
      width: 100%;
      margin: auto;

      /* 每个分类格子：图标 + 文字垂直居中 */
      >div {
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .iconBox {
        width: 74%;
        margin: auto;
      }

      .sortText {
        text-align: center;
        font-size: 12px;
        font-weight: bold;
      }
    }

    .sortCenter {
      display: grid;
      /* ✅ 强制一行5个，永远平分宽度 */
      grid-template-columns: repeat(5, 1fr);
      /* ✅ 强制两行的高度，即使没有数据，也占用两行的空间 */
      grid-template-rows: repeat(2, 1fr);
      /* ✅ 让内容垂直居中，不贴顶 */
      align-items: center;
      /* ✅ 让每个格子的图标水平居中 */
      justify-items: center;
      /* 上下间距 */
      row-gap: 10px;
      color: #212226;
      width: 100%;
      /* ✅ 确保容器撑开两行的高度 */
      min-height: 120px;
      /* 你可以根据实际图标高度微调这个值 */

      .sortItem {
        display: flex;
        flex-direction: column;
        align-items: center;
        /* 防止文字换行 */
        white-space: nowrap;
      }

      .iconImg {
        width: 38px;
        margin: auto;
      }
    }
  }



  .flexBox {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 7px;
    margin-top: 7px;

    .toHome {
      width: 50%;
      position: relative;
    }

    .titleBox {
      position: absolute;
      top: 11px;
      left: 10px;

      .title {
        font-weight: bold;
        font-size: 18px;
      }

      .text {
        font-size: 12px;
        color: #675f61;
        padding-top: 2px;
      }
    }

    .newShop {
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .newShopText {
      border-radius: 30px;
      background-image: linear-gradient(to bottom, #FE0D50, #FE6E21, #FEBE90);
      color: white;
      font-size: 12px;
      padding: 3px;
      border-bottom-left-radius: 0px;
    }

    .goRight {
      transform: rotate(90deg);
      padding-top: 1px;
      font-size: 8px;
    }

    .once {
      display: flex;
      align-items: center;
      position: absolute;
      bottom: 20px;
      left: 10px;
      gap: 2px;
      font-size: 12px;
      border-radius: 30px;
      padding: 1px 5px 2px 6px;
      border: 1px solid;
    }
  }
}

.imgTitle {
  border-radius: 10px;
}

.plus {
  color: white;
  background-color: #CA403E;
  border-radius: 50%;
  width: 13px;
  height: 13px;
  font-size: 12px;
  text-align: center;
  line-height: 13px;
  padding: 1px;
}

.priceBox {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
}

.price {
  color: #CA4240;
  font-size: 13px;
  white-space: nowrap;
}

.price span {
  font-size: 15px;
}

.tabbar {
  // background-color: #fff;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 3px 15px;
  margin-top: 5px;
  position: relative;

  .tabbarBox {
    display: flex;
    align-items: center;
    width: 100%;
    margin-bottom: 10px;
  }

  .tabItem {
    flex: 1;
    min-width: 0;
  }

  .tabTop {
    //font-weight: bold;
    text-align: center;
    font-size: 15px;
  }

  .tabBottom {
    font-size: 12px;
    color: #A8A8A8;
    text-align: center;
    padding-top: 2px;
  }

  .tabTop2 {
    position: relative;

    color: #000000;
    font-weight: bold;

    .lines {
      width: 60%;
      height: 4px;
      position: absolute;
      bottom: -3px;
      left: 50%;
      transform: translateX(-50%);
      border-radius: 5px;

      display: inline-block;
      background: linear-gradient(90deg, #FF627C 0%, #FD9349 100%);
    }
  }

  .tabBottom2 {
    padding: 2px 0px;
    width: 85%;
    margin: auto;
    margin-top: 2px;
    background-color: #3EA5FF;
    color: #F1F8FF;
    border-radius: 30px;
    font-size: 13px;
  }
}

.tabbar2 {
  position: fixed;
  top: -5px;
  left: 0;
  z-index: 99;
  width: 100%;
  background-color: #ffffff;
}


.listMax {
  padding: 0px 10px;
  padding-bottom: 10px;
  min-height: 60vh;
  display: flex;
  flex-direction: column;

  .listBox {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    //gap: 6px;
    width: 100%;
    align-items: flex-start;
  }

  .listItem {
    width: 48.9%;
    background-color: white;
    border-radius: 10px;
  }
}

.shopImg {
  border-bottom-right-radius: 0px !important;
  border-bottom-left-radius: 0px !important;
}

.imgMax {
  width: 100%;
  //height: 103px;
  overflow: hidden;
  //display: flex;
  //align-items: center;
  //justify-content: center;
  border-radius: 10px;
  height: 51px;
}

.imgMax2 {
  //height: 164px;
}

//.van-swipe {
//  border-radius: 10px;
//}

.shopList {
  width: 48.9%;
  //width: 100%;
  margin-top: 10px;
}

.listBox2 {
  margin-top: -39px;
}

.imgBox {
  width: 80%;
  margin: auto;
}

.leftBox {
  display: flex;
  justify-content: space-between;
  //gap: 10px;
  margin-top: -10px;
}

.bannerImg {
  width: 100%;

}

.tabbar::-webkit-scrollbar {
  display: none
}

.sortScroll {
  overflow-x: auto;
  overflow-y: hidden;
}

.sortScroll::-webkit-scrollbar {
  display: none
}

.fixedHeight {
  padding-top: 50px;
}

.isTab {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
}

.model {
  background-color: transparent;
  position: fixed;
  left: 0;
  top: 50px;
  width: 100%;
  height: 100vh;
  z-index: 9999;
}

/deep/.van-notice-bar {
  border-radius: 6px;
}

.bannerDw {
  padding: 5px 10px 0px;
}

// ffadd
.imageSlider {

  padding: 0px 0;

  .sliderContainer {
    display: flex;
    gap: 10px;
    overflow-x: auto;
    //  scroll-snap-type: x mandatory;
    // -webkit-overflow-scrolling: touch;

    /* 隐藏滚动条 */
    &::-webkit-scrollbar {
      display: none;
    }

    scrollbar-width: none;

    .sliderItem {
      flex: 1 1 0;
      /* 关键：5个平分剩余宽度 */
      min-width: 0;
      // flex: 0 0 calc((100% - 139px) / 3.5);
      /* 显示3.5个 */
      //  scroll-snap-align: start;

      .sliderImg {
        width: 90%;
        margin: auto;
        border-radius: 8px;
        // max-height: 90px;
        display: block;
      }
    }
  }
}

//end1
.brandSection {
  margin-top: 10px;
  padding: 10px;
  border-radius: 10px;
  background-color: #ffffff;

  .brandTitle {
    font-size: 15px;
    font-weight: bold;
    margin-bottom: 6px;
    display: flex;
    color: #000000;
    justify-content: space-between;
    align-items: center;
  }

  .brandList {
    display: flex;
    justify-content: space-between;
    gap: 10px;


    .brandItem {
      flex: 1;
      text-align: center;

      .brandImg {
        width: 100%;
        border-radius: 10px;
        box-shadow: 2px 2px 7px #e1dddd;
      }

      .brandName {
        font-size: 12px;
        margin-top: 5px;
        color: #666;
      }
    }
  }

  .scrollPicSection {
    // margin-bottom: 20px;
    margin-top: 10px;

    .sectionTitle {
      font-size: 16px;
      font-weight: bold;
      margin-bottom: 10px;
    }

    .picScroll {
      display: flex;
      gap: 10px;
      overflow-x: auto;

      /* 隐藏滚动条 */
      &::-webkit-scrollbar {
        display: none;
      }

      scrollbar-width: none;

      .picItem {
        display: flex;
        align-items: center;
        background-color: #F3F5FB;
        border-radius: 4px;
        padding: 4px 8px;
        //  flex: 0 0 3%;
        flex: 0 0 auto;
        /* ✅ 关键：防止压缩 */
        min-width: 60px;
        /* ✅ 设置最小宽度，确保可以滚动 */
        white-space: nowrap;

        /* ✅ 防止文字换行 */
        /* 控制显示大小 */
        span {
          font-size: 12px;
          display: inline-block;
          padding-left: 8px;
        }

        .scrollPic {
          width: 18px;
          height: 18px;
          border-radius: 8px;
          display: block;

        }
      }
    }
  }
}

//denc2

.product-row {
  display: flex;
  gap: 10px;
  max-width: 100%;

  grid-template-columns: 1fr 1fr; // 两列等宽
}

.product-card {

  min-width: 0;

  background-color: #ffffff;
  border-radius: 10px;
  padding: 0px;

  overflow: hidden;
}

.product-card1 {
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s;

  &:active {
    transform: scale(0.98);
  }
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
  gap: 4px;
  // line-height: 30px;
  background: linear-gradient(242deg, #ECFDFD 0%, #BFE1F9 49.56%, #BFE1F9 100%);
}

.card-header img {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.card-header .title {

  font-size: 15px;
  font-weight: bold;
  white-space: nowrap;
  padding: 0 9px;
  border-radius: 0 13px 0 0;
  width: 70px;
  padding-top: 4px;
  background: url(../assets/b-11.png) no-repeat;
  background-size: cover;
  // background: linear-gradient(181deg, rgba(247, 254, 254, 0.8) 0%, #F2FDFD 100%);

}

.card-header .title.title1 {
  width: 210px;
  background: url(../assets/b-33.png) no-repeat;
  background-size: cover;

}

.card-header .sub {
  color: #304CA3;
  font-size: 11px;
  white-space: nowrap;
  padding-right: 8px;
}

.product-list {
  display: flex;
  gap: 8px;
  padding: 2px 10px 8px 10px;
}

.product-item {
  flex: 1;
  min-width: 0;
}

.product-img {
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 8px;
  display: block;
}

.tag-row {
  display: flex;
  align-items: end;
  gap: 4px;
  line-height: 13px;
  margin-bottom: 4px;
  // flex-wrap: wrap;
}

.tag-row1 {
  text-align: center;
  margin-bottom: 4px;
  line-height: 13px;
  // flex-wrap: wrap;
}

.tag-row .badge {
  background-color: #FD3631;
  color: #ffffff;
  font-size: 10px;
  padding: 2px 3px 0px 3px;
  border-radius: 3px;
  white-space: nowrap;
  flex-shrink: 0;
}

.tag-row .name,
.tag-row1 .name {
  font-size: 12px;
  /* 关键：强制一行，超出隐藏，带省略号 */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  /* 加上固定宽度，防止撑破 */
  width: 100%;
  display: block;
}

.price-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px;
  flex-wrap: wrap;
}

.price-info {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 2px;
}

.price-row .symbol {
  font-size: 10px;
  color: #FD3631;
  font-weight: bold;
}

.price-row .current {
  font-size: 12px;
  color: #ed2e33;
  font-weight: bold;
}

.price-row .original {
  font-size: 10px;
  color: #707070;
  text-decoration: line-through;

}

.price-row .btn-add {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: linear-gradient(90deg, #FF6B6C 0%, #FF7D2C 100%);
  color: #ffffff;
  text-align: center;
  line-height: 20px;
  font-size: 14px;
  cursor: pointer;
  flex-shrink: 0;
}

/* 响应式设计 */
@media screen and (max-width: 480px) {
  body {
    padding: 10px;
  }

  .product-card1 {
    padding: 0px;
  }

  .card-header .title {
    font-size: 15px;
    font-weight: bold;
    color: #304CA3;
    padding: 0 9px;
    border-radius: 0 13px 0 0;
    padding-top: 4px;

    background: url(../assets/b-11.png) no-repeat;
    background-size: cover;
    width: 70px;
    // background: linear-gradient(181deg, rgba(247, 254, 254, 0.8) 0%, #F2FDFD 100%);
  }

  .card-header .sub {
    font-size: 11px;
  }

  .tag-row .name {
    font-size: 12px;
  }

  .price-row .current {
    font-size: 12px;
  }
}

@media screen and (max-width: 360px) {
  .product-row {
    grid-template-columns: 1fr 1fr; // 保持两列
    gap: 6px; // 小屏幕减小间距
  }

  // .product-card {
  //   padding: 8px; // 小屏幕减小内边距
  // }
}

/* ================= 自定义搜索框 (仿截图样式) ================= */
.custom-search-box {
  display: flex;
  align-items: center;
  background-color: #ffffff;
  /* 浅蓝色胶囊背景 */
  border-radius: 30px;
  /* 较大的圆角 */
  padding: 6px 4px 6px 12px;
  width: 100%;
  height: 34px;
  box-sizing: border-box;

  .search-icon {
    width: 16px;
    height: 16px;
    margin-right: 8px;
    flex-shrink: 0;
  }

  input {
    flex: 1;
    border: none;
    outline: none;
    background: transparent;
    font-size: 13px;
    color: #333;
    height: 100%;

    &::placeholder {
      color: #999;
    }
  }

  .custom-search-btn {
    background: linear-gradient(90deg, #FF6B6B 0%, #FF7D2C 100%);
    /* 橙红渐变按钮 */
    color: #ffffff;
    font-size: 12px;
    font-weight: 500;
    padding: 2px 8px;
    height: 100%;
    border-radius: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    // line-height: 1;
  }



}


// 瀑布流样式
.waterfall-container {
  display: flex;
  gap: 10px;
  width: 100%;
  box-sizing: border-box;
  padding: 0 0px;
}

.waterfall-column {
  flex: 1;
  min-width: 0;

  display: flex;
  flex-direction: column;
  gap: 10px;
}

.bannerBox {
  width: 100%;
  border-radius: 10px;
  overflow: hidden;

  .van-swipe {
    border-radius: 10px;
  }

  .bannerImg {
    width: 100%;

    .img {
      width: 100%;
      display: block;
      object-fit: cover;
    }
  }
}

.shop-item {
  width: 100%;
}

.product-card {
  background: #F3FCFD;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s;

  &:active {
    transform: scale(0.98);
  }
}

.product-img-box {
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  background: #ffffff;

  .product-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    border-radius: 8px 8px 0 0 !important;
  }

  .img-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ccc;
    font-size: 14px;
  }
}

.product-info {
  padding: 10px 10px 8px 10px;
}

.product-title {
  font-size: 14px;
  color: #333;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  word-break: break-all;
}

.product-subtitle {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-price-row {
  margin-top: 4px;
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.sell-price {
  color: #ed2e33;
  font-size: 16px;
  font-weight: bold;

  &::before {
    content: '￥';
    font-size: 10px;
  }
}

.market-price {
  color: #999;
  font-size: 12px;
  text-decoration: line-through;
}

.product-sales {
  margin-top: 4px;
  font-size: 12px;
  color: #999;
}

.listMax {
  padding-bottom: 10px;
}


//2026-10-20
.addbg2 {
  margin-top: 10px;
  padding: 10px;
  background: linear-gradient(215deg, #D4F4FC 0%, #A8D3F9 42.28%, #98CAF8 100%);
  border-radius: 10px 10px 10px 10px;
}



/* ================= 新增：多分类聚合板块样式 ================= */
/* ================= 多分类聚合板块样式（纯CSS分离颜色） ================= */
.multiCategorySection {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;

  .category-block {
    border-radius: 12px;

    padding: 0px 0px 10px 0;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);

    // 头部样式
    .block-header {
      display: flex;
      justify-content: space-between;
      // align-items: center;
      margin-bottom: 12px;
      // padding: 6px 12px;
      border-radius: 10px 10px 0 0;

      .title-area {
        display: flex;
        align-items: baseline;
        // line-height: 32px;
        padding-top: 8px;
        padding-bottom: 7px;
        padding-left: 10px;
        padding-right: 10px;
        border-radius: 10px 10px 0 0;

        .title {
          font-size: 15px;
          font-weight: bold;
        }

        .desc {
          font-size: 12px;
          margin-left: 4px;
          opacity: 0.8;
        }
      }

      .more-btn {
        font-weight: 600;
        color: #ffffff;
        font-size: 11px;
        padding: 3px 10px;
        border-radius: 20px;
        display: flex;
        align-items: center;
        gap: 2px;
        cursor: pointer;

      }
    }

    // 网格布局
    .block-grid {
      padding: 0 4px;
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      row-gap: 12px;
      column-gap: 1px;

      .grid-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        cursor: pointer;

        .icon-box {
          width: 54px;
          height: 54px;
          border-radius: 8px;
          overflow: hidden;
          margin-bottom: 6px;
          background-color: #ffffff;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);

          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }
        }

        .item-name {
          font-size: 11px;
          color: #333;
          text-align: center;
          width: 100%;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          padding: 0 2px;
          box-sizing: border-box;
        }
      }
    }
  }


  /* 🌟 1. 本地生活 (黄色系) */
  .category-block:nth-child(3) {
    .title-area {
      width: 65%;
      // background: linear-gradient(180deg, #FEE246 0%, #FDFED8 100%);

    }

    background: #FEFDDE;

    .block-header {
      // background: #FED72C;
      background: url(../assets/b-1.png);
      background-size: cover;

      .more-btn {
        color: #591600;
      }

      .title {
        color: #591600;
      }

      .desc {
        color: #591600;
      }
    }
  }

  /* 🌟 2. 在线点餐 (橙色系) */
  .category-block:nth-child(4) {
    .title-area {
      width: 65%;


      // background: linear-gradient(180deg, #FBD4A2 0%, #FEFDE2 100%);
    }

    background: #FFFEE6;

    .block-header {
      // background: #FCA95D;
      background: url(../assets/b-2.png);
      background-size: cover;

      .more-btn {
        color: #591600;
      }

      .title {
        color: #591600
      }

      .desc {
        color: #591600
      }
    }
  }

  /* 🌟 3. 便民服务 (紫色系) */
  .category-block:nth-child(5) {
    .title-area {
      width: 65%;
      // background: linear-gradient(180deg, #DCC7FC 0%, #FDFDFB 100%);


    }

    background: linear-gradient(180deg, #FBF8FF 0%, #F2EBFF 100%);

    .block-header {
      // background: #B087E9;
      background: url(../assets/b-3.png);
      background-size: cover;

      .more-btn {
        color: #3E0462;
      }

      .title {
        color: #3E0462
      }

      .desc {
        color: #3E0462
      }
    }
  }

  /* 🌟 如果你后续再加板块，可以继续写 :nth-child(4) 比如 (蓝色系) */
  .category-block:nth-child(2) {
    .title-area {
      width: 65%;


      // background: linear-gradient(180deg, #98BFED 0%, #E9F3FC 100%);
    }

    background: #E9F3FC;

    .block-header {
      // background: #74AAE9;
      background: url(../assets/b-4.png);
      background-size: cover;

      .more-btn {
        color: #ffffff;
      }

      .title {
        color: #246DC4
      }

      .desc {
        color: #246DC4
      }
    }
  }

  /* 🌟 如果你后续再加板块，可以继续写 :nth-child(4) 比如 (蓝色系) */
  .category-block:nth-child(1) {
    .title-area {
      width: 65%;


      // background: linear-gradient(180deg, #FF75A3 0%, #FFFAFC 100%);
    }

    background: linear-gradient(to bottom, #fefdfd, #fcf4f7);

    .block-header {
      // background: #FF75A3;
      background: url(../assets/b-5.png);
      background-size: cover;

      .more-btn {
        color: #ffffff;
      }

      .title {
        color: #A10E0E
      }

      .desc {
        color: #A10E0E
      }
    }
  }



}

// jieshu


.diancanSection {
  margin-top: 10px;
  padding: 10px;
  border-radius: 10px;
  background-color: #ffffff;

  .diancanTitle {
    font-size: 15px;
    font-weight: bold;
    color: #000;
    margin-bottom: 8px;
  }

  .diancanList {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .diancanItem {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 56px;
    cursor: pointer;

    .diancanIcon {
      width: 46px;
      height: 46px;
      border-radius: 8px;
      object-fit: cover;
      display: block;
    }

    span {
      font-size: 11px;
      color: #333;
      margin-top: 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }
  }
}

// 
/* 特殊布局（蛋糕、电影） */
.block-grid-special {
  display: flex;
  gap: 10px;
  padding: 0 10px 0px 10px;

  .left-banner {
    width: 38%;
    /* 左侧大图宽度 */
    border-radius: 8px;
    overflow: hidden;
    flex-shrink: 0;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  }

  .right-grid {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(2, 1fr);
    row-gap: 10px;
    column-gap: 5px;
    align-items: center;
    justify-items: center;

    .grid-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 100%;

      .icon-box {
        width: 54px;
        height: 54px;
        border-radius: 10px;
        background: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        // box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);

        img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
      }

      .item-name {
        font-size: 11px;
        color: #333;
        margin-top: 4px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        width: 100%;
        text-align: center;
      }
    }
  }
}

/* 板块头部的背景色区分 */
.block-header.cake {
  background: linear-gradient(90deg, #FFF0F5 0%, #FFE4E9 100%);

  .title {
    color: #D9363E;
  }
}

.block-header.movie {
  background: linear-gradient(90deg, #E6F0FA 0%, #D4E4FA 100%);

  .title {
    color: #1C5CB3;
  }
}



//  -------------
.img-tab-section {
  // background-color: #F2F2F2;
  padding-top: 10px; // 给上方留点空隙

  .img-tab-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    // padding: 0 20px;
    position: relative;
    z-index: 2;

    .img-tab-item {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      cursor: pointer;
      position: relative;
      padding-bottom: 2px; // 给下方留点空间

      /* 图标大小固定，不做变大 */
      .tab-icon {
        width: 48x;
        height: 48px;
        object-fit: contain;
        transition: all 0.2s ease;
        opacity: 1; // 全部保持不透明
      }

      .tab-text {
        font-size: 14px;
        color: #333;
        margin-top: 0px;
        transition: all 0.3s;
      }

      /* 选中后的文字颜色 */
      .textActive {
        color: #333;
        // font-weight: bold;
      }

      /* ✅ 选中的白色圆角托盘 */
      &.active::before {
        content: '';
        position: absolute;
        top: 0px; // 向下压一点点，保证和白色内容区无缝衔接
        left: 50%;
        transform: translateX(-50%);
        width: 100%; // 托盘宽度
        height: 78px; // 托盘高度
        background-color: #fff;
        border-radius: 10px 10px 0 0;
        z-index: -1; // 压在图标和文字下方
      }
    }
  }

  /* 内容区 (白底) */
  .tab-content-box {
    background-color: #fff;
    // margin: 0 15px 10px;
    border-radius: 10px;
    padding: 10px;
    position: relative;
    z-index: 19999;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);

    /* ✅ 1. 文娱会员：四列网格布局 */
    .grid-four {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      width: 100%;

      .four-item {
        flex: 1;
        border-radius: 8px;
        overflow: hidden;

        img {
          width: 100%;
          height: auto;
          object-fit: cover;
          display: block;
          aspect-ratio: 3 / 4;
          /* 类似截图的竖向卡片比例，可根据实际图微调 */
        }
      }
    }

    /* 🔥 核心：图片上的文字标签 */
    .img-tag {
      position: absolute;
      background-color: rgba(253, 246, 234, 0.95); // 淡黄色背景

      color: #B36D2D; // 棕色字体
      font-size: 12px;
      font-weight: bold;
      padding: 4px 10px;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
      z-index: 5;
      white-space: nowrap;
    }

    // 左侧大图标签：左上角，圆角气泡样式
    .tag-left {
      top: 0px;
      left: 0px;
      border-radius: 0 0 12px 0; // 左下角锐化
      color: #ffffff;
      background: linear-gradient(227deg, #FF7777 0%, #FE4C4D 100%);
    }

    // 右侧小图标签：左上角，普通胶囊圆角
    .tag-right {
      top: 0px;
      left: 0px;
      border-radius: 0 0 12px 0; // 四周全圆角
      padding: 3px 8px;
      font-size: 11px;
    }

    /* ✅ 2. 左大右小布局 */
    .grid-special {
      display: flex;
      gap: 8px;
      width: 100%;

      .content-left {
        position: relative;
        flex: 1;
        border-radius: 8px;
        overflow: hidden;

        img {
          width: 100%;
          height: 210px;
          object-fit: cover;
          display: block;
        }
      }

      .content-right {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 8px;

        .right-item {
          flex: 1;
          border-radius: 8px;
          overflow: hidden;
          position: relative;

          img {
            width: 100%;
            height: 100px;
            // object-fit: cover;
            display: block;
          }
        }
      }
    }
  }
}
</style>