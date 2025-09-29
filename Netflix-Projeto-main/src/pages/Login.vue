<template>
  <v-container class="fill-height d-flex align-center justify-center" fluid>
    <v-card class="pa-10" elevation="10" width="400">
      <v-card-title class="text-h5 text-center mb-4">Login</v-card-title>
      <v-form>
        <v-text-field
          v-model="email"
          label="E-mail"
          prepend-icon="mdi-email"
          outlined
          dense
        />
        <v-text-field
          v-model="password"
          label="Senha"
          prepend-icon="mdi-lock"
          type="password"
          outlined
          dense
        />
        <v-btn
          color="primary"
          class="mt-4"
          block
          @click="login"
        >
          Entrar
        </v-btn>
      </v-form>
    </v-card>
  </v-container>
</template>

<script>
export default {
  data() {
    return {
      email: '',
      password: ''
    }
  },
  methods: {
    login() {
      // Simples redirecionamento – pode adicionar validação se quiser
      this.$router.push('/home')
    }
  }
}
</script>
