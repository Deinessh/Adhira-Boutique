<script setup>
import { ref } from 'vue'
import { Head } from '@inertiajs/vue3'
import { MapPin, Phone, Clock, Instagram, MessageCircle, Check } from 'lucide-vue-next'
import StorefrontLayout from '@/Layouts/StorefrontLayout.vue'
import { useStore } from '@/composables/useStore'

const props = defineProps({
  store: Object,
})

const shop = useStore()
const form = ref({
  name: '',
  phone: '',
  interest: 'Bridal Lehenga / Custom Outfit',
  message: '',
})
const submitted = ref(false)

const submitEnquiry = () => {
  submitted.value = true
  const msg = `Hello Adhira Boutique! My name is ${form.value.name} (${form.value.phone}). I am enquiring about: ${form.value.interest}. ${form.value.message}`
  shop.showToast('Opening WhatsApp enquiry with your details!')
  window.open(`https://wa.me/919894342656?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
}
</script>

<template>
  <Head title="Contact & Store Location" />

  <StorefrontLayout>
    <section class="Section Section--spacingNormal">
      <div class="Container">
        <div class="SectionHeader">
          <p class="SectionHeader__SubHeading">Visit Us in Puducherry</p>
          <h1 class="SectionHeader__Heading">Contact Adhira Boutique</h1>
        </div>

        <div class="ContactGrid">
          <!-- Store Details -->
          <div class="ContactCard">
            <h2 class="Heading u-h4" style="margin-bottom: 22px">Boutique Details</h2>

            <div class="ContactRow">
              <MapPin :size="18" class="ContactIcon" />
              <div>
                <p class="ContactLabel">Address</p>
                <p class="ContactValue">{{ store.address }}</p>
              </div>
            </div>

            <div class="ContactRow">
              <Phone :size="18" class="ContactIcon" />
              <div>
                <p class="ContactLabel">Phone / WhatsApp</p>
                <p class="ContactValue">
                  <a :href="store.phoneHref">{{ store.phone }}</a>
                </p>
              </div>
            </div>

            <div class="ContactRow">
              <Instagram :size="18" class="ContactIcon" />
              <div>
                <p class="ContactLabel">Instagram</p>
                <p class="ContactValue">
                  <a :href="store.instagramUrl" target="_blank" rel="noopener noreferrer">
                    {{ store.instagramHandle }}
                  </a>
                </p>
              </div>
            </div>

            <div class="ContactRow">
              <Clock :size="18" class="ContactIcon" />
              <div>
                <p class="ContactLabel">Store Hours</p>
                <p class="ContactValue">{{ store.timings }} ({{ store.sundayNote }})</p>
              </div>
            </div>

            <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-top: 26px">
              <a :href="store.whatsappUrl" target="_blank" rel="noopener noreferrer" class="Button Button--primary">
                <MessageCircle :size="15" />
                Chat on WhatsApp
              </a>
              <a :href="store.instagramUrl" target="_blank" rel="noopener noreferrer" class="Button Button--secondary">
                <Instagram :size="15" />
                View Instagram
              </a>
            </div>
          </div>

          <!-- Enquiry Form -->
          <div class="ContactCard">
            <h2 class="Heading u-h4" style="margin-bottom: 22px">Book a Custom Styling Consultation</h2>
            <form @submit.prevent="submitEnquiry">
              <label class="FormLabel">Full Name</label>
              <input v-model="form.name" required type="text" placeholder="Your name" class="Footer__Input" />

              <label class="FormLabel">Phone / WhatsApp Number</label>
              <input v-model="form.phone" required type="tel" placeholder="+91 98XXX XXXXX" class="Footer__Input" />

              <label class="FormLabel">I am interested in</label>
              <select v-model="form.interest" class="Footer__Input" style="background: #fff">
                <option>Bridal Lehenga / Custom Outfit</option>
                <option>Kanchipuram / Designer Saree</option>
                <option>Aari Work Bridal Blouse</option>
                <option>Mom &amp; Me Combo</option>
                <option>Designer Party Gown</option>
                <option>Festive Anarkali / Suit Set</option>
              </select>

              <label class="FormLabel">Message / Event Date</label>
              <textarea
                v-model="form.message"
                rows="4"
                placeholder="Tell us about your event date, preferred colors, or sizing requirements..."
                class="Footer__Input"
                style="resize: vertical"
              />

              <button type="submit" class="Button Button--primary Button--full">
                <Check v-if="submitted" :size="15" />
                {{ submitted ? 'Enquiry Ready on WhatsApp' : 'Send Enquiry via WhatsApp' }}
              </button>
            </form>
          </div>
        </div>

        <!-- Map Embed -->
        <div class="MapWrap">
          <iframe
            title="Adhira Boutique Location Map"
            src="https://maps.google.com/maps?q=19%20SH%2049%20Lawspet%20Puducherry%20605008&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="380"
            style="border: 0; filter: grayscale(0.25) contrast(0.96)"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  </StorefrontLayout>
</template>

<style scoped>
.ContactGrid {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 40px;
}
.ContactCard {
  border: 1px solid var(--border-color);
  padding: 38px 34px;
  background: #ffffff;
}
.ContactRow {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px 0;
  border-bottom: 1px solid var(--footer-border-color);
}
.ContactIcon {
  color: var(--heading-color);
  margin-top: 3px;
  flex-shrink: 0;
}
.ContactLabel {
  font-family: var(--heading-font-family);
  font-size: 10.5px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--text-color-light);
  margin: 0 0 4px;
}
.ContactValue {
  font-size: 14px;
  color: var(--link-color);
  margin: 0;
}
.FormLabel {
  display: block;
  font-family: var(--heading-font-family);
  font-size: 10.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--heading-color);
  margin-bottom: 6px;
}
.MapWrap {
  margin-top: 48px;
  border: 1px solid var(--border-color);
  overflow: hidden;
}
@media (max-width: 860px) {
  .ContactGrid {
    grid-template-columns: 1fr;
  }
  .ContactCard {
    padding: 26px 20px;
  }
}
</style>
