<template>
  <div class="watch-page">
    <h2>我的关注与价格预警</h2>
    <p class="tip">本地保存关注商品和目标价格，用于演示价格提醒功能</p>

    <div v-if="store.watchlist.length === 0">
      <el-empty description="暂无关注商品">
        <el-button type="primary" @click="$router.push('/products')">去添加关注</el-button>
      </el-empty>
    </div>

    <el-row :gutter="20" v-else>
      <el-col :xs="24" :md="12" v-for="item in store.watchlist" :key="item.productId">
        <el-card class="watch-card">
          <div class="watch-head">
            <div>
              <h3>{{ item.name }}</h3>
              <p class="meta">当前最低价：<span class="price">￥{{ item.lowestPrice }}</span></p>
              <p class="meta">目标价格：￥{{ item.targetPrice }}</p>
              <p class="meta">通知方式：{{ item.notifyWays.join('、') }}</p>
              <p class="meta">创建时间：{{ item.createTime }}</p>
            </div>
            <el-tag :type="item.lowestPrice <= item.targetPrice ? 'danger' : 'info'">
              {{ item.lowestPrice <= item.targetPrice ? '已触发预警' : '持续监控中' }}
            </el-tag>
          </div>
          <div class="watch-actions">
            <el-button size="small" @click="$router.push(`/product/${item.productId}`)">查看详情</el-button>
            <el-button size="small" type="danger" plain @click="store.removeWatch(item.productId)">
              取消关注
            </el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { useTrackerStore } from '../stores/tracker'
const store = useTrackerStore()
</script>

<style scoped>
.watch-page { padding: 24px 32px 40px; }
.tip { color: #909399; margin-bottom: 20px; }
.watch-card { margin-bottom: 20px; }
.watch-head { display: flex; justify-content: space-between; gap: 16px; }
.watch-head h3 { margin: 0 0 10px; font-size: 16px; }
.meta { color: #606266; font-size: 13px; margin: 4px 0; }
.price { color: #f56c6c; font-weight: bold; font-size: 18px; }
.watch-actions { margin-top: 14px; display: flex; gap: 10px; }
</style>