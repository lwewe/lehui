<template>
  <div class="memberindex">
    <NProgress v-if="loadingflag" />
    
    <div class="memberBox">
      <!-- 品牌横向列表：高亮首页跳转过来的对应品牌 -->
      <div class="brand-scroll-box" v-if="brandList.length > 0" ref="brandBox">
        <div 
          class="brand-item" 
          v-for="item in brandList" 
          :key="item.id || 'all'"
          :class="{ 'brand-active': activeBrandId === item.id }"
          @click="handleBrandClick(item.id)"
        >
          <p>{{ item.title }}</p>
        </div>
      </div>
    </div>

    <div v-if="flgs" class="noneTxt">暂无数据</div>
    <div class="list-wrap">
      <List :Kaquanlist="qitalist"></List>
    </div>
    <div v-if="loadingMore" class="loadmore-txt">加载中...</div>
    <div v-if="finished && qitalist.length > 0" class="loadmore-txt">没有更多了</div>
  </div>
</template>

<script>
import List from "../member/List.vue";
import { kaquanIndex, kaquanBrand, kaquanList } from "@/api/lehuifilm";

export default {
  components: { List },
  data() {
    return {
      classifyList: [],
      allBrands: [],          // 首页同源的 video_brand，用于兜底补齐品牌
      activeCategoryId: null,

      brandList: [],
      activeBrandId: '',      // 接收首页传来的 pid，'' 代表全部

      qitalist: [],
      pageno: 1,
      pagesize: 20,
      listLoading: false,
      loadingMore: false,
      finished: false,

      flgs: false,
      loadingflag: true
    };
  },
  methods: {
    getClassify() {
      kaquanIndex({}).then(res => {
        if (res.code == 200) {
          this.classifyList = res.data.classify || [];
          this.allBrands = res.data.video_brand || [];

          const routeFid = this.$route.query.fid;
          const routePid = this.$route.query.pid;

          if (routeFid !== undefined && routeFid !== '' && routeFid !== null) {
            this.activeCategoryId = parseInt(routeFid);
          } else if (this.classifyList.length > 0) {
            this.activeCategoryId = this.classifyList[0].id;
          }

          // 关键：首页品牌图标的 pid 在这里接收，赋给 activeBrandId
          if (routePid !== undefined && routePid !== '' && routePid !== null) {
            this.activeBrandId = String(routePid);
          }

          if (this.activeCategoryId) {
            this.getBrandList();
            this.reloadList();
            this.scrollToActiveTab();
          }
        }
        this.loadingflag = false;
      }).catch(() => {
        this.loadingflag = false;
      });
    },

    handleCategoryClick(id, index) {
      this.activeCategoryId = id;
      this.activeBrandId = ''; // 切换分类回到「全部」
      this.getBrandList();
      this.reloadList();

      if (index > 4) {
        setTimeout(() => {
          if (this.$refs.categoryList) {
            this.$refs.categoryList.scrollLeft = 80 * (index - 2);
          }
        }, 100);
      }
    },

    getBrandList() {
      kaquanBrand({
        fid: this.activeCategoryId,
        page: 1,
        limit: 50
      }).then(res => {
        if (res.code == 200) {
          let list = (res.data.data || []).map(item => ({
            ...item,
            id: String(item.id)
          }));

          // 首页跳转过来的品牌若不在接口列表里，用同源的 video_brand 补进去，保证能高亮
          if (this.activeBrandId && !list.some(item => item.id === this.activeBrandId)) {
            const target = this.allBrands.find(b => String(b.id) === this.activeBrandId);
            if (target) {
              list.unshift({
                id: String(target.id),
                title: target.title,
                img: target.img
              });
            }
          }

          this.brandList = [{ id: '', title: '全部' }, ...list];
          this.scrollToActiveBrand();
        }
      });
    },

    // 点击品牌 tab：再点一次取消回「全部」
    handleBrandClick(pid) {
      this.activeBrandId = this.activeBrandId === pid ? '' : pid;
      this.reloadList();
    },

    // 重置并加载第一页
    reloadList() {
      this.pageno = 1;
      this.finished = false;
      this.qitalist = [];
      this.getList(false);
    },

    // isLoadMore: true = 上拉加载下一页
    getList(isLoadMore = false) {
      if (this.listLoading || (isLoadMore && this.finished)) return;
      this.listLoading = true;
      if (isLoadMore) {
        this.pageno += 1;
        this.loadingMore = true;
      } else {
        this.loadingflag = true;
      }

      kaquanList({
        fid: this.activeCategoryId,
        pid: this.activeBrandId,
        page: this.pageno,
        limit: this.pagesize
      }).then(res => {
        this.listLoading = false;
        this.loadingMore = false;
        this.loadingflag = false;
        if (res.code == 200) {
          const list = res.data.data || [];
          if (isLoadMore) {
            const ids = new Set(this.qitalist.map(item => item.id));
            this.qitalist = this.qitalist.concat(list.filter(item => !ids.has(item.id)));
          } else {
            this.qitalist = list;
          }
          this.flgs = this.qitalist.length === 0;
          if (list.length < this.pagesize) {
            this.finished = true;
          }
        }
      }).catch(() => {
        this.listLoading = false;
        this.loadingMore = false;
        this.loadingflag = false;
        if (isLoadMore) this.pageno -= 1;
      });
    },

    // 滚动到底加载下一页
    handleScroll() {
      if (this.listLoading || this.loadingMore || this.finished) return;
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const clientHeight = document.documentElement.clientHeight || window.innerHeight;
      const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
      if (scrollTop + clientHeight >= scrollHeight - 80) {
        this.getList(true);
      }
    },

    // 把选中的品牌滚动到可视区中间
    scrollToActiveBrand() {
      this.$nextTick(() => {
        const box = this.$refs.brandBox;
        if (!box || !this.activeBrandId) return;
        const active = box.querySelector('.brand-active');
        if (active) {
          active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
      });
    },

    scrollToActiveTab() {
      if (!this.activeCategoryId || !this.$refs.categoryList) return;
      const activeElement = this.$refs.categoryList.querySelector('.category-item.active');
      if (activeElement) {
        activeElement.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center'
        });
      }
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll, { passive: true });
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll);
  },
  created() {
    this.getClassify();
  }
};
</script>

