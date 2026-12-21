<script setup>
import { computed } from 'vue'
import { Link } from '@inertiajs/vue3'
import { Heart, Eye, ShoppingBag, Star } from 'lucide-vue-next'
import { useStore } from '@/composables/useStore'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const store = useStore()

const secondaryImage = computed(() => {
  if (props.product.gallery && props.product.gallery.length > 1) {
    return props.product.gallery[1]
  }
  return null
})

const wished = computed(() => store.isInWishlist(props.product.id))
</script>

<template>
  <article class="ProductCard">
    <div class="ProductCard__Media">
      <Link :href="`/products/${product.slug}`" class="ProductCard__MediaLink">
        <img
          :src="product.image"
          :alt="product.title"
          class="ProductCard__Image ProductCard__Image--main"
          loading="lazy"
        />
        <img
          v-if="secondaryImage"
          :src="secondaryImage"
          :alt="product.title"
          class="ProductCard__Image ProductCard__Image--alt"
          loading="lazy"
        />
      </Link>

      <span
        v-if="product.badge"
        class="ProductCard__Badge"
        :class="{ 'ProductCard__Badge--sale': product.badge.toLowerCase() === 'sale' }"
      >
        {{ product.badge }}
      </span>

      <button
        type="button"
        class="ProductCard__WishBtn"
        :class="{ 'ProductCard__WishBtn--active': wished }"
        :aria-label="wished ? 'Remove from wishlist' : 'Add to wishlist'"
        @click.prevent="store.toggleWishlist(product)"
      >
        <Heart :size="15" :fill="wished ? 'currentColor' : 'none'" :stroke-width="1.6" />
      </button>

      <div class="ProductCard__QuickBar">
        <button
          type="button"
          class="ProductCard__QuickBtn"
          @click.prevent="store.quickViewProduct.value = product"
        >
          <Eye :size="12" style="vertical-align: -2px; margin-right: 4px" />
          Quick View
        </button>
        <button
          type="button"
          class="ProductCard__QuickBtn ProductCard__QuickBtn--solid"
          @click.prevent="store.addToCart(product)"
        >
          <ShoppingBag :size="12" style="vertical-align: -2px; margin-right: 4px" />
          Add
        </button>
      </div>
    </div>

    <div class="ProductCard__Info">
      <h3 class="ProductCard__Title">
        <Link :href="`/products/${product.slug}`">{{ product.title }}</Link>
      </h3>

      <div class="ProductCard__Stars" :aria-label="`${product.rating} out of 5 stars`">
        <Star
          v-for="n in 5"
          :key="n"
          :size="11.5"
          :fill="n <= Math.round(product.rating || 5) ? '#f6a429' : 'none'"
          color="#f6a429"
        />
        <span class="ProductCard__ReviewCount">({{ product.reviewCount || 0 }})</span>
      </div>

      <div class="ProductCard__Prices">
        <span
          class="ProductCard__Price"
          :class="{ 'ProductCard__Price--sale': product.compareAtPrice }"
        >
          From {{ store.formatINR(product.price) }}
        </span>
        <span v-if="product.compareAtPrice" class="ProductCard__Compare">
          {{ store.formatINR(product.compareAtPrice) }}
        </span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.ProductCard__MediaLink {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
