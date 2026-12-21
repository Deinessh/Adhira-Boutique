<script setup>
import { ref, computed } from 'vue'
import { Head, Link } from '@inertiajs/vue3'
import { Heart, Star, MessageCircle, ChevronDown, MapPin } from 'lucide-vue-next'
import StorefrontLayout from '@/Layouts/StorefrontLayout.vue'
import ProductCard from '@/components/ProductCard.vue'
import { useStore } from '@/composables/useStore'

const props = defineProps({
  store: Object,
  product: Object,
  relatedProducts: Array,
})

const shop = useStore()
const gallery = computed(() =>
  props.product.gallery?.length ? props.product.gallery : [props.product.image]
)
const activeImg = ref(0)
const selectedSize = ref(props.product.sizes?.[0] || 'Standard')
const customNote = ref('')
const openAccordion = ref('fabric')

const wished = computed(() => shop.isInWishlist(props.product.id))

const addBag = () => {
  shop.addToCart(props.product, {
    size: selectedSize.value,
    quantity: 1,
    note: customNote.value,
  })
}

const whatsappLink = computed(() =>
  shop.buildWhatsAppOrderUrl(
    `${props.product.title} — Size: ${selectedSize.value} (${shop.formatINR(props.product.price)})${customNote.value ? `\nNote: ${customNote.value}` : ''}`
  )
)
</script>

<template>
  <Head :title="product.shortTitle || product.title" />

  <StorefrontLayout>
    <div class="Container ProductPage">
      <nav class="Breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link :href="`/collections/${product.collection}`">{{ product.category }}</Link>
        <span>/</span>
        <span>{{ product.shortTitle }}</span>
      </nav>

      <div class="ProductLayout">
        <!-- Gallery -->
        <div class="ProductGallery">
          <div class="ProductGallery__Main">
            <img :src="gallery[activeImg]" :alt="product.title" class="ProductGallery__MainImg" />
          </div>
          <div v-if="gallery.length > 1" class="ProductGallery__Thumbs">
            <button
              v-for="(img, idx) in gallery"
              :key="img + idx"
              type="button"
              class="ProductGallery__ThumbBtn"
              :class="{ 'ProductGallery__ThumbBtn--active': idx === activeImg }"
              @click="activeImg = idx"
            >
              <img :src="img" :alt="`${product.title} view ${idx + 1}`" />
            </button>
          </div>
        </div>

        <!-- Meta / Details -->
        <div class="ProductMeta">
          <p class="SectionHeader__SubHeading" style="text-align: left">{{ product.category }}</p>
          <h1 class="Heading u-h2" style="margin-bottom: 14px">{{ product.title }}</h1>

          <div class="ProductCard__Stars" style="margin-bottom: 14px">
            <Star v-for="n in 5" :key="n" :size="13" fill="#f6a429" color="#f6a429" />
            <span class="ProductCard__ReviewCount">({{ product.reviewCount }} Reviews)</span>
          </div>

          <div class="ProductMeta__Prices">
            <span class="ProductMeta__Price" :class="{ 'ProductCard__Price--sale': product.compareAtPrice }">
              {{ shop.formatINR(product.price) }}
            </span>
            <span v-if="product.compareAtPrice" class="ProductCard__Compare" style="font-size: 14px">
              {{ shop.formatINR(product.compareAtPrice) }}
            </span>
          </div>
          <p class="Text--subdued" style="font-size: 12px; margin: 4px 0 22px">
            Inclusive of custom consultation · {{ product.leadTime }}
          </p>

          <p class="ProductMeta__Desc">{{ product.description }}</p>

          <div v-if="product.colors?.length" class="ProductMeta__Field">
            <span class="ProductMeta__Label">Color Palette</span>
            <div style="display: flex; gap: 10px">
              <span
                v-for="color in product.colors"
                :key="color"
                class="ColorSwatch"
                :style="{ backgroundColor: color }"
              />
            </div>
          </div>

          <div class="ProductMeta__Field">
            <span class="ProductMeta__Label">Size / Tailoring Option</span>
            <div class="SizePills">
              <button
                v-for="sz in product.sizes"
                :key="sz"
                type="button"
                class="SizePill"
                :class="{ 'SizePill--active': selectedSize === sz }"
                @click="selectedSize = sz"
              >
                {{ sz }}
              </button>
            </div>
          </div>

          <div class="ProductMeta__Field">
            <label class="ProductMeta__Label" for="custom-note">Custom Measurements / Request</label>
            <input
              id="custom-note"
              v-model="customNote"
              type="text"
              placeholder="Optional: sleeve length, neck style, color change, event date..."
              class="Footer__Input"
              style="margin-bottom: 0"
            />
          </div>

          <div class="ProductMeta__Actions">
            <button type="button" class="Button Button--primary Button--full" @click="addBag">
              Add to Bag
            </button>
            <a :href="whatsappLink" target="_blank" rel="noopener noreferrer" class="Button Button--secondary Button--full">
              <MessageCircle :size="15" />
              Enquire on WhatsApp
            </a>
            <button
              type="button"
              class="WishlistInlineBtn"
              @click="shop.toggleWishlist(product)"
            >
              <Heart :size="15" :fill="wished ? '#fa6f57' : 'none'" :color="wished ? '#fa6f57' : '#5c5c5c'" />
              <span>{{ wished ? 'Saved to Wishlist' : 'Add to Wishlist' }}</span>
            </button>
          </div>

          <div class="StudioNote">
            <MapPin :size="15" style="flex-shrink: 0; margin-top: 2px" />
            <span>
              Available for personal trial &amp; styling at <strong>{{ store.address }}</strong> · Call {{ store.phone }}
            </span>
          </div>

          <!-- Prestige Accordions -->
          <div class="Accordions">
            <div class="AccordionItem">
              <button type="button" class="AccordionTrigger" @click="openAccordion = openAccordion === 'fabric' ? '' : 'fabric'">
                <span>Fabric &amp; Craftsmanship</span>
                <ChevronDown :size="16" :style="{ transform: openAccordion === 'fabric' ? 'rotate(180deg)' : 'none' }" />
              </button>
              <p v-if="openAccordion === 'fabric'" class="AccordionBody">{{ product.fabric }}</p>
            </div>
            <div class="AccordionItem">
              <button type="button" class="AccordionTrigger" @click="openAccordion = openAccordion === 'care' ? '' : 'care'">
                <span>Garment Care</span>
                <ChevronDown :size="16" :style="{ transform: openAccordion === 'care' ? 'rotate(180deg)' : 'none' }" />
              </button>
              <p v-if="openAccordion === 'care'" class="AccordionBody">{{ product.care }}</p>
            </div>
            <div class="AccordionItem">
              <button type="button" class="AccordionTrigger" @click="openAccordion = openAccordion === 'shipping' ? '' : 'shipping'">
                <span>Delivery &amp; Store Pickup</span>
                <ChevronDown :size="16" :style="{ transform: openAccordion === 'shipping' ? 'rotate(180deg)' : 'none' }" />
              </button>
              <p v-if="openAccordion === 'shipping'" class="AccordionBody">
                {{ product.leadTime }}. Complimentary studio pickup in Lawspet, Puducherry or insured pan-India courier dispatch.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Related Products -->
    <section class="Section Section--spacingNormal Section--bordered">
      <div class="Container">
        <div class="SectionHeader">
          <h2 class="SectionHeader__Heading">You May Also Like</h2>
        </div>
        <div class="ProductGrid">
          <ProductCard v-for="item in relatedProducts" :key="item.id" :product="item" />
        </div>
      </div>
    </section>
  </StorefrontLayout>
