<template>
  <nav class="navbar" :class="{ 'scrolled': isScrolled }">
    <div class="logo">
      <i class="fas fa-leaf"></i>
    </div>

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
import { ref, onMounted, onUnmounted } from 'vue';

// Define uma referência reativa para rastrear o estado da rolagem
const isScrolled = ref(false);

// Função para verificar a posição da rolagem
const handleScroll = () => {
  // A nav muda de estilo quando o scroll vertical for maior que 60 pixels
  isScrolled.value = window.scrollY > 60;
};

// Adiciona o listener de rolagem quando o componente é montado
onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

// Remove o listener quando o componente é desmontado para evitar vazamento de memória
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
/* Container principal */
.navbar {
  /* Propriedades FIXAS */
  position: fixed;
  top: 20px; 
  left: 50%;
  transform: translateX(-50%); 
  width: 90%; 
  max-width: 1200px; 
  z-index: 1000; 

  display: flex;
  align-items: center;
  justify-content: space-between;
  
  padding: 15px 40px;
  border-radius: 9999px;

  /* ESTILO INICIAL */
  background: linear-gradient(
    to right,
    rgba(144, 238, 144, 0.55),
    white, 
    rgba(144, 238, 144, 0.55)
  );
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(8px);
  
  /* Transição suave */
  transition: all 0.3s ease-in-out;
}

/* ------------------------------------------------ */
/* ESTILO AO ROLAR (CLASSE .scrolled): Verde Suave e mais Transparente */
/* ------------------------------------------------ */
.navbar.scrolled {
  /* NOVO FUNDO: Verde semi-transparente (60% de opacidade) */
  background: rgba(144, 238, 144, 0.6); /* Verde musgo semi-transparente */
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(8px); /* MANTÉM O BLUR */
  top: 20px; 
}

/* Mantém a cor original do texto (preto) para as cores claras */
.navbar.scrolled .logo i,
.navbar.scrolled .menu-item,
.navbar.scrolled .menu-item span,
.navbar.scrolled .icon-caret {
  color: black; /* Mantém o preto no texto */
  stroke: black;
}

/* Ícone da folha */
.logo i {
  color: black;
  font-size: 20px;
  transition: color 0.3s ease;
}

/* Menu principal */
.menu {
  display: flex;
  align-items: center;
  gap: 36px;
  font-weight: 600;
  color: black;
  transition: color 0.3s ease;
}

/* Cada item do menu */
.menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease, color 0.3s ease;
  color: black; 
}

.menu-item:hover {
  transform: translateY(-2px);
  opacity: 0.85;
}

/* Ícones padrão */
.menu-item i {
  font-size: 15px;
  transition: color 0.3s ease;
  color: black; 
}

/* Ícone da seta (SVG refinado) */
.icon-caret {
  width: 14px;
  height: 14px;
  stroke: black;
  margin-left: 2px;
  transition: stroke 0.3s ease;
}

/* Responsividade suave */
@media (max-width: 768px) {
  .navbar {
    flex-direction: column;
    gap: 12px;
    width: 90%; 
    padding: 8px 20px;
    top: 15px;
  }
  
  /* Ajuste de estilo para mobile quando rolado */
  .navbar.scrolled {
    top: 15px;
  }

  .menu {
    gap: 20px;
  }
}
</style>