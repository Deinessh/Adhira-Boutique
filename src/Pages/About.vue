<script setup>
import { Head, Link } from '@inertiajs/vue3'
import { MapPin, Phone, Clock, Instagram } from 'lucide-vue-next'
import StorefrontLayout from '@/Layouts/StorefrontLayout.vue'

defineProps({
  store: Object,
  testimonials: Array,
})
</script>

<template>
  <Head title="About Us" />

  <StorefrontLayout>
    <section class="ImageHero" style="min-height: 380px">
      <img src="/images/hero-bridal.jpg" alt="Adhira Boutique Craftsmanship" class="ImageHero__Bg" />
      <div class="ImageHero__Overlay" />
      <div class="ImageHero__Content">
        <p class="SectionHeader__SubHeading" style="color: rgba(255, 255, 255, 0.85)">Our Story</p>
        <h1 class="ImageHero__Heading" style="margin-bottom: 12px">
          Crafted with Grace in Lawspet, Puducherry
        </h1>
        <p style="font-size: 14px; opacity: 0.92; margin: 0">
          Bespoke bridal couture, heirloom Kanchipuram sarees, Aari handwork &amp; joyful Mom &amp; Me ensembles.
        </p>
      </div>
    </section>

    <section class="Section Section--spacingNormal">
      <div class="RichTextStory">
        <h2 class="SectionHeader__Heading">The Adhira Philosophy</h2>
        <p class="RichTextStory__Body">
          At Adhira Boutique, every garment begins as a conversation about your occasion, your comfort, and your personal palette. Nestled on SH 49 in Lawspet, Puducherry, our studio blends South Indian heritage weaving and intricate Aari hand embroidery with airy, modern silhouettes.
        </p>
        <p class="RichTextStory__Body">
          Whether we are tailoring a bride’s heirloom reception lehenga, draping a luminous ivory tissue Kanchipuram saree, or lining a little girl’s first birthday gown with breathable pure cotton, our promise remains unchanged: thoughtful craftsmanship, transparent pricing, and a fit made truly yours.
        </p>
      </div>
    </section>

    <section class="Section Section--spacingNormal Section--bordered" style="background: #fafafa">
      <div class="Container">
        <div class="PillarsGrid">
          <div class="PillarCard">
            <span class="PillarNum">01</span>
            <h3 class="Heading u-h5" style="margin-bottom: 10px">Bespoke Customization</h3>
            <p class="Text--subdued" style="font-size: 13.5px; margin: 0">
              Choose your silk shades, necklines, sleeve lengths, and embroidery density with personal studio consultations.
            </p>
          </div>
          <div class="PillarCard">
            <span class="PillarNum">02</span>
            <h3 class="Heading u-h5" style="margin-bottom: 10px">Authentic Aari Handwork</h3>
            <p class="Text--subdued" style="font-size: 13.5px; margin: 0">
              Finely detailed maggam, antique zardozi, and freshwater pearl embroidery worked patiently on traditional frames.
            </p>
          </div>
          <div class="PillarCard">
            <span class="PillarNum">03</span>
            <h3 class="Heading u-h5" style="margin-bottom: 10px">Skin-Friendly Comfort</h3>
            <p class="Text--subdued" style="font-size: 13.5px; margin: 0">
              Breathable pure cotton inner linings across bridal blouses, festive wear, and Mom &amp; Me kids’ couture.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="Section Section--spacingNormal Section--bordered">
      <div class="Container StudioVisit">
        <div>
          <p class="SectionHeader__SubHeading" style="text-align: left">Visit Our Atelier</p>
          <h2 class="Heading u-h2" style="margin-bottom: 18px">{{ store.name }}</h2>
          <p class="VisitLine"><MapPin :size="16" /> {{ store.address }}</p>
          <p class="VisitLine"><Phone :size="16" /> <a :href="store.phoneHref">{{ store.phone }}</a></p>
          <p class="VisitLine"><Clock :size="16" /> {{ store.timings }} · {{ store.sundayNote }}</p>
          <p class="VisitLine">
            <Instagram :size="16" />
            <a :href="store.instagramUrl" target="_blank" rel="noopener noreferrer">
              {{ store.instagramHandle }}
            </a>
          </p>
          <div style="display: flex; gap: 14px; margin-top: 26px; flex-wrap: wrap">
            <Link href="/contact" class="Button Button--primary">Book an Appointment</Link>
            <Link href="/collections/all" class="Button Button--secondary">Shop Collections</Link>
          </div>
        </div>
        <div class="StudioVisit__ImgWrap">
          <img src="/images/hero-mom-me.jpg" alt="Adhira Boutique Studio Collection" />
        </div>
      </div>
    </section>
  </StorefrontLayout>
</template>

<style scoped>
.PillarsGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 36px;
}
.PillarCard {
  background: #ffffff;
  border: 1px solid var(--border-color);
  padding: 36px 28px;
}
.PillarNum {
  display: block;
  font-family: var(--heading-font-family);
  font-size: 26px;
  letter-spacing: 0.14em;
  color: #c8c4be;
  margin-bottom: 14px;
}
.StudioVisit {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 54px;
  align-items: center;
}
.VisitLine {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: var(--text-color);
  margin: 0 0 12px;
}
.StudioVisit__ImgWrap {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: #f5f4f2;
}
.StudioVisit__ImgWrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
@media (max-width: 860px) {
  .PillarsGrid,
  .StudioVisit {
    grid-template-columns: 1fr;
  }
}
</style>
