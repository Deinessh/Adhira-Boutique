<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Head, Link } from '@inertiajs/vue3'
import { ChevronLeft, ChevronRight, ChevronDown, Star, Instagram } from 'lucide-vue-next'
import StorefrontLayout from '@/Layouts/StorefrontLayout.vue'
import ProductCard from '@/components/ProductCard.vue'
import { useStore } from '@/composables/useStore'

const props = defineProps({
  store: Object,
  heroSlides: Array,
  quickLinks: Array,
  collections: Array,
  bestSellers: Array,
  newArrivals: Array,
  testimonials: Array,
  clientDiary: Array,
  blogPosts: Array,
  reviews: Array,
  instagramPosts: Array,
})

const shop = useStore()

// Hero slideshow state
const activeSlide = ref(0)
let slideTimer = null

const nextSlide = () => {
  activeSlide.value = (activeSlide.value + 1) % props.heroSlides.length
}
const prevSlide = () => {
  activeSlide.value =
    (activeSlide.value - 1 + props.heroSlides.length) % props.heroSlides.length
}
const scrollPastHero = () => {
  const el = document.getElementById('collections-showcase')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

// Featured collection tab state
const activeTab = ref('best')
const displayedProducts = computed(() =>
  activeTab.value === 'best' ? props.bestSellers : props.newArrivals
)

// Testimonials slider state
const activeTestimonial = ref(0)
let testTimer = null

// Client Diary ("Shop the Look") state
const activeLook = ref(0)
const selectedHotspotProductId = ref(null)

const currentLook = computed(() => props.clientDiary[activeLook.value])
const allHomeProducts = computed(() => {
  const map = new Map()
  ;[...(props.bestSellers || []), ...(props.newArrivals || [])].forEach((p) => {
    map.set(p.id, p)
  })
  return map
})

const activeDiaryProduct = computed(() => {
  const id = selectedHotspotProductId.value || currentLook.value?.productId
  return allHomeProducts.value.get(id) || props.bestSellers?.[0]
})

const selectLook = (idx) => {
  activeLook.value = (idx + props.clientDiary.length) % props.clientDiary.length
  selectedHotspotProductId.value = null
}

// Reviews carousel pagination
const reviewStart = ref(0)
const visibleReviews = computed(() => {
  const list = props.reviews || []
  const out = []
  for (let i = 0; i < Math.min(3, list.length); i++) {
    out.push(list[(reviewStart.value + i) % list.length])
  }
  return out
})
const nextReview = () => {
  reviewStart.value = (reviewStart.value + 1) % props.reviews.length
}
const prevReview = () => {
  reviewStart.value = (reviewStart.value - 1 + props.reviews.length) % props.reviews.length
}

onMounted(() => {
  slideTimer = setInterval(nextSlide, 6000)
  testTimer = setInterval(() => {
    activeTestimonial.value = (activeTestimonial.value + 1) % props.testimonials.length
  }, 5500)
})

onUnmounted(() => {
  if (slideTimer) clearInterval(slideTimer)
  if (testTimer) clearInterval(testTimer)
})
</script>

<template>
  <Head title="Bridal Couture, Silk Sarees & Designer Wear in Puducherry" />

  <StorefrontLayout>
    <!-- 1. Full-Bleed Hero Slideshow (matching liandli.in Prestige) -->
    <section class="Slideshow" aria-label="Featured collections slideshow">
      <div
        v-for="(slide, idx) in heroSlides"
        :key="slide.id"
        class="Slideshow__Slide"
        :class="{ 'Slideshow__Slide--active': idx === activeSlide }"
      >
        <img :src="slide.image" :alt="slide.title" class="Slideshow__Image" />
        <div class="Slideshow__Overlay" />
        <div class="Slideshow__Content">
          <p class="Slideshow__Eyebrow">{{ slide.eyebrow }}</p>
          <h1 class="Slideshow__Title">{{ slide.title }}</h1>
          <p class="Slideshow__Subtitle">{{ slide.subtitle }}</p>
          <Link :href="slide.ctaHref" class="Button Button--white">
            {{ slide.ctaLabel }}
          </Link>
        </div>
      </div>

      <button type="button" class="Slideshow__Arrow Slideshow__Arrow--prev" aria-label="Previous slide" @click="prevSlide">
        <ChevronLeft :size="20" :stroke-width="1.4" />
      </button>
      <button type="button" class="Slideshow__Arrow Slideshow__Arrow--next" aria-label="Next slide" @click="nextSlide">
        <ChevronRight :size="20" :stroke-width="1.4" />
      </button>

      <div class="Slideshow__Dots" role="tablist">
        <button
          v-for="(slide, idx) in heroSlides"
          :key="slide.id"
          type="button"
          class="PageDot"
          :class="{ 'PageDot--active': idx === activeSlide }"
          :aria-label="`Go to slide ${idx + 1}`"
          @click="activeSlide = idx"
        />
      </div>

      <button type="button" class="Slideshow__ScrollBtn" aria-label="Scroll to collections" @click="scrollPastHero">
        <ChevronDown :size="20" :stroke-width="1.4" />
      </button>
    </section>

    <!-- 2. Mobile Quick-Links Pill Strip (hidden-tablet-and-up matching liandli.in) -->
    <div class="QuickLinksBar" aria-label="Quick collections">
      <div class="QuickLinksBar__Track">
        <Link
          v-for="link in quickLinks"
          :key="link.label"
          :href="link.href"
          class="QuickLinksBar__Item"
        >
          {{ link.label }}
        </Link>
      </div>
    </div>

    <!-- 3. Collection List Grid (exact Prestige large overlay cards) -->
    <section id="collections-showcase" class="Section Section--spacingNormal">
      <div class="Container">
        <div class="CollectionGrid">
          <Link
            v-for="col in collections"
            :key="col.slug"
            :href="`/collections/${col.slug}`"
            class="CollectionCard"
          >
            <img :src="col.image" :alt="col.title" class="CollectionCard__Image" loading="lazy" />
            <div class="CollectionCard__Overlay" />
            <div class="CollectionCard__Content">
              <p class="CollectionCard__Eyebrow">{{ col.count }} Designs</p>
              <h2 class="CollectionCard__Title">{{ col.title }}</h2>
              <span class="Button Button--white Button--sm">View products</span>
            </div>
          </Link>
        </div>
      </div>
    </section>

    <!-- 4. Featured Collections (Tabbed: BEST SELLER / NEW ARRIVALS) -->
    <section class="Section Section--spacingNormal Section--bordered">
      <div class="Container">
        <div class="SectionHeader">
          <p class="SectionHeader__SubHeading">Featured Collections</p>
        </div>

        <div class="TabList" role="tablist">
          <button
            type="button"
            class="TabList__Item"
            :class="{ 'TabList__Item--active': activeTab === 'best' }"
            role="tab"
            :aria-selected="activeTab === 'best'"
            @click="activeTab = 'best'"
          >
            Best Seller
          </button>
          <button
            type="button"
            class="TabList__Item"
            :class="{ 'TabList__Item--active': activeTab === 'new' }"
            role="tab"
            :aria-selected="activeTab === 'new'"
            @click="activeTab = 'new'"
          >
            New Arrivals
          </button>
        </div>

        <div class="ProductGrid">
          <ProductCard
            v-for="product in displayedProducts"
            :key="`${activeTab}-${product.id}`"
            :product="product"
          />
        </div>

        <div class="SectionFooter">
          <Link
            :href="activeTab === 'best' ? '/collections/best-sellers' : '/collections/new-arrivals'"
            class="Button Button--primary"
          >
            View All
          </Link>
        </div>
      </div>
    </section>

    <!-- 5. Testimonials Band (exact #eaeaea background) -->
    <section class="TestimonialsBand" aria-label="Client testimonials">
      <div class="TestimonialsBand__Inner">
        <p class="TestimonialsBand__Quote">
          “{{ testimonials[activeTestimonial].quote }}”
        </p>
        <p class="TestimonialsBand__Author">
          {{ testimonials[activeTestimonial].author }} · {{ testimonials[activeTestimonial].location }}
        </p>
        <div class="TestimonialsBand__Dots">
          <button
            v-for="(item, idx) in testimonials"
            :key="item.id"
            type="button"
            class="PageDot PageDot--dark"
            :class="{ 'PageDot--active': idx === activeTestimonial }"
            :aria-label="`Show testimonial ${idx + 1}`"
            @click="activeTestimonial = idx"
          />
        </div>
      </div>
    </section>

    <!-- 6. About Us Full-Bleed Image Hero -->
    <section class="ImageHero">
      <img src="/images/hero-bridal.jpg" alt="Adhira Boutique Studio" class="ImageHero__Bg" loading="lazy" />
      <div class="ImageHero__Overlay" />
      <div class="ImageHero__Content">
        <p class="SectionHeader__SubHeading" style="color: rgba(255, 255, 255, 0.88)">About Us</p>
        <h2 class="ImageHero__Heading">
          Adhira Boutique, Puducherry’s destination for bespoke bridal couture, handwoven sarees, and Aari craftsmanship — tailored to honor timeless quality and comfort.
        </h2>
        <Link href="/about" class="Button Button--white">Discover Our Story</Link>
      </div>
    </section>

    <!-- 7. Client Diary ("Shop the Look" with interactive pulsing hotspots) -->
    <section class="Section Section--spacingNormal Section--bordered">
      <div class="Container">
        <div class="SectionHeader">
          <p class="SectionHeader__SubHeading">Shop the Look</p>
          <h2 class="SectionHeader__Heading">Client Diary</h2>
        </div>

        <div class="ShopTheLook">
          <div class="ShopTheLook__ImageWrap">
            <img
              :src="currentLook.image"
              :alt="currentLook.label"
              class="ShopTheLook__Image"
              loading="lazy"
            />
            <button
              v-for="(dot, dIdx) in currentLook.hotspots"
              :key="dot.id"
              type="button"
              class="ShopTheLook__Hotspot"
              :class="{ 'ShopTheLook__Hotspot--active': activeDiaryProduct?.id === dot.productId }"
              :style="{ left: dot.x + '%', top: dot.y + '%' }"
              :aria-label="`Inspect look item ${dIdx + 1}`"
              @click="selectedHotspotProductId = dot.productId"
            >
              {{ dIdx + 1 }}
            </button>
          </div>

          <div v-if="activeDiaryProduct" class="ShopTheLook__ProductSide">
            <span class="ShopTheLook__Tag">{{ currentLook.label }}</span>
            <Link :href="`/products/${activeDiaryProduct.slug}`" style="width: 100%">
              <img
                :src="activeDiaryProduct.image"
                :alt="activeDiaryProduct.title"
                class="ShopTheLook__ProdImg"
                loading="lazy"
              />
            </Link>
            <h3 class="ProductCard__Title" style="text-align: center; margin-bottom: 8px">
              <Link :href="`/products/${activeDiaryProduct.slug}`">
                {{ activeDiaryProduct.title }}
              </Link>
            </h3>
            <div class="ProductCard__Stars" style="justify-content: center; margin-bottom: 8px">
              <Star v-for="n in 5" :key="n" :size="12" fill="#f6a429" color="#f6a429" />
              <span class="ProductCard__ReviewCount">({{ activeDiaryProduct.reviewCount }})</span>
            </div>
            <p class="ProductCard__Price" style="margin: 0 0 20px; font-family: var(--heading-font-family); letter-spacing: 0.1em">
              From {{ shop.formatINR(activeDiaryProduct.price) }}
            </p>
            <Link :href="`/products/${activeDiaryProduct.slug}`" class="Button Button--primary">
              View this product
            </Link>
          </div>
        </div>

        <div class="ShopTheLook__Nav">
          <button type="button" class="CircleNavBtn" aria-label="Previous look" @click="selectLook(activeLook - 1)">
            <ChevronLeft :size="18" />
          </button>
          <div style="display: flex; gap: 10px">
            <button
              v-for="(look, idx) in clientDiary"
              :key="look.id"
              type="button"
              class="PageDot PageDot--dark"
              :class="{ 'PageDot--active': idx === activeLook }"
              :aria-label="`Go to look ${idx + 1}`"
              @click="selectLook(idx)"
            />
          </div>
          <button type="button" class="CircleNavBtn" aria-label="Next look" @click="selectLook(activeLook + 1)">
            <ChevronRight :size="18" />
          </button>
        </div>
      </div>
    </section>

    <!-- 8. Brand Story Rich Text Section -->
    <section class="Section Section--spacingNormal Section--bordered">
      <div class="RichTextStory">
        <p class="SectionHeader__SubHeading">Lawspet · Puducherry</p>
        <h2 class="SectionHeader__Heading">Adhira Boutique</h2>
        <p class="RichTextStory__Body">
          We founded Adhira Boutique with a simple vision: to craft graceful, customized designs that make your most cherished celebrations truly unforgettable. From heirloom Kanchipuram sarees and intricate Aari bridal blouses to soft cotton-lined Mom &amp; Me gowns, every silhouette is finished with care at <strong>{{ store.address }}</strong>.
        </p>
        <div style="display: flex; gap: 14px; justify-content: center; flex-wrap: wrap">
          <Link href="/contact" class="Button Button--primary">Visit Our Boutique</Link>
          <a :href="store.whatsappUrl" target="_blank" rel="noopener noreferrer" class="Button Button--secondary">
            Book WhatsApp Styling
          </a>
        </div>
      </div>
    </section>

    <!-- 9. Atmospheric Lookbook Banner -->
    <section class="LookbookBanner">
      <img src="/images/hero-sarees.jpg" alt="Adhira Couture Lookbook" class="LookbookBanner__Img" loading="lazy" />
      <div class="LookbookBanner__Overlay" />
      <div class="LookbookBanner__Content">
        <p class="SectionHeader__SubHeading" style="color: rgba(255, 255, 255, 0.9)">Bespoke Studio</p>
        <h2 class="ImageHero__Heading" style="margin-bottom: 20px">
          Custom Colors, Handwork &amp; Perfect Fittings
        </h2>
        <Link href="/collections/all" class="Button Button--white">Explore Lookbook</Link>
      </div>
    </section>

    <!-- 10. Blog Posts / Style Journal (3-col 16:9.5 matching liandli.in) -->
    <section class="Section Section--spacingNormal Section--bordered">
      <div class="Container">
        <div class="SectionHeader">
          <h2 class="SectionHeader__Heading">Blog Posts</h2>
        </div>

        <div class="BlogGrid">
          <article v-for="post in blogPosts" :key="post.slug" class="BlogCard">
            <Link :href="`/journal/${post.slug}`" class="BlogCard__Media">
              <img :src="post.image" :alt="post.title" class="BlogCard__Img" loading="lazy" />
            </Link>
            <h3 class="BlogCard__Title">
              <Link :href="`/journal/${post.slug}`">{{ post.title }}</Link>
            </h3>
            <p class="BlogCard__Excerpt">{{ post.excerpt }}</p>
            <Link :href="`/journal/${post.slug}`" class="Link--underline">Read more</Link>
          </article>
        </div>

        <div class="SectionFooter">
          <Link href="/journal" class="Button Button--secondary">View all articles</Link>
        </div>
      </div>
    </section>

    <!-- 11. Customer Reviews Carousel (Judge.me style) -->
    <section class="Section Section--spacingNormal Section--bordered">
      <div class="Container">
        <div class="SectionHeader">
          <h2 class="SectionHeader__Heading">Let customers speak for us</h2>
          <div class="ProductCard__Stars" style="justify-content: center; margin-top: 10px">
            <Star v-for="n in 5" :key="n" :size="15" fill="#f6a429" color="#f6a429" />
          </div>
          <p class="Text--subdued" style="font-size: 12.5px; margin: 6px 0 0">from 480+ happy clients</p>
        </div>

        <div class="ReviewsGrid">
          <article v-for="rev in visibleReviews" :key="rev.id" class="ReviewCard">
            <div class="ReviewCard__Top">
              <img :src="rev.image" :alt="rev.title" class="ReviewCard__Thumb" loading="lazy" />
              <div>
                <div class="ProductCard__Stars" style="margin-bottom: 4px">
                  <Star v-for="n in rev.rating" :key="n" :size="12" fill="#f6a429" color="#f6a429" />
                </div>
                <h3 class="ReviewCard__Title">{{ rev.title }}</h3>
              </div>
            </div>
            <p class="ReviewCard__Body">{{ rev.body }}</p>
            <div class="ReviewCard__Meta">
              <span>{{ rev.author }}</span>
              <span>{{ rev.date }}</span>
            </div>
          </article>
        </div>

        <div style="display: flex; justify-content: center; gap: 14px; margin-top: 28px">
          <button type="button" class="CircleNavBtn" aria-label="Previous reviews" @click="prevReview">
            <ChevronLeft :size="16" />
          </button>
          <button type="button" class="CircleNavBtn" aria-label="Next reviews" @click="nextReview">
            <ChevronRight :size="16" />
          </button>
        </div>
      </div>
    </section>

    <!-- 12. Instagram Feature Section ("BRAG ABOUT IT" matching liandli.in) -->
    <section class="Section Section--spacingNormal Section--bordered">
      <div class="Container">
        <div class="SectionHeader" style="margin-bottom: 24px">
          <p class="SectionHeader__SubHeading">Brag About It</p>
          <h2 class="SectionHeader__Heading">
            <a :href="store.instagramUrl" target="_blank" rel="noopener noreferrer">
              {{ store.instagramHandle }}
            </a>
          </h2>
          <p class="Text--subdued" style="font-size: 13px; margin: 10px 0 0">
            Tag #adhiraboutique on Instagram for a chance to be featured
          </p>
        </div>

        <div class="InstagramGrid">
          <a
            v-for="tile in instagramPosts"
            :key="tile.id"
            :href="store.instagramUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="InstagramTile"
          >
            <img :src="tile.image" :alt="tile.caption" class="InstagramTile__Img" loading="lazy" />
            <div class="InstagramTile__Overlay">
              <Instagram :size="20" :stroke-width="1.5" />
              <span>{{ tile.caption }}</span>
            </div>
          </a>
        </div>

        <div class="SectionFooter" style="margin-top: 32px">
          <a
            :href="store.instagramUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="Button Button--secondary"
          >
            <Instagram :size="14" />
            Follow {{ store.instagramHandle }}
          </a>
        </div>
      </div>
    </section>
  </StorefrontLayout>
</template>
