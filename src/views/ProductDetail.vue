<template>
  <div class="detail-page">
    <div class="top-bar">
      <el-button @click="$router.push('/products')">← 返回列表</el-button>
      <el-button type="primary" plain @click="onToggleCompare">
        {{ store.compareIds.includes(product?.id) ? '取消对比' : '加入对比' }}
      </el-button>
    </div>

    <template v-if="product">
      <el-card class="section-card">
        <div class="product-head">
          <img :src="product.image" class="detail-img" />
          <div class="detail-info">
            <h2>{{ product.name }}</h2>
            <p class="meta">品牌：{{ product.brand }}　分类：{{ product.category }}</p>
            <div class="specs">
              <el-tag v-for="(val, key) in product.specs" :key="key" style="margin-right: 8px; margin-bottom: 8px">
                {{ key }}：{{ val }}
              </el-tag>
            </div>
            <div class="lowest-box">
              当前全网最低到手价：
              <span class="lowest-price">￥{{ product.lowestPrice }}</span>
              <el-tag type="danger" style="margin-left: 8px">比价推荐</el-tag>
            </div>
            <el-button type="primary" @click="alertVisible = true" style="margin-top: 16px">
              设置价格预警
            </el-button>
          </div>
        </div>
      </el-card>

      <el-card class="section-card">
        <template #header><b>多平台实时比价</b></template>
        <el-table :data="product.platforms" border stripe>
          <el-table-column prop="platform" label="电商平台" width="130" />
          <el-table-column prop="price" label="标价(元)" width="120" />
          <el-table-column prop="coupon" label="优惠券(元)" width="120" />
          <el-table-column label="到手价(元)" width="190">
            <template #default="{ row }">
              <span :class="['final-price', { lowest: row.finalPrice === product.lowestPrice }]">
                ￥{{ row.finalPrice }}
              </span>
              <el-tag
                v-if="row.finalPrice === product.lowestPrice"
                type="danger"
                size="small"
                style="margin-left: 6px"
              >最低价</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="updateTime" label="更新时间" />
        </el-table>
      </el-card>

      <el-card class="section-card">
        <template #header>
          <div class="chart-header">
            <b>历史价格走势</b>
            <el-radio-group v-model="range" size="small" @change="renderChart">
              <el-radio-button label="all">全部</el-radio-button>
              <el-radio-button label="recent">最近3期</el-radio-button>
            </el-radio-group>
          </div>
        </template>
        <div ref="chartRef" class="chart"></div>
      </el-card>
    </template>

    <el-empty v-else description="未找到该商品" />

    <el-dialog v-model="alertVisible" title="设置价格预警" width="420px">
      <el-form label-width="90px">
        <el-form-item label="目标价格">
          <el-input-number v-model="targetPrice" :min="1" :step="100" />
          <span style="margin-left: 8px">元</span>
        </el-form-item>
        <el-form-item label="通知方式">
          <el-checkbox-group v-model="notifyWays">
            <el-checkbox label="站内消息" value="站内消息" />
            <el-checkbox label="邮件" value="邮件" />
          </el-checkbox-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="alertVisible = false">取消</el-button>
        <el-button type="primary" @click="saveAlert">保存预警</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick, computed } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import * as echarts from 'echarts'
import { products, priceHistoryMap } from '../mock/products'
import { useTrackerStore } from '../stores/tracker'

const route = useRoute()
const store = useTrackerStore()
const product = computed(() => products.find(p => p.id === Number(route.params.id)))
const chartRef = ref(null)
let chartInstance = null
const range = ref('all')

const alertVisible = ref(false)
const targetPrice = ref(6999)
const notifyWays = ref(['站内消息'])

const onToggleCompare = () => {
  if (!product.value) return
  const ok = store.toggleCompare(product.value.id)
  if (!ok) ElMessage.warning('最多同时对比 4 款商品')
}

const saveAlert = () => {
  if (!product.value) return
  store.addWatch({
    productId: product.value.id,
    name: product.value.name,
    lowestPrice: product.value.lowestPrice,
    targetPrice: targetPrice.value,
    notifyWays: [...notifyWays.value],
    createTime: new Date().toLocaleString()
  })
  alertVisible.value = false
  ElMessage.success(`已保存预警：￥${targetPrice.value} 以下通知`)
}

const renderChart = () => {
  if (!chartRef.value || !product.value) return
  const history = priceHistoryMap[product.value.id]
  if (!history) return

  if (!chartInstance) chartInstance = echarts.init(chartRef.value)

  let dates = history.dates
  let platforms = history.platforms

  if (range.value === 'recent') {
    dates = history.dates.slice(-3)
    platforms = history.platforms.map(p => ({
      name: p.name,
      prices: p.prices.slice(-3)
    }))
  }

  chartInstance.setOption({
    tooltip: { trigger: 'axis' },
    legend: { data: platforms.map(p => p.name), top: 0 },
    grid: { left: 60, right: 30, top: 40, bottom: 40 },
    xAxis: { type: 'category', data: dates, boundaryGap: false },
    yAxis: { type: 'value', name: '价格(元)', scale: true },
    series: platforms.map(p => ({
      name: p.name,
      type: 'line',
      smooth: true,
      symbolSize: 7,
      data: p.prices,
      markPoint: { data: [{ type: 'min', name: '最低价' }] }
    }))
  })
}

const handleResize = () => chartInstance?.resize()

onMounted(async () => {
  if (product.value) targetPrice.value = Math.round(product.value.lowestPrice * 0.95)
  await nextTick()
  renderChart()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  chartInstance?.dispose()
})
</script>

<style scoped>
.detail-page { padding: 24px 32px 40px; }
.top-bar { margin-bottom: 16px; display: flex; gap: 12px; }
.section-card { margin-bottom: 20px; border-radius: 10px; }
.product-head { display: flex; gap: 24px; flex-wrap: wrap; }
.detail-img { width: 280px; height: 200px; object-fit: cover; border-radius: 8px; }
.detail-info h2 { margin: 0 0 8px; }
.meta { color: #909399; margin: 0 0 12px; }
.specs { margin-bottom: 12px; }
.lowest-box { font-size: 15px; }
.lowest-price { color: #f56c6c; font-size: 26px; font-weight: bold; }
.final-price { font-weight: bold; }
.final-price.lowest { color: #f56c6c; }
.chart-header { display: flex; justify-content: space-between; align-items: center; }
.chart { width: 100%; height: 380px; }
</style>