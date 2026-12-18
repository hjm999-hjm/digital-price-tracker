import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useTrackerStore = defineStore('tracker', () => {
  const compareIds = ref(JSON.parse(localStorage.getItem('compareIds') || '[]'))
  const watchlist = ref(JSON.parse(localStorage.getItem('watchlist') || '[]'))

  watch(compareIds, val => localStorage.setItem('compareIds', JSON.stringify(val)), { deep: true })
  watch(watchlist, val => localStorage.setItem('watchlist', JSON.stringify(val)), { deep: true })

  const toggleCompare = (id) => {
    if (compareIds.value.includes(id)) {
      compareIds.value = compareIds.value.filter(x => x !== id)
    } else {
      if (compareIds.value.length >= 4) return false
      compareIds.value.push(id)
    }
    return true
  }

  const clearCompare = () => { compareIds.value = [] }

  const addWatch = (item) => {
    const exists = watchlist.value.find(w => w.productId === item.productId)
    if (exists) {
      Object.assign(exists, item)
    } else {
      watchlist.value.unshift(item)
    }
  }

  const removeWatch = (productId) => {
    watchlist.value = watchlist.value.filter(w => w.productId !== productId)
  }

  return { compareIds, watchlist, toggleCompare, clearCompare, addWatch, removeWatch }
})