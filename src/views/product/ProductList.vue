<template>
  <div class="location">
    <div class="topBox">
      <div class="pTop" :style="{ justifyContent: $store.state.festivals == 2 ? 'flex-start' : '' }">
        <div class="icon" @click="returnBack">
          <van-icon size="23px" name="arrow-left" />
        </div>
        <div class="searchValue" v-if="$store.state.festivals != 2">
          <van-search background="#fff0" placeholder="搜索你喜欢的东西" @input="search" v-model="searchValue" />
        </div>
      </div>
    </div>


    <!-- 大分类（横向滚动） -->
    <div class="top-category-bar" v-if="topCategories.length > 0">
      <div class="category-bar-inner">
        <div class="category-scroll" ref="topCategoryScroll">
          <div class="cat-item" v-for="cat in topCategories" :key="cat.id" :class="{ active: activeTopId === cat.id }"
            @click="changeTopCategory(cat.id)">
            <img v-if="cat.img" class="cat-img" :src="cat.img" mode="aspectFit" alt="" />
            <span class="cat-name">{{ cat.title }}</span>
          </div>
        </div>

        <!-- ✅ 固定在最右侧的「全部」：点一下展开/收起全部分类面板 -->
        <div class="bar-all-btn top-all-btn" :class="{ active: activeTopId === 0 }" @click="toggleCategoryPanel('top')">

          <span>全部</span>
          <img src="../../assets/dw.png" style="width: 10px;" alt="">
          <!-- <van-icon name="apps-o" size="20px" /> -->
        </div>
      </div>
    </div>

    <!-- 筛选 -->
    <div class="centerBox">
      <div class="sort">
        <div class="comprehensive" @click="showSynthesis = !showSynthesis">
          <div>{{ currentSortText }}</div>
          <div class="down">
            <van-icon v-if="!showSynthesis" size="12px" name="arrow-down" />
            <van-icon v-else size="12px" name="arrow-up" />
          </div>
        </div>
        <div class="comprehensive" :style="{ color: priceActive ? '#CA4041' : '#464646' }" @click="changePrice">
          <div>价格</div>
          <div class="down">
            <img class="img" src="../../assets/tubiao/px.png" alt="">
          </div>
        </div>
        <div class="comprehensive" style="color: #464646" @click="showAll = true">
          <div>筛选</div>
          <div class="down">
            <img class="img" src="../../assets/tubiao/sx.png" alt="">
          </div>
        </div>
      </div>

      <!-- 小分类（横向滚动） -->
      <div class="sub-category-bar" v-if="subCategories.length > 0">
        <div class="category-bar-inner">
          <div class="sub-scroll">
            <div class="sub-item" v-for="sub in subCategories" :key="sub.id" :class="{ active: activeSubId === sub.id }"
              @click="changeSubCategory(sub.id)">
              <img v-if="sub.img" class="sub-img" :src="sub.img" mode="aspectFit" alt="" />
              <span class="sub-name">{{ sub.title }}</span>
            </div>
          </div>

          <!-- ✅ 固定在最右侧的「全部」：点一下展开/收起当前一级下的全部分类 -->
          <div class="bar-all-btn sub-all-btn" :class="{ active: activeSubId === 0 }"
            @click="toggleCategoryPanel('sub')">
            <span>全部</span>
            <!-- <van-icon name="apps-o" size="15px" /> -->

          </div>
        </div>
      </div>

      <!-- ✅ 全部分类面板（点「全部」展开，点「收起」关闭） -->
      <div class="all-category-panel" :class="{ subClss: categoryPanelType === 'sub' }" v-if="showCategoryPanel">
        <div class="panel-grid">
          <!-- 全部商品 -->
          <div class="panel-item" @click="selectAllFromPanel">
            <div class="panel-icon panel-all">全</div>
            <div class="panel-name">全部</div>
          </div>
          <!-- 各分类 -->
          <div class="panel-item" v-for="(item, index) in panelCategories" :key="item.id"
            @click="selectPanelCategory(item)">
            <div class="panel-icon">
              
              <img v-if="item.img" :src="item.img" alt="" />
              <span v-else>{{ (item.title || item.name || '').charAt(0) }}</span>
            </div>
            <div class="panel-name">{{ item.title || item.name }}</div>
          </div>
        </div>
        <div class="panel-footer" @click="showCategoryPanel = false">
          <span>收起</span>
          <van-icon name="arrow-up" size="14px" />
        </div>
      </div>

      <!-- 商品列表 -->
      <div class="listBox" @scroll="handleScroll" ref="listBox">
        <NewShopList :flag="flag" :shopList="shopList" v-show="shopList.length > 0"></NewShopList>

        <!-- 空状态 -->
        <div v-if="!isFetching && shopList.length === 0" class="empty-state">
          <img src="../../assets/empty.png" alt="暂无商品" v-if="false" />
          <div class="empty-icon"><img src="../../assets/lh/nop.png" style="width: 150px;padding-top: 200px;" alt="">
          </div>
          <p style="font-size: 14px;color: #666666;">暂无商品</p>
        </div>
        <!-- 加载中 -->
        <div v-if="isFetching" class="loading-more">
          <van-loading size="20px">加载中...</van-loading>
        </div>

        <!-- 没有更多 -->
        <div v-if="isScroll && shopList.length > 0" class="no-more">
          已经到底了~
        </div>
      </div>
    </div>

    <!-- 全部筛选弹窗 -->
    <div class="popupBox" v-if="showAll">
      <van-popup v-model="showAll" position="bottom">
        <div class="popup">
          <div class="close" @click="showAll = false">
            <van-icon size="18px" name="cross" />
          </div>
          <div class="title">全部筛选</div>

          <!-- 品牌筛选 -->
          <div class="listItem" v-if="brandGroups.length > 0 && activeTopId != 5 && activeTopId != 18">
            <div class="titleItem">品牌</div>
            <div class="brandSearch">
              <input v-model="brandKeyword" class="brandSearchInput" placeholder="搜索品牌" />
            </div>

            <div class="brandListWrap">
              <div class="brandGroupBox" ref="brandGroupBox">
                <div class="brandGroup" v-for="group in filteredBrandGroups" :key="group.letter"
                  :data-letter="group.letter">
                  <div class="letter">{{ group.letter }}</div>
                  <div class="brandBox">
                    <div class="sortText" v-for="item in group.list" :key="item.id"
                      :class="{ sortText1: brandId == item.id }" @click="changeBrand(item.id)">
                      {{ item.name }}
                    </div>
                  </div>
                </div>
              </div>

              <!-- 右侧字母索引 -->
              <div class="letterIndex">
                <div v-for="letter in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#'.split('')" :key="letter"
                  :class="{ active: activeLetter === letter, disabled: !availableLetters.includes(letter) }"
                  @click="scrollToLetter(letter)">{{ letter }}</div>
              </div>
            </div>
          </div>


          <div class="listItem" v-if="allBrands.length > 0 && activeTopId === 5">
            <div class="titleItem">品牌</div>
            <div style="display: flex;width: 100%;    flex-wrap: wrap;">
              <div class="brandGroup" v-for="items in allBrands" :key="items.id">
                <div class="brandBox" style="display: block; margin-right: 10px;">
                  <div class="sortText" :class="{ sortText1: pids == items.id }" @click="changeBrand1(items.id)">
                    {{ items.title }}
                  </div>
                </div>

              </div>
            </div>


          </div>

          <div class="listItem" v-if="allBrands1.length > 0 && activeTopId === 18">
            <div class="titleItem">品牌</div>
            <div style="display: flex;width: 100%;    flex-wrap: wrap;">
              <div class="brandGroup" v-for="items in allBrands1" :key="items.id">
                <div class="brandBox" style="display: block; margin-right: 10px;">
                  <div class="sortText" :class="{ sortText1: pids == items.id }" @click="changeBrand1(items.id)">
                    {{ items.title }}
                  </div>
                </div>

              </div>
            </div>


          </div>



          <!-- 按钮 -->
          <div class="footer">
            <div class="resetting" @click="resetting">重置</div>
            <div class="resetting complete" @click="complete">完成</div>
          </div>
        </div>
      </van-popup>
    </div>

    <!-- 综合排序弹窗 -->
    <div class="popupBox1">
      <van-popup v-model="showSynthesis" position="top">
        <div class="popup">
          <div class="synthesisItem" v-for="item in synthesisList" :key="item.id" @click="changeSynthesis(item.id)">
            <div :class="{ addRegion: synthesisId == item.id }">{{ item.text }}</div>
            <div v-if="synthesisId == item.id">
              <van-icon color="#ED3137" name="success" size="16px" />
            </div>
          </div>
        </div>
      </van-popup>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import NewShopList from "@/components/NewShopList.vue";
