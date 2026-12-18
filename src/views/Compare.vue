<template>
  <div class="compare-page">
    <h2>商品参数与价格对比</h2>
    <p class="tip">从商品列表勾选 2~4 款商品后进入对比（当前已选 {{ store.compareIds.length }} 款）</p>

    <div v-if="compareList.length === 0">
      <el-empty description="还没有选择对比商品">
        <el-button type="primary" @click="$router.push('/products')">去商品列表选择</el-button>
      </el-empty>
    </div>

    <el-card v-else>
      <el-table :data="compareList" border stripe>
        <el-table-column prop="name" label="商品" min-width="220" fixed />
        <el-table-column prop="brand" label="品牌" width="100" />
        <el-table-column prop="category" label="分类" width="90" />
        <el-table-column label="CPU/类型" min-width="150">
          <template #default="{ row }">{{ row.specs.CPU || row.specs['类型'] || '-' }}</template>
        </el-table-column>
        <el-table-column label="内存/规格" min-width="150">
          <template #default="{ row }">{{ row.specs['内存'] || row.specs['续航'] || row.specs['传感器'] || '-' }}</template>
        </el-table-column>
        <el-table-column label="全网最低价" width="140">
          <template #default="{ row }">
            <span class="lowest">￥{{ row.lowestPrice }}</span>
          </template>
        </el-table-column>
        <el-table-column label="各平台到手价" min-width="260">
          <template #default="{ row }">
            <div v-for="p in row.platforms" :key="p.platform" class="platform-price">
              {{ p.platform }}：￥{{ p.finalPrice }}
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div style="margin-top: 16px; text-align: right">
        <el-button @click="store.clearCompare()">清空对比</el-button>
        <el-button type="primary" @click="$router.push('/products')">继续选择</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { products } from '../mock/products'
import { useTrackerStore } from '../stores/tracker'

const store = useTrackerStore()
const compareList = computed(() => products.filter(p => store.compareIds.includes(p.id)))
</script>

<style scoped>
.compare-page { padding: 24px 32px 40px; }
.tip { color: #909399; margin-bottom: 20px; }
.lowest { color: #f56c6c; font-weight: bold; }
.platform-price { line-height: 1.8; font-size: 13px; }
</style>