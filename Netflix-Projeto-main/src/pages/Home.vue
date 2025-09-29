<template>
  <v-app>
    <NavBar />

    <v-main>
      <v-container>
        <h1 class="text-h4 mb-6">Bem-vindo à Netflix Clone 🎬</h1>
        <v-row>
          <v-col v-for="n in 6" :key="n" cols="12" sm="4" md="3">
            <v-card>
              <v-img
                :src="`https://picsum.photos/400/250?random=${n}`"
                height="200px"
              />
              <v-card-title>Filme {{ n }}</v-card-title>
              <v-card-actions>
                <v-btn color="primary" text>Assistir</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import NavBar from '../components/NavBar.vue'

export default {
  components: { NavBar }
}
</script>