import { searchProduct, productList, categoryList, ProductBrandList } from "@/api/lhjdtm";
import { kaquanWenyu, kaquanShfw, kaquanBrand } from "@/api/lehuifilm";

export default {
  name: "ProductList",
  components: { NewShopList },
  data() {
    return {

      // ✅ 新增：分类
      categoryList: [],       // 完整树
      topCategories: [],      // 大分类（一级）
      subCategories: [],      // 小分类（当前大分类的 children）
      activeTopId: 0,         // 当前大分类 id（0=全部）
      activeSubId: 0,         // 当前小分类 id（0=全部）
      shop_cate_id: '',
      pids: '',
      // ✅ 全部分类面板
      showCategoryPanel: false,
      categoryPanelType: 'top',   // 'top'=展示一级分类 / 'sub'=展示当前一级下的二级分类
      searchValue: "",
      bottomPrice: "", brandId: '',
      highestPrice: "", brandGroups: [],
      showAll: false,
      showSynthesis: false,
      platform: 0, jd_type: '',     // 新增
      platformList: [
        { id: 0, name: '全部' },
        { id: 1, name: '京东' },
        { id: 2, name: '天猫' },
        // { id: 3, name: '京造' },   // 预留无数据勿用
        { id: 4, name: '盒马' },
        { id: 5, name: '鲜花' },
        { id: 6, name: '途虎养车' },
        { id: 7, name: '乐汇商城' },
      ],
      synthesisList: [
        { id: 1, text: "综合推荐" },
        { id: 2, text: "销量由高到低" },
        { id: 3, text: "新品优先" },
        { id: 4, text: "价格从低到高" },
        { id: 5, text: "价格从高到低" },
      ],
      synthesisId: 1, activeTopObj: null,   // 新增
      // 商品
      pageno: 1,
      shopList: [],
      flag: 1,
      // 控制变量
      isScroll: false,
      isFetching: false,
      cancelTokenSource: null,
      timer: null,
      total: 0,
      brandKeyword: '',
      allBrands: '',
      allBrands1: '',
      activeLetter: '',        // ✅ 补上：右侧字母索引当前高亮字母（之前漏定义）
    }
  },
  computed: {
    currentSortText() {
      const item = this.synthesisList.find(i => i.id === this.synthesisId);
      return item ? item.text : '综合';
    },
    priceActive() {
      return this.synthesisId === 4 || this.synthesisId === 5;
    },
    // ✅ 面板里要展示的分类：一级=全部一级；二级=当前一级下的二级
    panelCategories() {
      if (this.categoryPanelType === 'sub' && this.activeTopId !== 0) {
        const top = this.categoryList.find(c => Number(c.id) === Number(this.activeTopId));
        if (top && top.children && top.children.length) return top.children;
      }
      return this.topCategories;
    },
    filteredBrandGroups() {
      const kw = this.brandKeyword.trim().toLowerCase();
      if (!kw) return this.brandGroups;
      return this.brandGroups.map(g => ({
        ...g, list: g.list.filter(b => b.name.toLowerCase().includes(kw))
      })).filter(g => g.list.length > 0);
    },
    availableLetters() {
      return this.filteredBrandGroups.map(g => g.letter);
    }

  },
  methods: {
    getClassify() {
      kaquanBrand({ limit: 200 }).then(res => {
        if (res.code == 200) {

          this.allBrands = res.data.data || [];

        }

      }).catch(() => {

      });
    },
    getClassify1() {
      kaquanBrand({ fid: 5, limit: 200 }).then(res => {
        if (res.code == 200) {

          this.allBrands1 = res.data.data || [];

        }

      }).catch(() => {

      });
    },
    // ✅ 点右侧「全部」：展开/收起分类面板
    toggleCategoryPanel(type) {

      if (this.showCategoryPanel && this.categoryPanelType === type) {
        this.showCategoryPanel = false;
      } else {
        this.categoryPanelType = type;
        this.showCategoryPanel = true;
      }
    },

    // ✅ 面板图标配色（循环使用，贴近截图彩色图标）
    panelIconColor(index) {
      const colors = [
        '#4EC4C4', '#F59A5B', '#C49A6C', '#F368A6',
        '#5FCB8D', '#37C4C4', '#F86B6B', '#38A9E8',
        '#FFB74D', '#EF6C9C', '#5C6BC0', '#26A69A',
        '#EC6E6E', '#29B6C6', '#66BB6A', '#42A5F5',
        '#AB47BC', '#FFA726', '#8D6E63', '#78909C'
      ];
      return colors[index % colors.length];
    },

    // ✅ 面板里点「全部」：恢复全选并收起
    selectAllFromPanel() {
      this.showCategoryPanel = false;
      if (this.categoryPanelType === 'sub') {
        this.changeSubCategory(0);
      } else {
        this.changeTopCategory(0);
      }
    },

    // ✅ 面板里点某个分类：选中它并收起
    // selectPanelCategory(item) {
    //   this.showCategoryPanel = false;
    //   if (this.categoryPanelType === 'sub') {
    //     if (this.activeSubId === item.id) return;
    //     this.activeSubId = item.id;
    //     this.shop_cate_id = item.id;
    //     this.fetchData(true);
    //     this.fetchBrandList()
    //   } else {
    //     this.changeTopCategory(item.id);
    //   }
    // },
        // ✅ 面板里点某个分类：选中它并收起
    selectPanelCategory(item) {
      this.showCategoryPanel = false;
      if (this.categoryPanelType === 'sub') {
        if (this.activeSubId === item.id) return;
        this.activeSubId = item.id;
        this.shop_cate_id = item.id;

        // ✅ 文娱会员(5)/生活服务(18)：面板二级 = 卡券品牌，要同步 pids，且不请求普通品牌接口
        if (this.activeTopId === 5 || this.activeTopId === 18) {
          this.pids = item.id;
          this.fetchData(true);
          return;
        }

        this.fetchData(true);
        this.fetchBrandList()
      } else {
        this.changeTopCategory(item.id);
      }
    },


    scrollToLetter(letter) {
      if (!this.availableLetters.includes(letter)) return;
      this.activeLetter = letter;
      this.$nextTick(() => {
        const box = this.$refs.brandGroupBox;
        const el = box && box.querySelector('[data-letter="' + letter + '"]');
        if (box && el) box.scrollTop = el.offsetTop;
      });
    },

    // ✅ 获取品牌列表，按 A/B/C/D 分组
    async fetchBrandList() {
      try {

        const params = { platform: 0, shop_cate_id: this.shop_cate_id };
        if (this.platform !== 0) params.platform = this.platform;
        if (this.platform === 1 && this.jd_type !== '' && this.jd_type != null) {
          params.jd_type = this.jd_type;
        }
        const res = await ProductBrandList(params);
        if (res.code != 200) return;
        const data = res.data && res.data.data ? res.data.data : res.data;

        let groups = [];
        if (Array.isArray(data)) {
          // 格式1：平铺数组 [{ id, name, letter:'A' }]
          const map = {};
          data.forEach(b => {
            const letter = (b.letter || b.initial || b.abc || '#').toString().toUpperCase().charAt(0);
            if (!map[letter]) map[letter] = [];
            map[letter].push({ id: b.id, name: b.name || b.brand_name || b.title });
          });
          groups = Object.keys(map).sort().map(k => ({ letter: k, list: map[k] }));
        } else if (data && typeof data === 'object') {
          // 格式2：分组对象 { A:[{id,name}], B:[...] }
          groups = Object.keys(data).sort((a, b) => {
            if (a === '#') return 1;    // # 放最后
            if (b === '#') return -1;
            return a.localeCompare(b);
          }).map(k => ({
            letter: k,
            list: (data[k] || []).map(b => ({
              id: b.id,
              name: b.name || b.brand_name || b.title
            }))
          }));
        }
        this.brandGroups = groups;
      } catch (err) {
        console.error('获取品牌失败:', err);
      }
    },

    // ✅ 点击品牌（再点一次取消选中）
    changeBrand(id) {
      this.brandId = (this.brandId == id) ? '' : id;
    },
    changeBrand1(id) {
      this.pids = id;
      this.activeSubId = id;
      //  this.brandId = (this.brandId == id) ? '' : id;
    },


    buildFilterParams() {
      const p = {};
      if (this.platform !== 0) p.platform = this.platform;                       // 0=全部不过滤
      if (this.platform === 1 && this.jd_type != null && this.jd_type !== '') p.jd_type = this.jd_type; // 仅京东系有效
      if (this.brandId !== '' && this.brandId != null) p.brand_id = this.brandId;
      if (this.bottomPrice !== '' && this.bottomPrice != null) p.min_price = this.bottomPrice;
      if (this.highestPrice !== '' && this.highestPrice !== null) p.max_price = this.highestPrice;
      return p;
    },
    scrollToActiveTop(retry = 0) {
      this.$nextTick(() => {
        const container = this.$refs.topCategoryScroll;
        // 选「全部」时没有 active 分类项，直接结束，避免无谓重试
        if (this.activeTopId === 0) return;
        if (!container) {
          if (retry < 20) {
            setTimeout(() => this.scrollToActiveTop(retry + 1), 30);
          }
          return;
        }

        const activeEl = container.querySelector('.cat-item.active');
        if (!activeEl) {
          if (retry < 20) {
            setTimeout(() => this.scrollToActiveTop(retry + 1), 30);
          }
          return;
        }

        const containerWidth = container.offsetWidth;
        const elLeft = activeEl.offsetLeft;
        const elWidth = activeEl.offsetWidth;

        container.scrollTo({
          left: elLeft - containerWidth / 2 + elWidth / 2,
          behavior: 'smooth'
        });
      });
    },
    async fetchCategory() {
      try {
        const res = await categoryList({
          page: 1,
          limit: 100,
          pid: 0,
          with_children: 1,
          platform: this.platform
        });

        if (res.code === 200 || res.code === 0) {
          const rawData = res?.data?.data || res?.data || [];

          // 1. 提取所有平铺的子分类
          let allChildren = [];
          rawData.forEach(item => {
            if (item.children && item.children.length > 0) {
              allChildren = allChildren.concat(item.children);
            }
          });

          // 2. 格式化一级分类，并根据 pid 手动挂载 children
          this.categoryList = rawData.map(item => {
            const topId = Number(item.id);
            // 精准匹配 pid
            // const myChildren = allChildren
            //   .filter(child => Number(child.pid) === topId || Number(child.pid) === Number(item.id))
            //   .map(child => ({
            //     id: Number(child.id),
            //     pid: Number(child.pid),
            //     title: child.name || '',
            //     img: child.tbimg || ''
            //   }));
            const myChildren = (item.children || []).map(child => ({
              id: Number(child.id),
              pid: Number(child.pid) || topId,          // 没有 pid 就挂当前一级
              title: child.name || child.title || '',   // 兼容 name / title
              img: child.tbimg || child.img || ''       // 兼容 tbimg / img
            }));
            return {
              id: topId,
              pid: Number(item.pid),
              title: item.name || '',
              img: item.tbimg || '',
              children: myChildren
            };
          });

          // 3. 提取大分类（✅ 带上 img，模板才能显示图标）
          this.topCategories = this.categoryList.map(c => ({
            id: c.id,
            title: c.title,
            img: c.img
          }));

          // 4. 处理选中状态
          if (this.searchValue && this.searchValue.trim()) {
            this.activeTopId = 0;
            this.activeSubId = 0;
            this.updateSubCategories();
          } else if (this.shop_cate_id) {
            // 🚨 核心修复：这里直接调用 locateCategoryById 更新
            this.locateCategoryById(this.shop_cate_id);
          } else {
            this.activeTopId = 0;
            this.activeSubId = 0;
            this.updateSubCategories();
          }
        }
      } catch (err) {
        console.error('获取分类失败:', err);
      }
    },

    locateCategoryById(cateId) {
      const id = Number(cateId)

      if (!id) {
        this.activeTopId = 0
        this.activeSubId = 0
        this.updateSubCategories()
        return
      }

      // ✅ 一级优先：先匹配一级，避免 shop_cate_id=18 被文娱会员的二级「QQ绿钻」抢走
      // ✅ 一级优先：先匹配一级，避免 shop_cate_id=18 被文娱会员的二级「QQ绿钻」抢走
      const top = this.categoryList.find(c => Number(c.id) === id)
      if (top) {
        this.activeTopId = top.id
        // ✅ URL 带了 pid（二级 id）就高亮它，不让"默认第一个"把它覆盖
        const urlPid = Number(this.pids)
        const hasUrlSub = urlPid && (top.children || []).some(s => Number(s.id) === urlPid)
        this.activeSubId = hasUrlSub ? urlPid : 0
        this.updateSubCategories()
        return
      }


      // 再匹配二级
      for (const c of this.categoryList) {
        const sub = (c.children || []).find(s => Number(s.id) === id)
        if (sub) {
          this.activeTopId = c.id
          this.activeSubId = sub.id
          this.updateSubCategories()
          return
        }
      }

      if (this.topCategories.length > 0) {
        this.activeTopId = this.topCategories[0].id
        this.activeSubId = 0
        this.updateSubCategories()
      }
    },


    updateSubCategories() {
      if (this.activeTopId === 0) {
        this.subCategories = [];
        return;
      }
      const currentTop = this.categoryList.find(c => Number(c.id) === Number(this.activeTopId));
      if (currentTop && currentTop.children && currentTop.children.length > 0) {
        this.subCategories = currentTop.children;

        // ✅ 只有文娱会员(5)/生活服务(18)默认选中二级第一个，其他分类不走这段
        const topId = Number(this.activeTopId);
        if ((topId === 5 || topId === 18) && Number(this.activeSubId) === 0) {
          const first = currentTop.children[0];
          this.activeSubId = first.id;
          this.shop_cate_id = first.id;
          this.pids = first.id;
        }
      } else {
        this.subCategories = [];
      }
    },


    // 点击大分类
    changeTopCategory(id) {

      this.brandId = '';
      // 如果点的是同一个大分类且已经在“全部”，不重复请求
      if (this.activeTopId === id && this.activeSubId === 0) return;

      this.activeTopId = id;
      this.activeSubId = 0; // 小分类全部高亮
      this.shop_cate_id = id === 0 ? '' : id;
      this.pids = '';
      // 🚨 更新小分类 UI
      this.updateSubCategories();

      // 请求商品数据
      this.fetchData(true);
      this.scrollToActiveTop();
      // this.fetchBrandList()
       if (this.activeTopId !== 5 && this.activeTopId !== 18) {
        this.fetchBrandList()
      }

    },

    // 点击小分类
    changeSubCategory(id) {
      this.brandId = ''
      if (this.activeSubId === id) return
      this.activeSubId = id
      // 小分类切换后按小分类 id 请求
      this.shop_cate_id = id === 0 ? this.activeTopId : id
      this.pids = id === 0 ? '' : id;
      this.fetchData(true)
      // this.fetchBrandList()

      if (this.activeTopId !== 5 && this.activeTopId !== 18) {
        this.fetchBrandList()
      }

    },
    returnBack() {
      this.$router.go(-1);
    },

    // 统一请求入口
    fetchData(isReset = true) {

      if (isReset) {
        this.shopList = [];
        this.pageno = 1;
        this.isScroll = false;
      }

      // 取消上一次请求
      if (this.cancelTokenSource) {
        this.cancelTokenSource.cancel("取消重复请求");
        this.cancelTokenSource = null;
      }

      this.cancelTokenSource = axios.CancelToken.source();
      this.isFetching = true;

      // 判断使用哪个接口
      // 判断使用哪个接口
      const hasKeyword = this.searchValue && this.searchValue.trim();

      // ✅ 卡券分类：18=文娱(kaquan/wenyu)  5=生活服务(kaquan/shfw)
      // const cateId = Number(this.shop_cate_id);
      // const isKaquan = cateId === 18 || cateId === 5;
      // const isWenyu = cateId === 5;

      // 用 activeTopId 判断：点一级/二级时它始终是 5(文娱) 或 18(生活服务)
      const cateId = Number(this.activeTopId) || Number(this.shop_cate_id);
      const isKaquan = cateId === 5 || cateId === 18;
      const isWenyu = cateId === 5;



      const filterParams = this.buildFilterParams();
      let params = {};
      let apiMethod;

      if (isKaquan) {
        // ✅ 卡券接口：独立参数体系，不传 shop_cate_id / sort / order
        // apiMethod = isWenyu ? kaquanWenyu : kaquanShfw;
        if (isWenyu && !Array.isArray(this.allBrands)) this.getClassify();
        if (!isWenyu && !Array.isArray(this.allBrands1)) this.getClassify1();
        apiMethod = isWenyu ? kaquanWenyu : kaquanShfw;
        params = {
          pid: this.pids || '',
          type: this.synthesisId,                       // 1-5 与文档正好一一对应
          keyword: hasKeyword ? this.searchValue.trim() : '',
          minprice: this.bottomPrice || '',             // 文档必填，空也要传
          maxprice: this.highestPrice || '',            // 文档必填，空也要传
          page: this.pageno,
          limit: 10                                     // 和原列表每页条数保持一致
        };
      } else if (hasKeyword) {
        apiMethod = searchProduct;
        params = {
          has_shop_cate: 1,
          keyword: this.searchValue.trim(),
          page: this.pageno,
          limit: 10,
          sort: this.getSortType(),
          order: this.getSortOrder(),
          ...filterParams,
        };
      } else {
        apiMethod = productList;
        params = {
          has_shop_cate: 1,
          page: this.pageno,
          limit: 10,
          sort: this.getSortType(),
          order: this.getSortOrder(),
          ...filterParams,
        };
        if (this.shop_cate_id) {
          params.shop_cate_id = this.shop_cate_id;
        }
      }


      console.log('请求参数:', params, '使用接口:', hasKeyword ? 'searchProduct' : 'productList');

      // 执行请求
      apiMethod(params).then(res => {
        this.isFetching = false;

        if (res.code == 200) {
          const data = res.data || {};
          let list = data.data || [];          // const 改成 let
          this.total = data.total || 0;

          // ✅ 卡券字段对齐（isKaquan 在上面已定义，这里直接用）
          if (isKaquan && list.length) {
            list = list.map(item => ({
              ...item,                 // id / price / sku / img 原样带上
              fid: item.class1,        // 详情跳转用的分类id
              image: item.img,         // 图片别名
              name: item.title,        // 标题别名
              spec: item.gueige,       // 规格别名
              price: item.price,       // 价格
              sell_price: item.price
            }))
          }

          // 处理空数据
          if (!list || list.length === 0) {
            if (isReset) {
              this.shopList = [];
            }
            this.isScroll = true;
            return;
          }

          // 正常数据处理
          if (isReset) {
            this.shopList = list;
          } else {
            // 去重
            const existingIds = new Set(this.shopList.map(item => item.id));
            list.forEach(item => {
              if (!existingIds.has(item.id)) {
                this.shopList.push(item);
              }
            });
          }

          // 判断是否还有更多
          if (this.shopList.length >= this.total || list.length < 10) {
            this.isScroll = true;
          }
        }
      }).catch(err => {
        this.isFetching = false;
        if (axios.isCancel(err)) return;
        console.error('请求失败:', err);
      });
    },

    // 获取排序类型
    getSortType() {
      switch (this.synthesisId) {
        case 1: return 'px';      // 综合
        case 2: return 'sales';   // 销量
        case 3: return 'new';     // 新品
        case 4: return 'price';   // 价格从低到高
        case 5: return 'price';   // 价格从高到低
        default: return 'px';
      }
    },

    // 获取排序方向
    getSortOrder() {
      switch (this.synthesisId) {
        case 2: return 'desc';    // 销量从高到低
        case 4: return 'asc';     // 价格从低到高
        case 5: return 'desc';    // 价格从高到低
        default: return 'desc';
      }
    },

    // 切换排序
    changeSynthesis(id) {
      if (this.synthesisId === id) return;
      this.synthesisId = id;
      this.showSynthesis = false;
      this.fetchData(true);
    },

    // 切换价格排序
    changePrice() {
      if (this.synthesisId == 4) {
        this.synthesisId = 5;  // 价格从高到低
      } else {
        this.synthesisId = 4;  // 价格从低到高
      }
      this.fetchData(true);
    },

    // 切换平台
    changePlatform(id) {
      this.platform = id;
      if (id !== 1) this.jd_type = '';   // ✅ 切非京东时清空细分

      this.activeTopId = 0;
      this.activeTopObj = null;   // 加上
      this.activeSubId = 0;
      this.shop_cate_id = '';
      this.fetchCategory();
      this.fetchData(true);
    },

    // 搜索
    search() {
      if (this.timer) clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        this.fetchData(true);
        this.timer = null;
      }, 600);
    },

    // 完成筛选
    complete() {

      this.fetchData(true);
      this.showAll = false;
    },

    // 重置筛选
    resetting() {
      this.pids = '';
      this.platform = 0;
      this.jd_type = '';      // ✅
      this.brandId = '';      // ✅
      this.bottomPrice = '';
      this.highestPrice = '';
      this.fetchData(true);
    },

    // 滚动加载
    handleScroll(e) {
      const { scrollTop, clientHeight, scrollHeight } = e.target;
      if (scrollHeight - scrollTop - clientHeight < 50) {
        this.onLoadMore();
      }
    },

    onLoadMore() {
      if (this.isFetching || this.isScroll) return;
      this.pageno++;
      this.fetchData(false);
    },
  },
  async created() {
    // keyword
    const kw = this.$route.query.keyword || '';
    this.searchValue = kw;

    const shopCateId = this.$route.query.shop_cate_id || '';
    this.shop_cate_id = shopCateId ? Number(shopCateId) : '';

    this.pids = this.$route.query.pid || '';


    console.log('productList 读到 shop_cate_id =', shopCateId, '类型 =', typeof shopCateId)
    console.log('this.shop_cate_id =', this.shop_cate_id)
    // platform
    const platform = this.$route.query.platform;
    this.platform = (platform !== undefined && platform !== '') ? Number(platform) : 0;

    const jdType = this.$route.query.jd_type;
    this.jd_type = (jdType !== undefined && jdType !== '') ? Number(jdType) : '';

    // ✅ 新增：品牌 / 价格区间
    const brandId = this.$route.query.brand_id;
    this.brandId = (brandId !== undefined && brandId !== '') ? Number(brandId) : '';
    const minPrice = this.$route.query.min_price;
    const maxPrice = this.$route.query.max_price;
    this.bottomPrice = (minPrice !== undefined && minPrice !== '') ? String(minPrice) : '';
    this.highestPrice = (maxPrice !== undefined && maxPrice !== '') ? String(maxPrice) : '';

    // await this.fetchCategory();
    // this.fetchBrandList();
    // this.fetchData(true);

    await this.fetchCategory();
    // 卡券分类用 allBrands/allBrands1，不需要普通品牌列表
    if (this.activeTopId !== 5 && this.activeTopId !== 18) {
      this.fetchBrandList();
    }
    this.fetchData(true);


    // 分类树拿到后，DOM 更新完，滚一次
    this.$nextTick(() => {
      this.scrollToActiveTop();
    });
  },

  watch: {
    '$route.query': {
      handler(newQuery) {
        const kw = newQuery.keyword || '';
        const raw = newQuery.shop_cate_id || '';
        const newId = raw ? Number(raw) : '';
        const newPid = newQuery.pid || '';



        const platform = newQuery.platform;
        const newPlatform = (platform !== undefined && platform !== '') ? Number(platform) : 0;
        const jdType = newQuery.jd_type;
        const newJdType = (jdType !== undefined && jdType !== '') ? Number(jdType) : '';
        const brandId = newQuery.brand_id;
        const newBrandId = (brandId !== undefined && brandId !== '') ? Number(brandId) : '';
        const minPrice = newQuery.min_price;
        const maxPrice = newQuery.max_price;
        const newMinPrice = (minPrice !== undefined && minPrice !== '') ? String(minPrice) : '';
        const newMaxPrice = (maxPrice !== undefined && maxPrice !== '') ? String(maxPrice) : '';

        // 全部筛选条件都没变才跳过
        if (
          newId === this.shop_cate_id && !kw &&
          newPlatform === this.platform && newJdType === this.jd_type &&
          newBrandId === this.brandId &&
          newMinPrice === this.bottomPrice && newMaxPrice === this.highestPrice &&
          newPid === this.pids // ✅ 新增这一行

        ) return;

        this.searchValue = kw;
        this.platform = newPlatform;
        this.jd_type = newJdType;
        this.brandId = newBrandId;
        this.bottomPrice = newMinPrice;
        this.highestPrice = newMaxPrice;
        this.shop_cate_id = newId;
        this.pids = newPid;
        if (kw && !newId) {
          this.activeTopId = 0;
          this.activeSubId = 0;
          this.updateSubCategories();
        } else {
          this.locateCategoryById(newId);
        }

        // this.fetchData(true);
        // this.fetchBrandList();

        this.fetchData(true);
        if (this.activeTopId !== 5 && this.activeTopId !== 18) {
          this.fetchBrandList();
        }
        this.$nextTick(() => { this.scrollToActiveTop(); });
      }

    }
  },
  activated() {
    this.$nextTick(() => {
      this.scrollToActiveTop();
    });
  },
  mounted() {
    this.$nextTick(() => {
      this.scrollToActiveTop()
    })

    // this.getClassify()
    // this.getClassify1()
  },
  beforeDestroy() {
    // 清理定时器
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }

    // 取消未完成的请求
    if (this.cancelTokenSource) {
      this.cancelTokenSource.cancel("组件销毁");
      this.cancelTokenSource = null;
    }
  },
}
</script>

