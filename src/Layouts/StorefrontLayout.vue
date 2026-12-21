<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Link, usePage } from '@inertiajs/vue3'
import {
  Menu,
  X,
  Search,
  Heart,
  ShoppingBag,
  User,
  ChevronDown,
  Plus,
  Minus,
  Trash2,
  Instagram,
  Phone,
  MapPin,
  Mail,
  MessageCircle,
  Check,
} from 'lucide-vue-next'
import { useStore } from '@/composables/useStore'
import WhatsAppFloat from '@/components/WhatsAppFloat.vue'

const page = usePage()
const storeInfo = computed(() => page.props.store)
const navMenu = computed(() => page.props.navMenu || [])
const searchCatalog = computed(() => page.props.quickSearchProducts || [])

const shop = useStore()

const isScrolled = ref(false)
const searchQuery = ref('')
const expandedSubmenu = ref(null)
const newsletterEmail = ref('')
const newsletterDone = ref(false)
const qvSize = ref('')
const qvQty = ref(1)
const qvNote = ref('')

const handleScroll = () => {
  isScrolled.value = window.scrollY > 40
}

const handleKeydown = (e) => {
  if (e.key === 'Escape') shop.closeAllOverlays()
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
})

const filteredSearch = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return searchCatalog.value.slice(0, 6)
  return searchCatalog.value
    .filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q)
    )
    .slice(0, 8)
})

const toggleSubmenu = (label) => {
  expandedSubmenu.value = expandedSubmenu.value === label ? null : label
}

const handleNewsletterSubmit = () => {
  if (!newsletterEmail.value.trim()) return
  newsletterDone.value = true
  newsletterEmail.value = ''
  shop.showToast('Thank you for subscribing to Adhira Boutique!')
}

const openQuickViewAdd = () => {
  const p = shop.quickViewProduct.value
  if (!p) return
  shop.addToCart(p, {
    size: qvSize.value || (p.sizes && p.sizes[0]) || 'Standard',
    quantity: qvQty.value,
    note: qvNote.value,
  })
  shop.quickViewProduct.value = null
  qvQty.value = 1
  qvNote.value = ''
}
</script>

