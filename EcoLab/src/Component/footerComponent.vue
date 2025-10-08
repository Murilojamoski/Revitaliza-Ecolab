<template>
  <footer class="ecolab-footer">
    <div class="footer-content">

      <div class="column left-column">
        <div class="ecolab-branding">
          <h3 class="ecolab-title">ECOLAB<i class="fas fa-leaf logo-leaf"></i></h3>
          <p class="slogan">
            "UNINDO PESSOAS E NATUREZA EM UM LABORATÓRIO<br>
            VIVO DE CULTURA AMBIENTAL."
          </p>
        </div>

        <div class="contact-section">
          <h4 class="section-title">CONTATE-NOS</h4>
          
          <div class="contact-item">
            <i class="fas fa-phone"></i>
            <span>47 99999-9999</span>
          </div>
          
          <div class="contact-item">
            <i class="fas fa-envelope"></i>
            <span>PEDRINHOMATADOR@GMAIL.COM</span>
          </div>

          <div class="contact-item">
            <i class="fab fa-instagram"></i>
            <span>@ECOLAB</span>
          </div>
        </div>

        <div class="address-section">
          <div class="contact-item location">
            <i class="fas fa-map-marker-alt"></i>
            <address>
              INSTITUTO FEDERAL CATARINENSE CAMPUS ARAQUARI<br>
              RODOVIA BR 280, KM 27, N° 5200. BAIRRO COLÉGIO AGRÍCOLA.<br>
              CEP 89245-000, ARAQUARI (SC).<br>
              CAIXA POSTAL 21
            </address>
          </div>
        </div>
      </div>

      <div class="column right-column">
        
        <div class="ifc-logo-container">
          <img src="../Images/3bde6ffef5e03b729a1abc0cb071f41921d22cef.png" alt="Instituto Federal Catarinense" class="ifc-logo-img">
        </div>

        <p class="project-info">
          PROJETO IDEALIZADO E COORDENADO<br>
          POR PROF. ALESSANDRA KLUG
        </p>

        <p class="copyright">
          © 2025 ECOLAB – TODOS OS DIREITOS RESERVADOS.
        </p>

        <div class="quick-links">
          <span @click="goToHomeAndScrollToTop" class="link-item clickable">INICIO</span> 
          
          <RouterLink to="/equipe" class="link-item">COLABORADORES</RouterLink>
        </div>
      </div>
      
    </div>
  </footer>
</template>

<script setup>
import { RouterLink, useRouter } from 'vue-router'; // Importado useRouter

// Inicializa o roteador
const router = useRouter();

// Função para forçar a rolagem para o topo
const goToHomeAndScrollToTop = () => {
  // Navega para a rota inicial. O push garante que a rota seja "resetada" se já estivermos nela.
  router.push('/'); 
  
  // Rola a janela para o topo.
  window.scrollTo({
    top: 0,
    behavior: 'smooth' 
  });
};
</script>

<style scoped>
/* -------------------------------------- */
/* LAYOUT E CORES BASE */
/* -------------------------------------- */
.ecolab-footer {
  background-color: #99ee66; 
  color: black;
  padding: 60px 40px 30px 40px; 
  font-family: 'LEMON MILK', sans-serif;
  margin-top: -100px;
  position: relative;
  z-index: 5;
}

.footer-content {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  gap: 60px; 
}

.column {
  flex-basis: 50%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}


/* -------------------------------------- */
/* COLUNA ESQUERDA */
/* -------------------------------------- */
.ecolab-branding {
  margin-bottom: 25px; 
  line-height: 1.1;
}

.ecolab-title {
  font-size: 2rem;
  font-weight: bold;
  letter-spacing: 0.15rem;
  display: flex;
  align-items: center;
  margin-bottom: 5px;
}

.logo-leaf {
  font-size: 1.5rem;
  margin-left: 8px;
  transform: rotate(-10deg);
}

.slogan {
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.05rem;
  line-height: 1.4;
  margin-top: 5px;
}

.section-title {
  font-size: 1rem;
  font-weight: bold;
  letter-spacing: 0.1rem;
  margin-bottom: 15px; 
  margin-top: 25px; 
}

.contact-item {
  display: flex;
  align-items: center;
  margin-bottom: 8px; 
  font-size: 0.9rem;
  letter-spacing: 0.03rem;
  font-weight: 500;
}

.contact-item i {
  font-size: 1.1rem;
  width: 30px;
  text-align: center;
}

.address-section {
  margin-top: 30px;
}
.location {
  align-items: flex-start;
}
.location address {
  font-style: normal;
  line-height: 1.4;
}

/* -------------------------------------- */
/* COLUNA DIREITA (Alinhamento à Direita) */
/* -------------------------------------- */
.right-column {
  align-items: flex-end; 
  text-align: right; 
}

.ifc-logo-container {
  height: auto; 
  margin-bottom: 25px; 
  display: flex;
  justify-content: flex-end; 
  align-items: center;
  width: 100%; 
}

.ifc-logo-img {
  max-width: 240px; 
  height: auto; 
  display: block; 
}

.project-info {
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: 0.05rem;
  line-height: 1.4;
  margin-bottom: 20px; 
  margin-top: 10px;
}

.copyright {
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.05rem;
  margin-bottom: 40px; 
}

.quick-links {
  display: flex;
  justify-content: flex-end; 
  gap: 40px;
  font-size: 1.2rem;
  font-weight: bold;
  letter-spacing: 0.1rem;
}

.link-item {
  cursor: pointer;
  transition: opacity 0.2s;
  text-decoration: none; 
  color: inherit;
}
/* Adiciona o cursor para o span (link de INICIO) */
.clickable {
    cursor: pointer;
}

.link-item:hover {
  opacity: 0.7;
}

/* -------------------------------------- */
/* RESPONSIVIDADE (Centralização no Mobile) */
/* -------------------------------------- */
@media (max-width: 992px) {
  .footer-content {
    flex-direction: column;
    gap: 40px;
  }
  .column {
    flex-basis: 100%;
    align-items: center;
    text-align: center;
  }
  .ecolab-footer {
    padding: 60px 40px 30px 40px;
  }
  .right-column {
    order: -1; 
  }

  .left-column {
    align-items: center;
    text-align: center;
  }
  .ecolab-title {
      justify-content: center;
  }
  .contact-item {
      justify-content: center;
  }

  .ifc-logo-container {
      justify-content: center;
  }
  .quick-links {
      justify-content: center;
  }
}

@media (max-width: 600px) {
  .ecolab-footer {
    padding: 40px 20px 20px 20px;
  }
  .ecolab-title {
    font-size: 1.6rem;
  }
  .slogan, .project-info, .contact-item {
    font-size: 0.8rem;
  }
  .quick-links {
    font-size: 1rem;
    gap: 20px;
  }
  .ifc-logo-img {
    max-width: 200px;
  }
}
</style>