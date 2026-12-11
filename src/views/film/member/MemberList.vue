<template>
  <div class="MemberList">
    <div class="listBox" ref="listBox">
      <!-- 如果会员展开，显示全部；否则显示前 9 个 -->
      <div 
        v-for="(item,index) in (memberShow ? applist : applist.slice(0,9))" 
        :key="item.id" 
        class="appItem" 
        @click="toClass(item.id,index)"
      >
        <div class="memberLogo">
          <img class="img" :src="item.img" alt="">
        </div>
        <div class="title">{{ item.title }}</div>
      </div>

      <!-- 更多按钮 -->
      <div class="appItem" v-if="applist.length > 9 && !memberShow" @click="memberShow = true">
        <div class="memberLogo">
          <!-- 这里使用本地图片，请确保路径正确；如果不需要图片，可以用文字代替 -->
          <div class="more-text">+</div>
        </div>
        <div class="title">更多</div>
      </div>

      <!-- 收起按钮 -->
      <div class="appItem" v-if="applist.length > 9 && memberShow" @click="memberShow = false">
        <div class="memberLogo">
          <div class="more-text">-</div>
        </div>
        <div class="title">收起</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "MemberList",
  // 核心修复：设置默认值，避免 undefined 报错
  props: {
    applist: {
      type: Array,
      default: () => []
    },
    change: {
      type: [String, Number],
      default: 1
    }
  },
  data() {
    return {
      memberShow: false, // 默认不展开
    }
  },
  methods: {
    toClass(id, index) {
      // 路径修正：改为实际路由
      this.$router.push({ path: '/memberClassfilm', query: { pid: id } })
    }
  }
}
</script>

<style scoped lang="less">
.MemberList {
  width: 100%;
}

.listBox {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  width: 100%;
  padding: 0;
}

.appItem {
  width: 20%; /* 一行 5 个 */
  padding: 8px 0;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.memberLogo {
  width: 36px;
  height: 36px;
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  .img {
    width: 100%;
    height: 100%;
    object-fit: contain; /* 保证 logo 不变形 */
    display: block;
  }

  .more-text {
    font-size: 24px;
    color: #999;
    line-height: 1;
  }
}

.title {
  font-size: 12px;
  text-align: center;
  color: #5A5A5A;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
}
</style>