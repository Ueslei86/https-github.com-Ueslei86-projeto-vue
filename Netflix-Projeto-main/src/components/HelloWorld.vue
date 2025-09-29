<template>
  <v-container class="fill-height netflix-home" fluid>
    <div class="text-center">
      <!-- Logo Fake -->
      <v-img
        class="mb-6 mx-auto"
        max-width="200"
        src="@/assets/netflix-logo.png"
      />

      <!-- Título -->
      <div class="mb-10 text-center">
        <h1 class="text-h2 font-weight-bold" style="color: #E50914">
          Bem-vindo à Netflix Clone
        </h1>
        <div class="text-subtitle-1 text-grey-lighten-1">
          Sua plataforma para séries e filmes favoritos
        </div>
      </div>

      <!-- Cards de categorias -->
      <v-row dense class="justify-center">
        <v-col
          v-for="link in links"
          :key="link.title"
          cols="12"
          sm="6"
          md="3"
        >
          <v-card
            class="py-6 px-4 text-center"
            color="surface"
            elevation="4"
            rounded="lg"
            :href="link.href"
          >
            <v-icon
              :icon="link.icon"
              size="40"
              color="primary"
              class="mb-2"
            />
            <h2 class="text-h6 font-weight-bold mb-1">{{ link.title }}</h2>
            <div class="text-body-2 text-grey-lighten-1">{{ link.subtitle }}</div>
          </v-card>
        </v-col>
      </v-row>
    </div>
  </v-container>
</template>

<script setup>
const links = [
  {
    title: 'Séries',
    subtitle: 'Confira lançamentos e séries populares.',
    icon: 'mdi-television-classic',
    href: '#',
  },
  {
    title: 'Filmes',
    subtitle: 'Explore diversos gêneros de filmes.',
    icon: 'mdi-movie-open-outline',
    href: '#',
  },
  {
    title: 'Minha Lista',
    subtitle: 'Salve conteúdos para assistir depois.',
    icon: 'mdi-playlist-check',
    href: '#',
  },
  {
    title: 'Novidades',
    subtitle: 'Descubra o que chegou recentemente.',
    icon: 'mdi-new-box',
    href: '#',
  },
]
</script>

<style scoped lang="sass">
.netflix-home
  background-color: #141414
  color: #fff
</style>
