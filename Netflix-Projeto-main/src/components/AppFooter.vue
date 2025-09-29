<template>
  <v-footer
    app
    height="60"
    class="d-flex align-center justify-center px-6 netflix-footer"
  >
    <!-- Ícones sociais -->
    <div>
      <a
        v-for="item in items"
        :key="item.title"
        class="d-inline-block mx-3 social-link"
        :href="item.href"
        rel="noopener noreferrer"
        target="_blank"
        :title="item.title"
      >
        <v-icon
          :icon="item.icon"
          size="24"
        />
      </a>
    </div>

    <!-- Texto -->
    <div
      class="text-caption"
      style="position: absolute; right: 16px; color: #aaa;"
    >
      &copy; 2025 <strong>Netflix Clone</strong> —
      <span class="d-none d-sm-inline-block">Projeto Acadêmico</span>
    </div>
  </v-footer>
</template>

<script setup>
const items = [
  {
    title: 'Facebook',
    icon: 'mdi-facebook',
    href: 'https://facebook.com/netflix',
  },
  {
    title: 'Instagram',
    icon: 'mdi-instagram',
    href: 'https://instagram.com/netflix',
  },
  {
    title: 'Twitter',
    icon: 'mdi-twitter',
    href: 'https://twitter.com/netflix',
  },
  {
    title: 'YouTube',
    icon: 'mdi-youtube',
    href: 'https://youtube.com/netflix',
  },
]
</script>

<style scoped lang="sass">
.netflix-footer
  background-color: #141414
  color: #fff

.social-link :deep(.v-icon)
  color: #aaa
  transition: .2s ease-in-out

  &:hover
    color: #E50914
</style>
