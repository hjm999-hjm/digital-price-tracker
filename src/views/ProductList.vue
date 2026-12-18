<template>
  <div class="page">
    <div class="hero">
      <h1>数码产品比价与历史价格追踪系统</h1>
      <p>覆盖京东、苏宁易购、天猫，支持多平台比价与历史价格走势</p>
    </div>

    <div class="filter-bar">
      <el-input v-model="keyword" placeholder="搜索商品名称 / 品牌" clearable style="width: 280px" />
      <el-select v-model="category" placeholder="全部分类" clearable style="width: 140px">
        <el-option v-for="c in categories" :key="c" :label="c" :value="c" />
      </el-select>
      <el-select v-model="sort" placeholder="排序方式" style="width: 160px">
        <el-option label="默认排序" value="default" />
        <el-option label="价格从低到高" value="priceAsc" />
        <el-option label="价格从高到低" value="priceDesc" />
      </el-select>
    </div>

    <el-row :gutter="20">
      <el-col :xs="24" :sm="12" :md="8" :lg="6" v-for="p in filteredProducts" :key="p.id">
        <el-card shadow="hover" class="product-card">
          <img :src="p.image" class="product-img" @click="goDetail(p.id)" />
          <div class="product-info">
            <h3 @click="goDetail(p.id)">{{ p.name }}</h3>
            <p class="meta">{{ p.brand }} · {{ p.category }}</p>
            <div class="price-row">
              <span class="price">￥{{ p.lowestPrice }}</span>
              <el-tag type="danger" size="small">全网最低</el-tag>
            </div>
            <div class="platform-tip">已覆盖 {{ p.platforms.length }} 个平台</div>
            <div class="card-actions">
              <el-button size="small" type="primary" @click="goDetail(p.id)">查看详情</el-button>
              <el-checkbox
                :model-value="store.compareIds.includes(p.id)"
                @change="onToggleCompare(p.id)"
              >
                加入对比
              </el-checkbox>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-empty v-if="filteredProducts.length === 0" description="没有找到匹配的数码产品" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { products } from '../mock/products'
import { useTrackerStore } from '../stores/tracker'

const router = useRouter()
const store = useTrackerStore()
const keyword = ref('')
const category = ref('')
const sort = ref('default')

const categories = [...new Set(products.map(p => p.category))]

const filteredProducts = computed(() => {
  let list = products.filter(p => {
    const matchKeyword =
      !keyword.value ||
      p.name.toLowerCase().includes(keyword.value.toLowerCase()) ||
      p.brand.toLowerCase().includes(keyword.value.toLowerCase())
    const matchCategory = !category.value || p.category === category.value
    return matchKeyword && matchCategory
  })

  if (sort.value === 'priceAsc') list = [...list].sort((a, b) => a.lowestPrice - b.lowestPrice)
  if (sort.value === 'priceDesc') list = [...list].sort((a, b) => b.lowestPrice - a.lowestPrice)
  return list
})

const goDetail = (id) => router.push(`/product/${id}`)

const onToggleCompare = (id) => {
  const ok = store.toggleCompare(id)
  if (!ok) {
    ElMessage.warning('最多同时对比 4 款商品')
  }
}
</script>

<style scoped>
.page { padding: 0 0 40px; }
.hero {
  background: linear-gradient(135deg, #e8f3ff, #f5f7fa);
  padding: 36px 32px;
  margin-bottom: 20px;
}
.hero h1 { margin: 0 0 8px; font-size: 26px; }
.hero p { margin: 0; color: #606266; }
.filter-bar {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  padding: 0 32px 20px;
}
.product-card {
  margin-bottom: 20px;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
}
.product-img {
  width: 100%;
  height: 170px;
  object-fit: cover;
  display: block;
  border-radius: 6px;
}
.product-info { padding-top: 12px; }
.product-info h3 { margin: 0 0 6px; font-size: 15px; line-height: 1.4; height: 42px; overflow: hidden; }
.meta { color: #909399; font-size: 13px; margin: 0 0 10px; }
.price-row { display: flex; align-items: center; justify-content: space-between; }
.price { color: #f56c6c; font-size: 20px; font-weight: bold; }
.platform-tip { margin-top: 8px; font-size: 12px; color: #909399; }
.card-actions {
  margin-top: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>