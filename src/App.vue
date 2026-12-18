<template>
  <div class="app-shell">
    <el-menu
      mode="horizontal"
      :default-active="activePath"
      router
      class="top-nav"
    >
      <div class="logo">数码比价系统</div>
      <el-menu-item index="/products">商品列表</el-menu-item>
      <el-menu-item index="/compare">商品对比</el-menu-item>
      <el-menu-item index="/watchlist">我的关注与预警</el-menu-item>
    </el-menu>
    <router-view />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const activePath = computed(() => {
  if (route.path.startsWith('/product/')) return '/products'
  return route.path
})
</script>

<style scoped>
.app-shell {
  min-height: 100vh;
}
.top-nav {
  display: flex;
  align-items: center;
  padding: 0 24px;
  background: #fff;
}
.logo {
  font-size: 18px;
  font-weight: bold;
  color: #409eff;
  margin-right: 36px;
  white-space: nowrap;
}
</style>