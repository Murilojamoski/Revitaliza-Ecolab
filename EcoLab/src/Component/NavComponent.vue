<template>
  <nav class="navbar">
    <!-- Ícone da folha -->
    <div class="logo">
      <i class="fas fa-leaf"></i>
    </div>

    <!-- Menu -->
    <div class="menu">
      <div class="menu-item">
        <i class="fas fa-file-alt"></i>
        <span>PÁGINAS</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="icon-caret"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      <div class="menu-item">
        <i class="fas fa-user-friends"></i>
        <span>EQUIPE</span>
      </div>
    </div>
  </nav>
</template>

<script setup>
// Nenhum script necessário
</script>

<style scoped>
/* Container principal */
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  
  width: 67%; /* Ocupa 90% da tela */
  max-width: 1200px; /* Máximo de 1200px */
  margin: 20px auto;
  padding: 15px 40px;
  
  /* resto permanece igual */
  border-radius: 9999px;
  background: linear-gradient(
    to right,
    rgba(144, 238, 144, 0.55),
    white,
    rgba(144, 238, 144, 0.55)
  );
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(8px);
}
/* Ícone da folha */
.logo i {
  color: black;
  font-size: 20px;
}

/* Menu principal */
.menu {
  display: flex;
  align-items: center;
  gap: 36px;
  font-weight: 600;
  color: black;
}

/* Cada item do menu */
.menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.menu-item:hover {
  transform: translateY(-2px);
  opacity: 0.85;
}

/* Ícones padrão */
.menu-item i {
  font-size: 15px;
}

/* Ícone da seta (SVG refinado) */
.icon-caret {
  width: 14px;
  height: 14px;
  stroke: black;
  margin-left: 2px;
}

/* Responsividade suave */
@media (max-width: 768px) {
  .navbar {
    flex-direction: column;
    gap: 12px;
    max-width: 90%;
    padding: 8px 20px;
  }

  .menu {
    gap: 20px;
  }
}
</style>
