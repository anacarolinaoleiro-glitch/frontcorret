<template>
  <div>
    <h1>Sistema de Atendimento Médico</h1>
    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/pacientes">Pacientes</router-link> |
      <router-link to="/agendamentos">Agendamentos</router-link>
    </nav>
    <router-view></router-view>
  </div>
</template>

<script>
export default { name: "App" };
</script>

<style>
nav a { margin: 0 10px; text-decoration: none; color: blue; }
nav a.router-link-exact-active { font-weight: bold; }
</style>