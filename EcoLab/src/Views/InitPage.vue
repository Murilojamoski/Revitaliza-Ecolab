<script setup>
import NavComponent from '@/Component/NavComponent.vue'
</script>

<template>
  <div class="hero-container">
    <NavComponent />

    <div class="hero-content">
      <div class="text-content">
        <h1 class="title">
          <span class="white">REVITALIZA</span>
          <div class="eco-lab-line">
            <span class="green">ECO</span><span class="white">LAB</span>
            <i class="fas fa-leaf leaf-icon"></i>
          </div>
        </h1>

        <p class="subtitle">Trabalho Do painel de integração 2025</p>
      </div>
    </div>
  </div>

  <!-- Só pra testar o scroll -->
  <section class="dummy-section">
    <p>Outros conteúdos aqui...</p>
  </section>
</template>

<style scoped>
.hero-container {
  position: relative;
  width: 100%;
  min-height: 100vh; 
  height: 100%;

  background-image: url('@/Images/Folhinhas.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;

  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

/* Centraliza o conteúdo */
.hero-content {
  flex: 1;
  display: flex;
  justify-content: center; /* Centraliza horizontalmente */
  text-align: center; /* Centraliza o texto */
  padding: 60px 20px;
}

.text-content {
  color: white;
  text-shadow: 0px 2px 10px rgba(0, 0, 0, 0.3);
  max-width: 800px;
}

.title {
  font-family: 'Playfair Display', serif;
  font-size: 5rem; /* Tamanho grande mantido */
  font-weight: 900;
  display: flex;
  flex-direction: column;
  align-items: center; /* Centraliza os itens */
  justify-content: center;
  gap: 0;
  line-height: 1.1;
  margin-bottom: 20px;
}

.eco-lab-line {
  display: flex;
  align-items: center;
  justify-content: center; /* Centraliza ECO LAB e folha */
  gap: 6px;
  margin-top: 0;
}

.white {
  color: white;
}

.green {
  color: #a8ff80;
}

.leaf-icon {
  font-size: 3rem; /* Tamanho grande mantido */
  color: white;
  margin-left: 10px;
}

.subtitle {
  margin-top: 20px;
  font-family: 'Fira Code', monospace;
  font-size: 1.4rem; /* Tamanho grande mantido */
  color: #f0f0f0;
}

/* Simulação de conteúdo abaixo só pra testar o scroll */
.dummy-section {
  height: 150vh;
  background: linear-gradient(to bottom, #f5f5f5, #ccc);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Fira Code', monospace;
  color: #333;
  font-size: 1.4rem;
}

/* Responsivo */
@media (max-width: 768px) {
  .hero-content {
    padding: 60px 30px;
  }
  
  .title {
    font-size: 3.5rem;
  }

  .leaf-icon {
    font-size: 2.5rem;
  }

  .subtitle {
    font-size: 1.2rem;
  }
}

@media (max-width: 480px) {
  .hero-content {
    padding: 60px 20px;
  }
  
  .title {
    font-size: 2.8rem;
  }
  
  .subtitle {
    font-size: 1.1rem;
  }
}
</style>