<style scoped lang="less">
.location {
  background-color: #F0F0F0;
  min-height: 100vh;
  box-sizing: border-box;
}

.topBox {
  position: relative;
  z-index: 999;
}

.topBox .searchValue {
  width: 95%;
}

.topBox .van-search {
  padding-bottom: 6px;
  padding-top: 6px;
  padding-right: 5px;
}

.topBox .van-search .van-cell {
  background-color: transparent;
}

.topBox .van-search__content {
  background-color: #F6F6F6;
  border-radius: 30px;
}

.topBox .pTop {
  background-color: #ffffff;
  padding: 10px 8px 2px 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-left: 10px;
}

.topBox .pTop .icon {
  width: 5%;
  color: #717171;
  padding-top: 3px;
}

.centerBox .sort {
  background: #ffffff;
  display: flex;
  justify-content: space-between;
  margin-top: 2px;
  padding: 8px 20px;
}

.centerBox .comprehensive {
  display: flex;
  align-items: center;
  font-size: 15px;
  gap: 3px;
  color: #CA4041;
  font-weight: bold;
  cursor: pointer;
}

.centerBox .down {
  padding-top: 3px;
  width: 12px;
}

.centerBox .down .img {
  width: 12px;
  height: 12px;
}

.centerBox .listBox {
  display: block;
  justify-content: space-between;
  margin-top: 10px;
  padding: 0px 10px 10px;
  gap: 8px 0px;
  height: calc(100vh - 120px);
  overflow: auto;
}

