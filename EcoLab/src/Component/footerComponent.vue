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
            <i class="fas fa-envelope"></i>
            <span>alessandra.klug@ifc.edu.br</span>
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
        </div>
      </div>
      
    </div>
  </footer>
</template>

<script setup>
import { RouterLink, useRouter } from 'vue-router';

const router = useRouter();

const goToHomeAndScrollToTop = () => {
  router.push('/'); 
  window.scrollTo({
    top: 0,
    behavior: 'smooth' 
  });
};
</script>

<style scoped>
/* ================================== */
/* RESET E CONFIGURAÇÕES BASE */
/* ================================== */
.ecolab-footer {
  background-color: #99ee66;  
  color: black;
  padding: 60px 40px 30px;
  font-family: 'LEMON MILK', sans-serif;
  margin-top: -100px;
  position: relative;
  z-index: 5;
  width: 100%;
  box-sizing: border-box;
}

.footer-content {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  gap: 60px;
  /* Alinhar verticalmente ao topo é o mais comum para footers */
  align-items: flex-start;
}

.column {
  /* REMOVEMOS O FLEX: 1 AQUI */
  display: flex;
  flex-direction: column;
  /* Garante que ambas as colunas ocupem 50% do espaço, forçando o alinhamento */
  width: 50%; 
}

/* ================================== */
/* COLUNA ESQUERDA */
/* ================================== */
.left-column {
  align-items: flex-start;
  text-align: left;
}

.ecolab-branding {
  margin-bottom: 30px;
  line-height: 1.2;
}

.ecolab-title {
  font-size: 2rem;
  font-weight: bold;
  letter-spacing: 0.15rem;
  display: flex;
  align-items: center;
  margin: 0 0 10px 0;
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
  margin: 0;
}

.contact-section {
  width: 100%; /* Garante que a seção use a largura total da coluna */
}

.section-title {
  font-size: 1rem;
  font-weight: bold;
  letter-spacing: 0.1rem;
  margin: 25px 0 15px 0;
  text-transform: uppercase;
}

.contact-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 12px;
  font-size: 0.9rem;
  letter-spacing: 0.03rem;
  font-weight: 500;
  line-height: 1.4;
}

.contact-item i {
  font-size: 1.1rem;
  width: 30px;
  text-align: left;
  flex-shrink: 0;
  margin-top: 2px;
}

.address-section {
  width: 100%; /* Garante que a seção use a largura total da coluna */
  margin-top: 20px;
}

.location address {
  font-style: normal;
  line-height: 1.4;
  margin: 0;
}

/* ================================== */
/* COLUNA DIREITA */
/* ================================== */
.right-column {
  align-items: flex-end;
  text-align: right;
}

.ifc-logo-container {
  margin-bottom: 25px;
  display: flex;
  justify-content: flex-end;
}

.ifc-logo-img {
  max-width: 180px;
  height: auto;
  display: block;
}

.project-info {
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: 0.05rem;
  line-height: 1.4;
  margin: 0 0 20px 0;
}

.copyright {
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.05rem;
  margin: 0 0 30px 0;
}

.quick-links {
  display: flex;
  justify-content: flex-end;
  gap: 40px;
  font-size: 1.1rem;
  font-weight: bold;
  letter-spacing: 0.1rem;
}

.link-item {
  cursor: pointer;
  transition: opacity 0.2s;
  text-decoration: none;
  color: inherit;
  position: relative;
}

.link-item:hover {
  opacity: 0.7;
}

.link-item::after {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: -4px;
  left: 0;
  background-color: currentColor;
  transition: width 0.3s ease;
}

.link-item:hover::after {
  width: 100%;
}

/* ================================== */
/* RESPONSIVIDADE */
/* ================================== */
@media (max-width: 1100px) {
  .footer-content {
    gap: 40px;
  }
  
  .ecolab-title {
    font-size: 1.8rem;
  }
  
  .quick-links {
    gap: 30px;
    font-size: 1rem;
  }
}

@media (max-width: 992px) {
  .footer-content {
    flex-direction: column;
    gap: 40px;
    text-align: center;
  }
  
  /* Retorna a largura para 100% no modo de coluna */
  .column {
    width: 100%; 
    align-items: center;
    text-align: center;
  }
  
  /* Garante o alinhamento central em telas menores */
  .left-column,
  .right-column {
    align-items: center;
    text-align: center;
  }
  
  .ecolab-title {
    justify-content: center;
  }
  
  .contact-item {
    /* Ajustado para centralizar o texto/ícone dentro da linha */
    justify-content: center;
    text-align: center;
    max-width: 400px; /* Limita a largura para melhor leitura */
    margin-left: auto;
    margin-right: auto;
  }
  
  /* Retira o espaço fixo para centralizar o ícone */
  .contact-item i {
    width: auto;
    margin-right: 10px;
    text-align: center;
  }
  
  .ifc-logo-container {
    justify-content: center;
  }
  
  .quick-links {
    justify-content: center;
    flex-wrap: wrap;
  }
  
  .ecolab-footer {
    padding: 50px 30px 25px;
    margin-top: -80px;
  }
}

@media (max-width: 768px) {
  .ecolab-footer {
    padding: 40px 20px 20px;
    margin-top: -60px;
  }
  
  .ecolab-title {
    font-size: 1.6rem;
  }
  
  .logo-leaf {
    font-size: 1.3rem;
  }
  
  .slogan,
  .project-info,
  .contact-item {
    font-size: 0.85rem;
  }
  
  .quick-links {
    font-size: 0.9rem;
    gap: 25px;
    flex-direction: column;
    align-items: center;
  }
  
  .ifc-logo-img {
    max-width: 200px;
  }
  
  .section-title {
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .ecolab-footer {
    padding: 30px 15px 15px;
  }
  
  .ecolab-title {
    font-size: 1.4rem;
  }
  
  .slogan,
  .project-info,
  .contact-item,
  .copyright {
    font-size: 0.8rem;
  }
  
  .ifc-logo-img {
    max-width: 180px;
  }
  
  .quick-links {
    gap: 20px;
  }
  
  /* Mudança para empilhar ícone e texto de contato em telas muito pequenas */
  .contact-item {
    flex-direction: column;
    align-items: center;
    gap: 5px;
  }
  
  .contact-item i {
    margin-bottom: 5px;
    margin-right: 0; /* Remove margem lateral */
  }
}
</style>