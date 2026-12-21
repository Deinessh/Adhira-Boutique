import { ref, computed, watch } from 'vue'

const CART_KEY = 'adhira_cart_v1'
const WISHLIST_KEY = 'adhira_wishlist_v1'

function loadJson(key, fallback) {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

const cart = ref(loadJson(CART_KEY, []))
const wishlist = ref(loadJson(WISHLIST_KEY, []))
const promoCode = ref('')

const isMenuOpen = ref(false)
const isSearchOpen = ref(false)
const isCartOpen = ref(false)
const isWishlistOpen = ref(false)
const quickViewProduct = ref(null)
const toastMessage = ref('')
let toastTimer = null

if (typeof window !== 'undefined') {
  watch(
    cart,
    (val) => {
      try {
        window.localStorage.setItem(CART_KEY, JSON.stringify(val))
      } catch {
        // ignore storage errors
      }
    },
    { deep: true }
  )
  watch(
    wishlist,
    (val) => {
      try {
        window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(val))
      } catch {
        // ignore storage errors
      }
    },
    { deep: true }
  )
}

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
    .format(Number(amount || 0))
    .replace('₹', '₹ ')
}

export function useStore() {
  const showToast = (msg) => {
    toastMessage.value = msg
    if (toastTimer) clearTimeout(toastTimer)
    toastTimer = setTimeout(() => {
      toastMessage.value = ''
    }, 2800)
  }

  const cartCount = computed(() =>
    cart.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const wishlistCount = computed(() => wishlist.value.length)

  const cartSubtotal = computed(() =>
    cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  const discountRate = computed(() => {
    const code = promoCode.value.trim().toUpperCase()
    if (code === 'ADHIRA20' || cartCount.value >= 3) return 0.2
    if (code === 'ADHIRA15' || cartCount.value === 2) return 0.15
    if (code === 'ADHIRA10' || cartCount.value === 1) return code === 'ADHIRA10' ? 0.1 : 0
    return 0
  })

  const discountAmount = computed(() => Math.round(cartSubtotal.value * discountRate.value))
  const cartTotal = computed(() => Math.max(0, cartSubtotal.value - discountAmount.value))

  const addToCart = (product, options = {}) => {
    const size = options.size || (product.sizes && product.sizes[0]) || 'Standard'
    const qty = Number(options.quantity || 1)
    const key = `${product.id}__${size}`
    const existing = cart.value.find((i) => i.key === key)
    if (existing) {
      existing.quantity += qty
    } else {
      cart.value.push({
        key,
        id: product.id,
        slug: product.slug,
        title: product.shortTitle || product.title,
        price: product.price,
        image: product.image,
        size,
        quantity: qty,
        note: options.note || '',
      })
    }
    showToast(`Added "${product.shortTitle || product.title}" to your bag`)
    isCartOpen.value = true
  }

  const removeFromCart = (key) => {
    cart.value = cart.value.filter((i) => i.key !== key)
  }

  const updateCartQty = (key, delta) => {
    const item = cart.value.find((i) => i.key === key)
    if (!item) return
    item.quantity += delta
    if (item.quantity <= 0) {
      removeFromCart(key)
    }
  }

  const isInWishlist = (productId) =>
    wishlist.value.some((item) => item.id === productId)

  const toggleWishlist = (product) => {
    if (isInWishlist(product.id)) {
      wishlist.value = wishlist.value.filter((item) => item.id !== product.id)
      showToast('Removed from wishlist')
    } else {
      wishlist.value.push({
        id: product.id,
        slug: product.slug,
        title: product.shortTitle || product.title,
        price: product.price,
        compareAtPrice: product.compareAtPrice || null,
        image: product.image,
        category: product.category,
      })
      showToast(`Saved "${product.shortTitle || product.title}" to wishlist`)
    }
  }

  const closeAllOverlays = () => {
    isMenuOpen.value = false
    isSearchOpen.value = false
    isCartOpen.value = false
    isWishlistOpen.value = false
    quickViewProduct.value = null
  }

  const buildWhatsAppOrderUrl = (extraText = '') => {
    const lines = ['Hello Adhira Boutique! I would like to enquire about:']
    if (extraText) {
      lines.push(extraText)
    } else if (cart.value.length > 0) {
      cart.value.forEach((item, idx) => {
        lines.push(`${idx + 1}. ${item.title} (${item.size}) x${item.quantity} — ${formatINR(item.price * item.quantity)}`)
      })
      lines.push(`Total: ${formatINR(cartTotal.value)}`)
    }
    lines.push('Address: 1 9, SH 49, Lawspet, Puducherry, 605008')
    return `https://wa.me/919894342656?text=${encodeURIComponent(lines.join('\n'))}`
  }

  return {
    cart,
    wishlist,
    promoCode,
    cartCount,
    wishlistCount,
    cartSubtotal,
    discountRate,
    discountAmount,
    cartTotal,
    isMenuOpen,
    isSearchOpen,
    isCartOpen,
    isWishlistOpen,
    quickViewProduct,
    toastMessage,
    addToCart,
    removeFromCart,
    updateCartQty,
    isInWishlist,
    toggleWishlist,
    closeAllOverlays,
    showToast,
    formatINR,
    buildWhatsAppOrderUrl,
  }
}