.centerBox .listBox .shopList {
  width: 49%;
}

/* 空状态 */
.empty-state {
  width: 100%;
  text-align: center;
  padding: 40px 0;
}

/* 加载更多 */
.loading-more {
  width: 100%;
  text-align: center;
  padding: 20px 0;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* 没有更多 */
.no-more {
  width: 100%;
  text-align: center;
  padding: 20px 0;
  color: #999;
  font-size: 12px;
}

/* 弹窗样式 */
.popupBox .van-popup--bottom {
  max-height: 90vh;
  background-color: #FFFFFF !important;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
}

.popupBox .close {
  position: absolute;
  top: 13px;
  right: 13px;
}

.popupBox .popup {
  padding: 15px;
}

.popupBox .title {
  font-weight: bold;
  text-align: center;
  font-size: 17px;
}

.popupBox .titleItem {
  font-weight: bold;
  font-size: 15px;
}

.popupBox .listItem {
  margin-top: 20px;
}

.popupBox .priceBox {
  width: 90%;
  margin: 18px auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
}

.popupBox .priceBox .inpBox {
  background-color: #F6F6F6;
  border-radius: 30px;
  height: 35px;
  font-size: 13px;
  flex: 1;
}

.popupBox .priceBox .inpBox .inp {
  border: none;
  background-color: transparent;
  text-align: center;
  width: 100%;
  height: 100%;
}

.popupBox .footer {
  margin: auto;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  width: 90%;
  border-radius: 30px;
  overflow: hidden;
  margin-top: 50px;
}

.popupBox .resetting {
  background-image: linear-gradient(to right, #FFAA73, #FF8330);
  color: white;
  padding: 10px;
  box-sizing: border-box;
  width: 50%;
  text-align: center;
  cursor: pointer;
}

.popupBox .complete {
  background-image: linear-gradient(to right, #E71D1E, #FA0707);
}

.brandBox {
  display: flex;
  flex-wrap: wrap;
  margin-top: 18px;
  gap: 10px;
}

.brandBox .sortText {
  color: #646464;
  background-color: #F6F6F6;
  white-space: nowrap;
  padding: 5px 15px 6px;
  border-radius: 30px;
  font-size: 13px;
  min-width: 21%;
  text-align: center;
  cursor: pointer;
}

.brandBox .sortText1 {
  color: #CD3638;
  background-color: #FFE3E0;
}

/* 综合排序弹窗 */
.popupBox1 .van-popup--top {
  width: 100%;
  border-bottom-left-radius: 10px;
  border-bottom-right-radius: 10px;
}

.popupBox1 .synthesisItem {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 15px;
  font-size: 12px;
  cursor: pointer;
}

.popupBox1 .addRegion {
  color: #D25053;
}

.listBox::-webkit-scrollbar {
  display: none;
}


/* ============ 分类栏：滚动区 + 右侧固定「全部」 ============ */
.category-bar-inner {
  display: flex;
  align-items: flex-start;
  background: #fff;
  padding-bottom: 4px;
}

/* 右侧固定「全部」按钮 */
.bar-all-btn {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #333;
  transition: all 0.2s;

  span {
    margin-top: 2px;
  }

  &.active {
    color: #777777;
    // font-weight: 600;
  }
}

.top-all-btn {
  width: 22px;
  text-align: center;
  padding: 2px 0 8px;
  font-size: 12px;
  box-shadow: -6px 0 8px -4px rgba(0, 0, 0, 0.06);
  /* 左侧轻微阴影，和滚动区区分 */
}

.sub-all-btn {
  width: 22px;
  text-align: center;
  padding: 5px 0;
  font-size: 12px;
  box-shadow: -6px 0 8px -4px rgba(0, 0, 0, 0.06);
}

/* ============ 大分类横向滚动 ============ */
.top-category-bar {
  padding: 0;
  overflow: hidden;
  // border-bottom: 1px solid #f5f5f5;

  .category-scroll {
    flex: 1;
    min-width: 0;
    display: flex;
    overflow-x: auto;
    white-space: nowrap;
    padding: 0 10px;
    gap: 8px;

    &::-webkit-scrollbar {
      display: none;
    }

    scrollbar-width: none;

    .cat-item {
      flex-shrink: 0;
      padding: 2px 6px;
      font-size: 12px;
      color: #333;
      cursor: pointer;
      transition: all 0.2s;

      /* 图标 + 文字上下排列 */
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;

      .cat-img {
        width: 32px;
        height: 32px;
        object-fit: contain;
        border-radius: 50%;
        background: #fff;
        padding: 2px;
        box-sizing: border-box;
        transition: all 0.2s;
      }

      .cat-name {
        margin-top: 4px;
        color: #222222;
        background-color: #f7f7f7;
        padding: 2px 6px;
        border-radius: 10px;
        transition: all 0.2s;
      }

      /* 选中：图标放大描边 + 文字高亮 */
      &.active {
        .cat-img {
          background: #fff;
          transform: scale(1.12);
          box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.85);
        }

        .cat-name {
          color: #fff;
          background: linear-gradient(135deg, #FF6B6B, #ED3137);
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
        }
      }
    }
  }
}

/* ============ 小分类横向滚动 ============ */
.sub-category-bar {
  padding: 0px 0px 4px 0;
  overflow: hidden;

  .sub-scroll {
    flex: 1;
    min-width: 0;
    display: flex;
    overflow-x: auto;
    white-space: nowrap;
    padding: 0 10px;
    gap: 8px;

    &::-webkit-scrollbar {
      display: none;
    }

    scrollbar-width: none;

    .sub-item {
      flex-shrink: 0;
      padding: 5px 12px;
      font-size: 13px;
      color: #666;
      background: #f7f7f7;
      border-radius: 14px;
      cursor: pointer;
      transition: all 0.2s;

      /* 图标 + 文字上下排列 */
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;

      .sub-img {
        width: 20px;
        height: 20px;
        object-fit: contain;
        border-radius: 50%;
        background: #fff;
        padding: 2px;
        box-sizing: border-box;
        transition: all 0.2s;
      }

      .sub-name {
        line-height: 1.2;
        transition: all 0.2s;
        padding-top: 5px;
        font-size: 12px;
      }

      /* 选中：整块高亮 + 图标放大描边 */
      &.active {
        background: linear-gradient(135deg, #FFE3E0, #FFD0CC);
        color: #CD3638;

        .sub-img {
          transform: scale(1.12);
          box-shadow: 0 0 0 2px rgba(205, 54, 56, 0.25);
        }

        .sub-name {
          color: #CD3638;
        }
      }
    }
  }
}

/* ============ 全部分类网格面板 ============ */
.all-category-panel {
  position: absolute;
  width: 94%;
  left: 0;
  top: 50px;
  background: #fff;
  padding: 16px 10px 8px;

  .panel-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 16px 0;
  }

  .panel-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;

    .panel-icon {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 16px;
      overflow: hidden;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 50%;
      }
    }

    .panel-all {
      background: linear-gradient(135deg, #FF6B6B, #ED3137);
    }

    .panel-name {
      margin-top: 6px;
      font-size: 12px;
      color: #333;
      text-align: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }
  }

  .panel-footer {
    margin-top: 18px;
    padding: 10px 0 4px;
    text-align: center;
    color: #999;
    font-size: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    cursor: pointer;
  }
}

.all-category-panel.subClss {

  top: 127px !important;
}

.brandSearch {
  margin-top: 10px;
}

.brandSearchInput {
  width: 100%;
  box-sizing: border-box;
  height: 34px;
  padding: 0 14px;
  border: none;
  border-radius: 30px;
  background: #F6F6F6;
  font-size: 13px;
}

.brandGroupBox {
  margin-top: 12px;
  max-height: 50vh;
  /* 原来 220px 太矮，加高 */
  overflow-y: auto;
}

.brandGroup {
  margin-bottom: 10px;

  .letter {
    position: sticky;
    /* 字母吸顶，滚动时能看到当前在哪个字母 */
    top: 0;
    z-index: 2;
    background: #fff;
    color: #999;
    font-size: 13px;
    font-weight: bold;
    padding: 4px 0;
    border-bottom: 1px solid #eee;
  }
}

/* 品牌名太长会撑破布局，截断成省略号 */
.brandBox .sortText {
  flex: 0 0 calc(25% - 8px);
  min-width: 0;
  padding: 5px 8px;
  box-sizing: border-box;
  overflow: hidden;
  text-overflow: ellipsis;
}

.no-brand {
  text-align: center;
  color: #999;
  font-size: 12px;
  padding: 20px 0;
}

.brandListWrap {
  position: relative;
}

.brandGroupBox {
  max-height: 50vh;
  overflow-y: auto;
  padding-right: 24px;
  position: relative;
  /* 关键！offsetTop 靠它算 */
}

.letterIndex {
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 18px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 9;
  font-size: 11px;
  line-height: 14px;
  user-select: none;

  div {
    cursor: pointer;
    color: #666;

    &.active {
      color: #CD3638;
      font-weight: bold;
    }

    &.disabled {
      color: #ddd;
      pointer-events: none;
    }
  }
}
</style>