<style scoped lang="less">
.memberindex {
  background-color: #180044;
  min-height: 100vh;
  box-sizing: border-box;
  padding-bottom: 10px;
}

.memberBox {
  padding: 10px 0 0px 10px;
}

.category-container {
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 10px 0;
  &::-webkit-scrollbar { display: none; }
}

.category-list {
  display: flex;
  color: rgba(255, 255, 255, 0.7);
  white-space: nowrap;
}

.category-item {
  padding-right: 16px;
  margin-right: 10px;
  cursor: pointer;
  position: relative;
  font-size: 15px;
  &.active {
    color: #ffffff;
    font-weight: bold;
    span {
      position: absolute;
      bottom: -10px;
      left: 20%;
      background: linear-gradient(to right, #dd3f6a, #dc495c);
      width: 30px;
      height: 6px;
      border-radius: 60px;
    }
  }
}

.brand-scroll-box {
  display: flex;
  overflow-x: auto;
  padding: 0px 0 0px 0;
  &::-webkit-scrollbar { display: none; }
  
  .brand-item {
    flex-shrink: 0;
    width: 60px;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-right: 15px;
    cursor: pointer;
    opacity: 0.7;
    transition: all 0.3s;

    img {
      width: 40px;
      height: 40px;
      object-fit: contain;
      margin-bottom: 6px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.1);
      padding: 4px;
    }

    p {
      font-size: 12px;
      color: #fff;
      text-align: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 100%;
    }

    &.brand-active {
      opacity: 1;
      img {
        background: rgba(255, 255, 255, 0.3);
        border: 1px solid #dc495c;
      }
      p {
        font-weight: bold;
        color: #dc495c;
      }
    }
  }
}

.noneTxt {
  width: 100%;
  text-align: center;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
  padding-top: 50px;
}

.loadmore-txt {
  text-align: center;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  padding: 12px 0;
}

.list-wrap {
  padding: 0px;
}
</style>
