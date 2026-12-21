<script setup>
import { Head, Link } from '@inertiajs/vue3'
import { ArrowLeft } from 'lucide-vue-next'
import StorefrontLayout from '@/Layouts/StorefrontLayout.vue'

defineProps({
  blogPosts: Array,
  selectedPost: Object,
})
</script>

<template>
  <Head :title="selectedPost ? selectedPost.title : 'Style Journal'" />

  <StorefrontLayout>
    <section v-if="selectedPost" class="Section Section--spacingNormal">
      <div class="Container--narrow">
        <Link href="/journal" class="Link--underline" style="margin-bottom: 24px">
          <ArrowLeft :size="13" style="vertical-align: -2px; margin-right: 4px" />
          Back to Journal
        </Link>
        <p class="SectionHeader__SubHeading" style="text-align: left; margin-top: 16px">
          {{ selectedPost.category }} · {{ selectedPost.date }} · {{ selectedPost.readTime }}
        </p>
        <h1 class="Heading u-h1" style="margin-bottom: 24px">{{ selectedPost.title }}</h1>
        <div class="ArticleHeroImg">
          <img :src="selectedPost.image" :alt="selectedPost.title" />
        </div>
        <div class="ArticleContent">
          <p v-for="(para, idx) in selectedPost.content" :key="idx">{{ para }}</p>
        </div>
        <div style="margin-top: 40px; padding-top: 28px; border-top: 1px solid var(--border-color); text-align: center">
          <Link href="/collections/all" class="Button Button--primary">Explore Collections</Link>
        </div>
      </div>
    </section>

    <section v-else class="Section Section--spacingNormal">
      <div class="Container">
        <div class="SectionHeader">
          <p class="SectionHeader__SubHeading">Stories &amp; Guides</p>
          <h1 class="SectionHeader__Heading">Adhira Style Journal</h1>
        </div>
        <div class="BlogGrid">
          <article v-for="post in blogPosts" :key="post.slug" class="BlogCard">
            <Link :href="`/journal/${post.slug}`" class="BlogCard__Media">
              <img :src="post.image" :alt="post.title" class="BlogCard__Img" />
            </Link>
            <p class="SectionHeader__SubHeading" style="text-align: left; margin-bottom: 6px">
              {{ post.category }} · {{ post.date }}
            </p>
            <h2 class="BlogCard__Title">
              <Link :href="`/journal/${post.slug}`">{{ post.title }}</Link>
            </h2>
            <p class="BlogCard__Excerpt">{{ post.excerpt }}</p>
            <Link :href="`/journal/${post.slug}`" class="Link--underline">Read more</Link>
          </article>
        </div>
      </div>
    </section>
  </StorefrontLayout>
</template>

<style scoped>
.ArticleHeroImg {
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #f3f1ed;
  margin-bottom: 32px;
}
.ArticleHeroImg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.ArticleContent p {
  font-size: 15px;
  line-height: 1.9;
  color: var(--text-color);
  margin: 0 0 20px;
}
</style>
