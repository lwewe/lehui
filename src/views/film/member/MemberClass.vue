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
          <img v-if="getBrandImg(item)" :src="getBrandImg(item)" />
          <span>{{ item.title }}</span>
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

      // 「全部」的内置图标（白色四宫格，无需图片资源）
      allBrandIcon:
        "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cpath%20fill%3D%22%23ffffff%22%20d%3D%22M3%203h8v8H3zm10%200h8v8h-8zM3%2013h8v8H3zm10%200h8v8h-8z%22%2F%3E%3C%2Fsvg%3E",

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
    // 兼容后端不同的图标字段名
    getBrandImg(item) {
      return item.img || item.icon || item.logo || item.pic || item.image || "";
    },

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

          // 首页品牌图标的 pid 在这里接收，赋给 activeBrandId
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

          // 「全部」也带上图标
          this.brandList = [
            { id: '', title: '全部', img: this.allBrandIcon },
            ...list
          ];
          this.scrollToActiveBrand();
        }
      });
    },

    // 点击品牌 tab：点当前已激活品牌保持固定；先定位再刷列表
    handleBrandClick(pid) {
      if (this.activeBrandId === pid) return;
      this.activeBrandId = pid;
      // 先滚动定位，避免随后列表刷新冲掉滚动位置
      this.scrollToActiveBrand();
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
          // 列表重渲染后再校准一次，确保停在选中的品牌
          if (!isLoadMore) {
            this.$nextTick(() => this.scrollToActiveBrand());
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

    // 把选中的品牌水平滚动到可视区中间（即时滚动，不受布局变化影响）
    scrollToActiveBrand() {
      this.$nextTick(() => {
        const box = this.$refs.brandBox;
        if (!box) return;
        // 未选中品牌时回到开头（「全部」）
        if (!this.activeBrandId) {
          box.scrollLeft = 0;
          return;
        }
        const active = box.querySelector('.brand-active');
        if (!active) return;

        const boxRect = box.getBoundingClientRect();
        const activeRect = active.getBoundingClientRect();
        const delta =
          (activeRect.left - boxRect.left) - (box.clientWidth - activeRect.width) / 2;
        // 即时赋值，不用 smooth（动画会被列表重渲染打断）
        box.scrollLeft = box.scrollLeft + delta;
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
  position: relative; /* 让 .brand-item 的 offsetLeft 相对本容器，滚动计算才准确 */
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
      width: 20px;
      height:20px;
      object-fit: contain;
      margin-bottom: 0px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.1);
      padding: 4px;
    }

    span {
      font-size: 12px;
      color: #fff;
      text-align: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 100%;
      padding-top: 6px;
    }

    &.brand-active {
      opacity: 1;
      img {
        background: rgba(255, 255, 255, 0.3);
        border: 1px solid #dc495c;
      }
      span {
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
