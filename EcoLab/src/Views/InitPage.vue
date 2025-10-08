<script setup>
import EcolabInfo from '@/Component/EcolabInfo.vue';
import NavComponent from '@/Component/NavComponent.vue'
import footerComponent from '@/Component/footerComponent.vue';
</script>

<template>
  <div class="page-container">
    <div class="hero-container">
      <NavComponent />

      <div class="hero-content">
        <div class="text-content">
          <h1 class="title">
            <span class="white">O QUE É</span>
            <div class="eco-lab-line">
              <span class="green">ECO</span><span class="white">LAB</span>
              <i class="fas fa-leaf leaf-icon"></i>
            </div>
          </h1>

          <p class="subtitle">Trabalho Do painel de integração 2025</p>
        </div>
      </div>
    </div>

    <EcolabInfo />
    <footerComponent />
  </div>
</template>

<style scoped>

.page-container {
  width: 100%; 
  background-color: #CFCFCF; 
}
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

.hero-content {
  flex: 1;
  display: flex;
  justify-content: center; 
  align-items: center; /* Centraliza verticalmente o conteúdo, mas o título está alto por padrão */
  /* Reduzindo o padding vertical para puxar o conteúdo mais para cima */
  padding: 40px 20px 60px 20px; 
  /* Adicionando flex-start aqui para que o conteúdo comece de cima, se houver espaço */
  justify-content: center;
  align-items: flex-start; 
}

/* Para garantir que o título não fique colado no topo */
.text-content {
  color: white;
  text-shadow: 0px 2px 10px rgba(0, 0, 0, 0.3);
  max-width: 800px;
  /* Adicionando um padding-top grande para forçar o texto a descer um pouco, já que o container hero-content foi ajustado para flex-start */
  padding-top: 15vh; 
}

.title {
  font-family: 'Playfair Display', serif;
  font-size: 5rem;
  font-weight: 900;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0;
  line-height: 1.1;
  margin-bottom: 20px;
}

.eco-lab-line {
  display: flex;
  align-items: center;
  justify-content: center;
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
  font-size: 3rem;
  color: white;
  margin-left: 10px;
}

.subtitle {
  margin-top: 20px;
  font-family: 'Fira Code', monospace;
  font-size: 1.4rem;
  color: #f0f0f0;
}

/* Responsivo */
@media (max-width: 768px) {
  .hero-content {
    padding: 30px 30px 50px 30px;
  }
  .text-content {
    padding-top: 10vh; 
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
    padding: 20px 20px 40px 20px;
  }
  
  .title {
    font-size: 2.8rem;
  }
  
  .subtitle {
    font-size: 1.1rem;
  }
}
</style>