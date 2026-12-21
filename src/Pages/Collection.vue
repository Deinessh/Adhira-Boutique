<script setup>
import { ref, computed } from 'vue'
import { Head, Link } from '@inertiajs/vue3'
import StorefrontLayout from '@/Layouts/StorefrontLayout.vue'
import ProductCard from '@/components/ProductCard.vue'

const props = defineProps({
  collection: Object,
  collections: Array,
  products: Array,
  activeSlug: String,
})

const sortBy = ref('featured')

const sortedProducts = computed(() => {
  const list = [...(props.products || [])]
  if (sortBy.value === 'price-asc') return list.sort((a, b) => a.price - b.price)
  if (sortBy.value === 'price-desc') return list.sort((a, b) => b.price - a.price)
  if (sortBy.value === 'rating') return list.sort((a, b) => (b.rating || 0) - (a.rating || 0))
  return list
})
</script>

<template>
  <Head :title="collection.title" />

  <StorefrontLayout>
    <!-- Collection Banner -->
    <section class="ImageHero" style="min-height: 290px">
      <img :src="collection.image" :alt="collection.title" class="ImageHero__Bg" />
      <div class="ImageHero__Overlay" style="background: rgba(0, 0, 0, 0.42)" />
      <div class="ImageHero__Content">
        <p class="SectionHeader__SubHeading" style="color: rgba(255, 255, 255, 0.85)">Adhira Boutique</p>
        <h1 class="ImageHero__Heading" style="margin-bottom: 10px">{{ collection.title }}</h1>
        <p style="font-size: 13.5px; margin: 0; opacity: 0.92">{{ collection.subtitle }}</p>
      </div>
    </section>

    <!-- Category Pills & Sort Bar -->
    <section class="CollectionToolbar">
      <div class="Container CollectionToolbar__Inner">
        <div class="CollectionPills">
          <Link
            href="/collections/all"
            class="CollectionPill"
            :class="{ 'CollectionPill--active': activeSlug === 'all' }"
          >
            All
          </Link>
          <Link
            href="/collections/best-sellers"
            class="CollectionPill"
            :class="{ 'CollectionPill--active': activeSlug === 'best-sellers' }"
          >
            Bestsellers
          </Link>
          <Link
            href="/collections/new-arrivals"
            class="CollectionPill"
            :class="{ 'CollectionPill--active': activeSlug === 'new-arrivals' }"
          >
            New Arrivals
          </Link>
          <Link
            v-for="col in collections"
            :key="col.slug"
            :href="`/collections/${col.slug}`"
            class="CollectionPill"
            :class="{ 'CollectionPill--active': activeSlug === col.slug }"
          >
            {{ col.title }}
          </Link>
        </div>

        <div class="CollectionSort">
          <span class="Text--subdued" style="font-size: 12px">{{ sortedProducts.length }} Designs</span>
          <select v-model="sortBy" class="SortSelect" aria-label="Sort products">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>
    </section>

    <!-- Product Grid -->
    <section class="Section Section--spacingNormal">
      <div class="Container">
        <div class="ProductGrid">
          <ProductCard v-for="product in sortedProducts" :key="product.id" :product="product" />
        </div>
      </div>
    </section>
  </StorefrontLayout>
</template>

<style scoped>
.CollectionToolbar {
  border-bottom: 1px solid var(--border-color);
  background: #ffffff;
  padding: 18px 0;
}
.CollectionToolbar__Inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}
.CollectionPills {
  display: flex;
  align-items: center;
  gap: 10px;
  overflow-x: auto;
  scrollbar-width: none;
  padding-bottom: 2px;
}
.CollectionPill {
  padding: 7px 14px;
  border: 1px solid var(--border-color);
  font-family: var(--heading-font-family);
  font-size: 10.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--heading-color);
  white-space: nowrap;
  transition: all 0.2s ease;
}
.CollectionPill:hover,
.CollectionPill--active {
  background: var(--heading-color);
  color: #ffffff;
  border-color: var(--heading-color);
}
.CollectionSort {
  display: flex;
  align-items: center;
  gap: 14px;
}
.SortSelect {
  padding: 8px 12px;
  border: 1px solid var(--border-color);
  background: #ffffff;
  font-family: var(--heading-font-family);
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  outline: none;
}
</style>