</template>

<style scoped>
.ProductPage {
  padding-top: 32px;
  padding-bottom: 68px;
}
.Breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-color-light);
  margin-bottom: 28px;
  flex-wrap: wrap;
}
.Breadcrumb a:hover {
  color: var(--heading-color);
}
.ProductLayout {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 56px;
  align-items: start;
}
.ProductGallery__Main {
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: #f5f4f2;
}
.ProductGallery__MainImg {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}
.ProductGallery__Thumbs {
  display: flex;
  gap: 12px;
  margin-top: 14px;
}
.ProductGallery__ThumbBtn {
  width: 82px;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border: 1.5px solid transparent;
  opacity: 0.65;
  transition: all 0.2s ease;
}
.ProductGallery__ThumbBtn--active,
.ProductGallery__ThumbBtn:hover {
  border-color: var(--heading-color);
  opacity: 1;
}
.ProductGallery__ThumbBtn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.ProductMeta__Prices {
  display: flex;
  align-items: center;
  gap: 12px;
}
.ProductMeta__Price {
  font-family: var(--heading-font-family);
  font-size: 20px;
  letter-spacing: 0.1em;
  color: var(--link-color);
}
.ProductMeta__Desc {
  font-size: 14px;
  line-height: 1.8;
  color: var(--text-color);
  margin: 0 0 24px;
}
.ProductMeta__Field {
  margin-bottom: 20px;
}
.ProductMeta__Label {
  display: block;
  font-family: var(--heading-font-family);
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--heading-color);
  margin-bottom: 10px;
}
.ColorSwatch {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.14);
}
.SizePills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.SizePill {
  padding: 9px 14px;
  border: 1px solid var(--border-color);
  font-family: var(--heading-font-family);
  font-size: 11px;
  letter-spacing: 0.1em;
  color: var(--heading-color);
  transition: all 0.2s ease;
}
.SizePill--active,
.SizePill:hover {
  background: var(--heading-color);
  color: #ffffff;
  border-color: var(--heading-color);
}
.ProductMeta__Actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 22px;
}
.WishlistInlineBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px;
  font-family: var(--heading-font-family);
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--heading-color);
}
.StudioNote {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 14px 16px;
  background: #f8f8f8;
  border: 1px solid var(--border-color);
  font-size: 12.5px;
  color: var(--text-color);
  margin-top: 20px;
}
.Accordions {
  margin-top: 28px;
  border-top: 1px solid var(--border-color);
}
.AccordionItem {
  border-bottom: 1px solid var(--border-color);
}
.AccordionTrigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
  font-family: var(--heading-font-family);
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--heading-color);
}
.AccordionBody {
  margin: 0 0 18px;
  font-size: 13.5px;
  line-height: 1.75;
  color: var(--text-color-light);
}
@media (max-width: 900px) {
  .ProductLayout {
    grid-template-columns: 1fr;
    gap: 30px;
  }
}
</style>
