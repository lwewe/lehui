<template>
  <div class="memberindex">
    <NProgress v-if="loadingflag" />
    
    <div class="topIndex">
      <!-- 1. 顶部 4 个大图 (classify) -->
      <div class="classify-box">
        <div
          v-for="(item, index) in classify"
          :key="item.id"
          @click="goClass(item)"
          class="classify-item"
        >
          <img class="img" :src="item.img" :alt="item.title" />
        </div>
      </div>

      <!-- 2. 中间的 brand 图标 (video_brand)，全部展示 -->
      <div class="brand-box">
        <div 
          class="brand-item" 
          v-for="(item, index) in brandList" 
          :key="item.id"
          @click="goBrand(item)"
        >
          <div class="logo">
            <img :src="item.img" alt="">
          </div>
          <div class="title">{{ item.title }}</div>
        </div>
      </div>
    </div>

    <!-- 3. 底部的两列卡券列表 (kaquan/list) -->
    <div class="list-wrap">
      <List :Kaquanlist="qitalist"></List>
    </div>
  </div>
</template>

<script>
// 引用路径注意核对，如果是放在 views/film/member/ 下，请用 @/views/film/member/
import List from "../member/List.vue";
import MemberList from "../member/MemberList.vue"; 
import { kaquanIndex, kaquanList } from "@/api/lehuifilm"; // 确保 api 里是这俩名字

export default {
  components: { List, MemberList },
  data() {
    return {
      classify: [],   // 顶部大图
      brandList: [],  // 品牌图标
      qitalist: [],   // 底部卡券列表
      pageno: 1,
      pagesize: 20,
      loadingflag: true,
    };
  },
  methods: {
    // 获取首页分类和品牌
    getKaquanIndex() {
      kaquanIndex({}).then((res) => {
        this.loadingflag = false;
        if (res.code == 200) {
          this.classify = res.data.classify || [];
          this.brandList = res.data.video_brand || [];
        }
      }).catch(() => {
        this.loadingflag = false;
      });
    },

    // 获取列表数据
    getAllKaquanlist() {
      kaquanList({
        fid:'',
        pid:'',
        page: this.pageno + "",
        limit: this.pagesize + "",
      }).then((res) => {
        if (res.code == 200) {
          // 注意：列表数据在 res.data.data 里
          this.qitalist = res.data.data || [];
          this.loadingflag = false;
        }
      }).catch(() => {
        this.loadingflag = false;
      });
    },

    // 点击顶部大图跳转
    goClass(item) {
      this.$router.push({ path: "/memberClassfilm", query: { fid: item.id } });
    },
    
    // 点击品牌图标跳转
    goBrand(item) {
      this.$router.push({ path: "/memberClassfilm", query: { pid: item.id, fid: item.class1 } });
    }
  },
  created() {
    this.getKaquanIndex();
    this.getAllKaquanlist();
  },
};
</script>

<style scoped lang="less">
.memberindex {
  background-color: #f7f7f7;
  min-height: 100vh;
  box-sizing: border-box;
  padding-bottom: 10px;
}

.topIndex {
  background: linear-gradient(to bottom, #ff6997, #fbe7e8, #f7f7f7);
  padding: 10px 10px 0;
}

/* 1. 顶部 4 个分类大图 */
.classify-box {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;

  .classify-item {
    flex: 1;
    width: 0; /* 均分 */
    border-radius: 8px;
    overflow: hidden;
    
    .img {
      width: 100%;
      height: auto;
      display: block;
      object-fit: cover;
    }
  }
}

/* 2. 中间品牌图标 */
.brand-box {
  background-color: #ffffff;
  border-radius: 8px;
  width: 100%;
  padding: 10px 5px;
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap; /* 自动换行 */
  margin-bottom: 10px;

  .brand-item {
    width: 20%; /* 一行 5 个 */
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 8px 0;
    cursor: pointer;

    .logo {
      width: 36px;
      height: 36px;
      margin-bottom: 4px;

      img {
        width: 100%;
        height: 100%;
        object-fit: contain; /* 保证 logo 不变形 */
        display: block;
      }
    }

    .title {
      font-size: 12px;
      color: #333;
      text-align: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 100%;
    }
  }
}

/* 3. 底部列表容器 */
.list-wrap {
  padding:  0px;
}
</style>