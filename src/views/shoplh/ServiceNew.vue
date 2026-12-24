<template>
  <div class="bg">
    <div class="banner" v-if="topImg">
      <img :src="topImg" class="topImg" alt="便民服务" @click="handleBannerClick">
    </div>

    <div class="content-bg">
      <!-- 第一组：左侧一张大图 + 右侧两张小图 -->
      <div class="group-one" v-if="serviceList.length">
        <div class="big-card" @click="handleItemClick(serviceList[0])">
          <img :src="serviceList[0].banner" alt="icon" class="card-img">
        </div>

        <div class="right-col">
          <div
            class="small-card"
            v-for="item in serviceList.slice(1, 3)"
            :key="item.id"
            @click="handleItemClick(item)"
          >
            <img :src="item.banner" alt="icon" class="card-img">
          </div>
        </div>
      </div>

      <!-- 第二组：两列两行 -->
      <div class="group-two" v-if="serviceList.length > 3">
        <div
          class="grid-card"
          v-for="item in serviceList.slice(3)"
          :key="item.id"
          @click="handleItemClick(item)"
        >
          <img :src="item.banner" alt="icon" class="card-img">
        </div>
      </div>



      
    </div>
  </div>
</template>

<script>
import { getIndexService } from "@/api/lhjdtm";

import { getZhongshihuaLoginUrl } from "@/api/zhongshihua";
import { getJiudianLoginUrl } from "@/api/jiudian";
import { getDacheLoginUrl } from "@/api/dache";

import { getTuanyouLoginUrl } from "@/api/tuanyou";
export default {
  name: "ConvenienceService",
  data() {
    return {
      topImg: '',
      serviceList: [],
      isGettingLocation: false,
    }
  },
  mounted() {
    this.fetchData()
  },
  methods: {
    async fetchData() {
      try {
        const res = await getIndexService()

        if (res.code === 200) {
          const data = res.data

          if (data.banner && data.banner.img) {
            this.topImg = data.banner.img
          }

          this.serviceList = data.service || []
        }
      } catch (error) {
        console.error('获取便民服务数据失败:', error)
      }
    },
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
    handleItemClick(item) {
      console.log("点击了服务卡片:", item);
      const id = Number(item.id);
      if (id === 117) {
        // this.$toast('测试中~');
 return this.goToTuanyou()
        return
      }

      if (item.url && item.url !== '#' && item.url !== '1') {
        if (item.url.startsWith('/')) {
          this.$router.push(item.url)
        } else {
          window.location.href = item.url
        }
        return
      }

      if (id === 85 || item.title === '途虎养车') {
        this.$router.push({ path: "/TuhuZone" });
        return;
      }
      if (id === 87 || item.title === '中石化/油') return this.goToZhongshihua();
      if (id === 86 || item.title === '鲜花配送') {
        this.$router.push({ path: "/FlowerZone" });
        return;
      }
      if (id === 88 || item.title === '特惠打车') return this.goToDache();
      if (id === 89 || item.title === '特惠酒店') return this.goToJiudian();

      console.warn('该图标暂无配置跳转逻辑');
    },

    handleBannerClick() {
      console.log("点击了Banner");
    },

    async goToZhongshihua() {
      if (this.isGettingLocation) return; this.isGettingLocation = true;
      try {
        this.$toast.loading({ message: '正在跳转中石化...', forbidClick: true, duration: 0 });
        const res = await getZhongshihuaLoginUrl();
        this.$toast.clear();
        if (res.code === 200 && res.data && res.data.h5Url) { window.location.href = res.data.h5Url; }
        else { this.$toast.fail(res.msg || '获取链接失败'); }
      } catch (error) { this.$toast.clear(); this.$toast.fail('跳转失败'); }
      finally { this.isGettingLocation = false; }
    },

    async goToDache() {
      if (this.isGettingLocation) return; this.isGettingLocation = true;
      try {
        this.$toast.loading({ message: '正在跳转打车...', forbidClick: true, duration: 0 });
        const res = await getDacheLoginUrl();
        this.$toast.clear();
        if (res.code === 200 && res.data && res.data.h5Url) { window.location.href = res.data.h5Url; }
        else { this.$toast.fail(res.msg || '获取链接失败'); }
      } catch (error) { this.$toast.clear(); this.$toast.fail('跳转失败'); }
      finally { this.isGettingLocation = false; }
    },

    async goToJiudian() {
      if (this.isGettingLocation) return; this.isGettingLocation = true;
      try {
        this.$toast.loading({ message: '正在跳转酒店...', forbidClick: true, duration: 0 });
        const res = await getJiudianLoginUrl();
        this.$toast.clear();
        if (res.code === 200 && res.data && res.data.h5Url) { window.location.href = res.data.h5Url; }
        else { this.$toast.fail(res.msg || '获取链接失败'); }
      } catch (error) { this.$toast.clear(); this.$toast.fail('跳转失败'); }
      finally { this.isGettingLocation = false; }
    }
  }
}
</script>

<style scoped lang="less">
.bg {
  background: linear-gradient(180deg, #C5DFFA 0%, rgba(247, 248, 250, 0) 100%);
  width: 100%;
  min-height: 100vh;
}

.banner {
  width: 100%;
  margin-bottom: 12px;

  .topImg {
    width: 100%;
    display: block;
  }
}

.content-bg {
  padding: 0 12px 24px;
}

/* 公共图片样式 */
.card-img {
  width: 100%;
  //height: 100%;
  object-fit: cover;
  display: block;
  border-radius: 12px;
}

/* 第一组：左大 + 右两小 */
.group-one {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;

  .big-card {
    flex: 1;
    // height: 300px;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
    cursor: pointer;
    transition: transform 0.2s;

    &:active {
      transform: scale(0.98);
    }
  }

  .right-col {
    width: 48%;
    display: flex;
    flex-direction: column;
    gap: 10px;

    .small-card {
      flex: 1;
      // height: 0;
      // min-height: 145px;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
      cursor: pointer;
      transition: transform 0.2s;

      &:active {
        transform: scale(0.98);
      }
    }
  }
}

/* 第二组：两列两行 */
.group-two {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;

  .grid-card {
    // height: 180px;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
    cursor: pointer;
    transition: transform 0.2s;

    &:active {
      transform: scale(0.98);
    }
  }
}
</style>