<template>
  <div class="StorefrontShell">
    <!-- Announcement Bar (#696969 matching liandli.in) -->
    <div class="AnnouncementBar">
      <div class="AnnouncementBar__Wrapper">
        <p class="AnnouncementBar__Content">{{ storeInfo.announcement }}</p>
      </div>
    </div>

    <!-- Sticky Prestige Header -->
    <header class="HeaderSection" :class="{ 'HeaderSection--scrolled': isScrolled }">
      <div class="Header__Wrapper">
        <!-- Left: Hamburger Menu + subtle quick links on wide screens -->
        <div class="Header__FlexItem Header__FlexItem--fill">
          <button
            type="button"
            class="Header__IconBtn"
            aria-label="Open navigation menu"
            @click="shop.isMenuOpen.value = true"
          >
            <Menu :size="22" :stroke-width="1.5" />
          </button>

          <nav class="Header__DesktopQuickNav" aria-label="Featured navigation">
            <Link href="/collections/new-arrivals" class="Header__NavLink">New Arrivals</Link>
            <Link href="/collections/bridal-lehengas" class="Header__NavLink">Bridal</Link>
            <Link href="/collections/designer-sarees" class="Header__NavLink">Sarees</Link>
          </nav>
        </div>

        <!-- Center: Luxury Wordmark Logo -->
        <div class="Header__FlexItem Header__FlexItem--logo">
          <Link href="/" class="Header__LogoLink">
            <span class="Header__LogoWordmark">ADHIRA</span>
            <span class="Header__LogoSub">Boutique · Puducherry</span>
          </Link>
        </div>

        <!-- Right: Account, Wishlist, Search, Cart Icons -->
        <div class="Header__FlexItem Header__FlexItem--fill Header__FlexItem--right">
          <Link
            href="/contact"
            class="Header__IconBtn Header__HideMobile"
            aria-label="Visit store & contact"
            title="Visit Store"
          >
            <User :size="20" :stroke-width="1.45" />
          </Link>

          <button
            type="button"
            class="Header__IconBtn"
            aria-label="Open wishlist"
            @click="shop.isWishlistOpen.value = true"
          >
            <Heart :size="20" :stroke-width="1.45" />
            <span v-if="shop.wishlistCount.value > 0" class="Header__Badge Header__Badge--wish">
              {{ shop.wishlistCount.value }}
            </span>
          </button>

          <button
            type="button"
            class="Header__IconBtn"
            aria-label="Search collections"
            @click="shop.isSearchOpen.value = true"
          >
            <Search :size="20" :stroke-width="1.45" />
          </button>

          <button
            type="button"
            class="Header__IconBtn"
            aria-label="Open shopping bag"
            @click="shop.isCartOpen.value = true"
          >
            <ShoppingBag :size="20" :stroke-width="1.45" />
            <span v-if="shop.cartCount.value > 0" class="Header__Badge">
              {{ shop.cartCount.value }}
            </span>
          </button>
        </div>
      </div>
    </header>

    <!-- Main Page Slot -->
    <main>
      <slot />
    </main>

    <!-- Footer (Exact Prestige 5-block layout) -->
    <footer class="Footer">
      <div class="Container">
        <div class="Footer__Inner">
          <!-- Block 1: Brand & Address -->
          <div>
            <h2 class="Footer__Title">Follow Us</h2>
            <p class="Footer__Text"><strong>{{ storeInfo.name.toUpperCase() }}</strong></p>
            <p class="Footer__Text">
              {{ storeInfo.address }}<br />
              Phone: <a :href="storeInfo.phoneHref" style="color: #5c5c5c">{{ storeInfo.phone }}</a><br />
              {{ storeInfo.timings }}
            </p>
            <div class="Footer__Social">
              <a
                :href="storeInfo.instagramUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="Footer__SocialLink"
                aria-label="Instagram"
              >
                <Instagram :size="16" :stroke-width="1.6" />
              </a>
              <a
                :href="storeInfo.whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="Footer__SocialLink"
                aria-label="WhatsApp"
              >
                <MessageCircle :size="16" :stroke-width="1.6" />
              </a>
              <a :href="storeInfo.phoneHref" class="Footer__SocialLink" aria-label="Call us">
                <Phone :size="16" :stroke-width="1.6" />
              </a>
              <a :href="`mailto:${storeInfo.email}`" class="Footer__SocialLink" aria-label="Email us">
                <Mail :size="16" :stroke-width="1.6" />
              </a>
            </div>
          </div>

          <!-- Block 2: Quick Menu -->
          <div>
            <h2 class="Footer__Title">Quick Menu</h2>
            <ul class="Footer__LinkList">
              <li><Link href="/about" class="Footer__Link">About Us</Link></li>
              <li><Link href="/contact" class="Footer__Link">Contact Us</Link></li>
              <li><Link href="/collections/all" class="Footer__Link">All Collections</Link></li>
              <li><Link href="/collections/best-sellers" class="Footer__Link">Bestsellers</Link></li>
              <li><Link href="/journal" class="Footer__Link">Style Journal</Link></li>
              <li><Link href="/collections/ready-to-ship" class="Footer__Link">Ready To Ship</Link></li>
            </ul>
          </div>

          <!-- Block 3: Collections -->
          <div>
            <h2 class="Footer__Title">Collections</h2>
            <ul class="Footer__LinkList">
              <li><Link href="/collections/bridal-lehengas" class="Footer__Link">Bridal Lehengas</Link></li>
              <li><Link href="/collections/designer-sarees" class="Footer__Link">Designer Sarees</Link></li>
              <li><Link href="/collections/aari-blouses" class="Footer__Link">Aari Work Blouses</Link></li>
              <li><Link href="/collections/designer-gowns" class="Footer__Link">Designer Gowns</Link></li>
              <li><Link href="/collections/mom-and-me" class="Footer__Link">Mom &amp; Me Duos</Link></li>
              <li><Link href="/collections/festive-suits" class="Footer__Link">Festive &amp; Suits</Link></li>
            </ul>
          </div>

          <!-- Block 4: Policies -->
          <div>
            <h2 class="Footer__Title">Policies</h2>
            <ul class="Footer__LinkList">
              <li><Link href="/contact" class="Footer__Link">Contact Information</Link></li>
              <li><Link href="/about" class="Footer__Link">Custom Tailoring Guide</Link></li>
              <li><Link href="/about" class="Footer__Link">Shipping Policy</Link></li>
              <li><Link href="/about" class="Footer__Link">Exchange &amp; Returns</Link></li>
              <li><Link href="/about" class="Footer__Link">Privacy Policy</Link></li>
              <li><Link href="/about" class="Footer__Link">Terms of Service</Link></li>
            </ul>
          </div>

          <!-- Block 5: Subscribe -->
          <div>
            <h2 class="Footer__Title">Subscribe</h2>
            <p class="Footer__Text">
              Subscribe to receive updates, access to exclusive festive launches, and private bridal appointments.
            </p>
            <form @submit.prevent="handleNewsletterSubmit">
              <input
                v-model="newsletterEmail"
                type="email"
                required
                placeholder="Enter your email address"
                class="Footer__Input"
                aria-label="Email address"
              />
              <button type="submit" class="Button Button--primary Button--full">
                {{ newsletterDone ? 'Subscribed ✓' : 'Subscribe' }}
              </button>
            </form>
          </div>
        </div>

        <div class="Footer__Aside">
          <p style="margin: 0">© {{ new Date().getFullYear() }} {{ storeInfo.name }} · {{ storeInfo.address }}</p>
          <div style="display: flex; align-items: center; gap: 16px">
            <a :href="storeInfo.instagramUrl" target="_blank" rel="noopener noreferrer" class="Footer__Link">
              {{ storeInfo.instagramHandle }}
            </a>
            <span>·</span>
            <a :href="storeInfo.phoneHref" class="Footer__Link">{{ storeInfo.phone }}</a>
          </div>
        </div>
      </div>
    </footer>

    <!-- Floating WhatsApp Button (Bottom Left matching liandli.in) -->
    <WhatsAppFloat :href="storeInfo.whatsappUrl" />

    <!-- Backdrop for Drawers -->
    <transition name="fade">
      <div
        v-if="shop.isMenuOpen.value || shop.isCartOpen.value || shop.isWishlistOpen.value || shop.isSearchOpen.value"
        class="OverlayBackdrop"
        @click="shop.closeAllOverlays"
      />
    </transition>

    <!-- Left Slide-Out Navigation Drawer -->
    <transition name="slide-left">
      <aside v-if="shop.isMenuOpen.value" class="Drawer Drawer--left" aria-label="Main navigation">
        <div class="Drawer__Header">
          <span class="Heading u-h6">Menu</span>
          <button type="button" aria-label="Close menu" @click="shop.isMenuOpen.value = false">
            <X :size="20" :stroke-width="1.5" />
          </button>
        </div>

        <div class="Drawer__Body">
          <ul class="MenuList">
            <li v-for="item in navMenu" :key="item.label" class="MenuList__Item">
              <div v-if="item.children" class="MenuList__Parent">
                <button type="button" class="MenuList__Toggle" @click="toggleSubmenu(item.label)">
                  <span>{{ item.label }}</span>
                  <ChevronDown
                    :size="16"
                    :style="{ transform: expandedSubmenu === item.label ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }"
                  />
                </button>
                <ul v-if="expandedSubmenu === item.label" class="MenuList__Sub">
                  <li v-for="sub in item.children" :key="sub.label">
                    <Link
                      :href="sub.href"
                      class="MenuList__SubLink"
                      @click="shop.isMenuOpen.value = false"
                    >
                      {{ sub.label }}
                    </Link>
                  </li>
                </ul>
              </div>
              <Link
                v-else
                :href="item.href"
                class="MenuList__Link"
                @click="shop.isMenuOpen.value = false"
              >
                {{ item.label }}
              </Link>
            </li>
          </ul>
        </div>

        <div class="Drawer__Footer">
          <p class="MenuFooter__Line"><MapPin :size="14" /> {{ storeInfo.address }}</p>
          <p class="MenuFooter__Line">
            <Phone :size="14" />
            <a :href="storeInfo.phoneHref">{{ storeInfo.phone }}</a>
          </p>
          <p class="MenuFooter__Line" style="margin-bottom: 0">
            <Instagram :size="14" />
            <a :href="storeInfo.instagramUrl" target="_blank" rel="noopener noreferrer">
              {{ storeInfo.instagramHandle }}
            </a>
          </p>
        </div>
      </aside>
    </transition>

    <!-- Top Slide-Down Search Panel -->
    <transition name="slide-down">
      <div v-if="shop.isSearchOpen.value" class="SearchBarPanel">
        <div class="Container" style="padding: 0">
          <div class="SearchBarPanel__InputRow">
            <Search :size="20" color="#939393" :stroke-width="1.5" />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search sarees, bridal lehengas, Aari blouses, Mom & Me..."
              class="SearchBarPanel__Input"
              autofocus
            />
            <button type="button" aria-label="Close search" @click="shop.isSearchOpen.value = false">
              <X :size="22" :stroke-width="1.5" />
            </button>
          </div>

          <div class="SearchResults">
            <Link
              v-for="item in filteredSearch"
              :key="item.id"
              :href="`/products/${item.slug}`"
              class="SearchResultCard"
              @click="shop.isSearchOpen.value = false"
            >
              <img :src="item.image" :alt="item.title" class="SearchResultCard__Img" />
              <div>
                <p class="SearchResultCard__Title">{{ item.title }}</p>
                <p class="SearchResultCard__Price">{{ shop.formatINR(item.price) }}</p>
              </div>
            </Link>
          </div>

          <p v-if="filteredSearch.length === 0" class="Text--subdued" style="text-align: center; margin: 24px 0 0">
            No designs matched "{{ searchQuery }}". Try "Saree", "Lehenga", "Aari", or "Gown".
          </p>
        </div>
      </div>
    </transition>

    <!-- Right Slide-Out Cart Drawer -->
    <transition name="slide-right">
      <aside v-if="shop.isCartOpen.value" class="Drawer Drawer--right" aria-label="Shopping bag">
        <div class="Drawer__Header">
          <span class="Heading u-h6">Shopping Bag ({{ shop.cartCount.value }})</span>
          <button type="button" aria-label="Close bag" @click="shop.isCartOpen.value = false">
            <X :size="20" :stroke-width="1.5" />
          </button>
        </div>

        <div class="CartPromoNote">
          Buy 1 save 10% (ADHIRA10) · Buy 2 save 15% · Buy 3+ save 20%
        </div>

        <div class="Drawer__Body">
          <div v-if="shop.cart.value.length === 0" class="EmptyState">
            <ShoppingBag :size="38" :stroke-width="1.1" color="#c4c4c4" />
            <p class="Heading u-h6" style="margin-top: 14px">Your bag is empty</p>
            <p class="Text--subdued" style="font-size: 13px; margin: 8px 0 22px">
              Explore handcrafted bridal lehengas, Kanchipuram sarees &amp; custom designer wear.
            </p>
            <Link
              href="/collections/all"
              class="Button Button--primary Button--sm"
              @click="shop.isCartOpen.value = false"
            >
              Start Shopping
            </Link>
          </div>

          <div v-else class="CartList">
            <div v-for="item in shop.cart.value" :key="item.key" class="CartItem">
              <img :src="item.image" :alt="item.title" class="CartItem__Img" />
              <div class="CartItem__Info">
                <Link
                  :href="`/products/${item.slug}`"
                  class="CartItem__Title"
                  @click="shop.isCartOpen.value = false"
                >
                  {{ item.title }}
                </Link>
                <p class="CartItem__Meta">Size: {{ item.size }}</p>
                <p class="CartItem__Price">{{ shop.formatINR(item.price) }}</p>
                <div class="CartItem__Actions">
                  <div class="QtyBox">
                    <button type="button" aria-label="Decrease quantity" @click="shop.updateCartQty(item.key, -1)">
                      <Minus :size="12" />
                    </button>
                    <span>{{ item.quantity }}</span>
                    <button type="button" aria-label="Increase quantity" @click="shop.updateCartQty(item.key, 1)">
                      <Plus :size="12" />
                    </button>
                  </div>
                  <button
                    type="button"
                    class="CartItem__Remove"
                    aria-label="Remove item"
                    @click="shop.removeFromCart(item.key)"
                  >
                    <Trash2 :size="14" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-if="shop.cart.value.length > 0" class="Drawer__Footer">
          <div class="PromoInputRow">
            <input
              v-model="shop.promoCode.value"
              type="text"
              placeholder="Promo code (e.g. ADHIRA10)"
              class="Footer__Input"
              style="margin-bottom: 0; padding: 10px 12px"
            />
          </div>

          <div class="CartSummaryRow">
            <span>Subtotal</span>
            <span>{{ shop.formatINR(shop.cartSubtotal.value) }}</span>
          </div>
          <div v-if="shop.discountAmount.value > 0" class="CartSummaryRow CartSummaryRow--discount">
            <span>Offer Discount ({{ Math.round(shop.discountRate.value * 100) }}%)</span>
            <span>− {{ shop.formatINR(shop.discountAmount.value) }}</span>
          </div>
          <div class="CartSummaryRow CartSummaryRow--total">
            <span>Estimated Total</span>
            <span>{{ shop.formatINR(shop.cartTotal.value) }}</span>
          </div>

          <a
            :href="shop.buildWhatsAppOrderUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="Button Button--primary Button--full"
            style="margin-top: 14px"
          >
            <MessageCircle :size="15" />
            Enquire &amp; Order via WhatsApp
          </a>
        </div>
      </aside>
    </transition>

    <!-- Right Slide-Out Wishlist Drawer -->
    <transition name="slide-right">
      <aside v-if="shop.isWishlistOpen.value" class="Drawer Drawer--right" aria-label="Wishlist">
        <div class="Drawer__Header">
          <span class="Heading u-h6">Wishlist ({{ shop.wishlistCount.value }})</span>
          <button type="button" aria-label="Close wishlist" @click="shop.isWishlistOpen.value = false">
            <X :size="20" :stroke-width="1.5" />
          </button>
        </div>

        <div class="Drawer__Body">
          <div v-if="shop.wishlist.value.length === 0" class="EmptyState">
            <Heart :size="38" :stroke-width="1.1" color="#c4c4c4" />
            <p class="Heading u-h6" style="margin-top: 14px">No saved pieces yet</p>
            <p class="Text--subdued" style="font-size: 13px; margin: 8px 0 22px">
              Tap the heart icon on any design to save it for your upcoming occasion.
            </p>
            <Link
              href="/collections/all"
              class="Button Button--primary Button--sm"
              @click="shop.isWishlistOpen.value = false"
            >
              Browse Collections
            </Link>
          </div>

          <div v-else class="CartList">
            <div v-for="item in shop.wishlist.value" :key="item.id" class="CartItem">
              <img :src="item.image" :alt="item.title" class="CartItem__Img" />
              <div class="CartItem__Info">
                <Link
                  :href="`/products/${item.slug}`"
                  class="CartItem__Title"
                  @click="shop.isWishlistOpen.value = false"
                >
                  {{ item.title }}
                </Link>
                <p class="CartItem__Price">{{ shop.formatINR(item.price) }}</p>
                <div class="CartItem__Actions">
                  <button
                    type="button"
                    class="Button Button--primary Button--sm"
                    style="padding: 7px 14px; font-size: 10px"
                    @click="shop.addToCart(item)"
                  >
                    Move to Bag
                  </button>
                  <button
                    type="button"
                    class="CartItem__Remove"
                    aria-label="Remove from wishlist"
                    @click="shop.toggleWishlist(item)"
                  >
                    <Trash2 :size="14" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </transition>

    <!-- Quick View Modal -->
    <transition name="fade">
      <div
        v-if="shop.quickViewProduct.value"
        class="ModalOverlay"
        @click.self="shop.quickViewProduct.value = null"
      >
        <div class="QuickViewModal" role="dialog" aria-modal="true">
          <button
            type="button"
            class="QuickViewClose"
            aria-label="Close quick view"
            @click="shop.quickViewProduct.value = null"
          >
            <X :size="20" :stroke-width="1.5" />
          </button>

          <div class="QuickViewMedia">
            <img
              :src="shop.quickViewProduct.value.image"
              :alt="shop.quickViewProduct.value.title"
              class="QuickViewMedia__Img"
            />
          </div>

          <div class="QuickViewBody">
            <p class="SectionHeader__SubHeading" style="text-align: left">
              {{ shop.quickViewProduct.value.category }}
            </p>
            <h2 class="Heading u-h4" style="margin-bottom: 12px">
              {{ shop.quickViewProduct.value.title }}
            </h2>
            <p class="QuickViewPrice">
              {{ shop.formatINR(shop.quickViewProduct.value.price) }}
              <span
                v-if="shop.quickViewProduct.value.compareAtPrice"
                class="ProductCard__Compare"
                style="margin-left: 8px"
              >
                {{ shop.formatINR(shop.quickViewProduct.value.compareAtPrice) }}
              </span>
            </p>
            <p class="QuickViewDesc">{{ shop.quickViewProduct.value.description }}</p>

            <div class="QuickViewField">
              <label class="QuickViewLabel">Select Size</label>
              <div class="SizePills">
                <button
                  v-for="sz in shop.quickViewProduct.value.sizes || ['Standard']"
                  :key="sz"
                  type="button"
                  class="SizePill"
                  :class="{ 'SizePill--active': (qvSize || shop.quickViewProduct.value.sizes?.[0]) === sz }"
                  @click="qvSize = sz"
                >
                  {{ sz }}
                </button>
              </div>
            </div>

            <div class="QuickViewField">
              <label class="QuickViewLabel">Custom Stitching Note (Optional)</label>
              <input
                v-model="qvNote"
                type="text"
                placeholder="e.g. Elbow sleeves, custom blouse measurements..."
                class="Footer__Input"
                style="margin-bottom: 0"
              />
            </div>

            <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 20px">
              <button type="button" class="Button Button--primary Button--full" @click="openQuickViewAdd">
                Add to Bag
              </button>
              <Link
                :href="`/products/${shop.quickViewProduct.value.slug}`"
                class="Button Button--secondary Button--full"
                @click="shop.quickViewProduct.value = null"
              >
                View Full Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- Toast Feedback -->
    <transition name="fade">
      <div v-if="shop.toastMessage.value" class="Toast" role="status">
        <Check :size="14" style="vertical-align: -2px; margin-right: 6px" />
        {{ shop.toastMessage.value }}
      </div>
    </transition>
  </div>
</template>

<style scoped>
.MenuList {
  list-style: none;
  margin: 0;
  padding: 0;
}
.MenuList__Item {
  border-bottom: 1px solid var(--footer-border-color);
}
.MenuList__Link,
.MenuList__Toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 15px 0;
  font-family: var(--heading-font-family);
  font-size: 13px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--heading-color);
}
.MenuList__Sub {
  list-style: none;
  margin: 0 0 12px;
  padding: 0 0 0 14px;
}
.MenuList__SubLink {
  display: block;
  padding: 8px 0;
  font-size: 13px;
  color: var(--text-color-light);
}
.MenuList__SubLink:hover {
  color: var(--heading-color);
}
.MenuFooter__Line {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: var(--text-color-light);
  margin: 0 0 8px;
}
.SearchBarPanel__InputRow {
  display: flex;
  align-items: center;
  gap: 14px;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 14px;
}
.SearchBarPanel__Input {
  flex: 1;
  border: none;
  outline: none;
  font-family: var(--heading-font-family);
  font-size: 16px;
  letter-spacing: 0.08em;
  color: var(--link-color);
}
.SearchResults {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  margin-top: 24px;
}
.SearchResultCard {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px;
  border: 1px solid transparent;
  transition: border-color 0.2s ease;
}
.SearchResultCard:hover {
  border-color: var(--border-color);
}
.SearchResultCard__Img {
  width: 58px;
  height: 72px;
  object-fit: cover;
  background: #f4f4f4;
  flex-shrink: 0;
}
.SearchResultCard__Title {
  font-family: var(--heading-font-family);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin: 0 0 4px;
  color: var(--heading-color);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.SearchResultCard__Price {
  font-size: 12px;
  color: var(--text-color-light);
  margin: 0;
}
.CartPromoNote {
  background: #f6f6f6;
  padding: 9px 18px;
  font-size: 11px;
  letter-spacing: 0.06em;
  text-align: center;
  color: var(--heading-color);
  border-bottom: 1px solid var(--border-color);
}
.EmptyState {
  text-align: center;
  padding: 60px 18px;
}
.CartList {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.CartItem {
  display: flex;
  gap: 14px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--footer-border-color);
}
.CartItem__Img {
  width: 82px;
  height: 102px;
  object-fit: cover;
  background: #f4f4f4;
  flex-shrink: 0;
}
.CartItem__Info {
  flex: 1;
  min-width: 0;
}
.CartItem__Title {
  font-family: var(--heading-font-family);
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--heading-color);
  display: block;
  margin-bottom: 4px;
}
.CartItem__Meta {
  font-size: 11.5px;
  color: var(--text-color-light);
  margin: 0 0 6px;
}
.CartItem__Price {
  font-family: var(--heading-font-family);
  font-size: 12.5px;
  color: var(--link-color);
  margin: 0 0 10px;
}
.CartItem__Actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.QtyBox {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  border: 1px solid var(--border-color);
  padding: 5px 10px;
  font-size: 12px;
}
.CartItem__Remove {
  color: var(--text-color-light);
}
.CartItem__Remove:hover {
  color: var(--product-sale-price-color);
}
.PromoInputRow {
  margin-bottom: 14px;
}
.CartSummaryRow {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--text-color);
  margin-bottom: 6px;
}
.CartSummaryRow--discount {
  color: #2e7d32;
}
.CartSummaryRow--total {
  font-family: var(--heading-font-family);
  font-size: 14px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--link-color);
  border-top: 1px solid var(--footer-border-color);
  padding-top: 10px;
  margin-top: 8px;
}
.QuickViewClose {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 4;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
}
.QuickViewMedia {
  background: #f5f4f2;
}
.QuickViewMedia__Img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  max-height: 600px;
}
.QuickViewBody {
  padding: 36px 32px;
}
.QuickViewPrice {
  font-family: var(--heading-font-family);
  font-size: 16px;
  letter-spacing: 0.1em;
  color: var(--link-color);
  margin: 0 0 14px;
}
.QuickViewDesc {
  font-size: 13px;
  line-height: 1.7;
  color: var(--text-color);
  margin: 0 0 20px;
}
.QuickViewField {
  margin-bottom: 16px;
}
.QuickViewLabel {
  display: block;
  font-family: var(--heading-font-family);
  font-size: 10.5px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--text-color-light);
  margin-bottom: 8px;
}
.SizePills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.SizePill {
  padding: 7px 12px;
  border: 1px solid var(--border-color);
  font-family: var(--heading-font-family);
  font-size: 11px;
  letter-spacing: 0.08em;
  color: var(--heading-color);
  transition: all 0.2s ease;
}
.SizePill--active,
.SizePill:hover {
  border-color: var(--heading-color);
  background: var(--heading-color);
  color: #ffffff;
}
@media (max-width: 960px) {
  .SearchResults {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 600px) {
  .SearchResults {
    grid-template-columns: 1fr;
  }
}
</style>
