<template>
  <div class="ecolab-info-container">
    <div class="content-wrapper">

      <section class="section about-ecolab">
        <div class="title-line">
          <i class="fas fa-angle-right icon-green"></i>
          <h2 class="title green-title">Sobre o Ecolab</h2>
        </div>

        <div class="about-grid">
          <div class="text-block">
            <p>
              O EcoLab é um projeto paisagístico idealizado pela professora Alessandra Klug, que propõe integrar convívio social, contato com a natureza e valorização cultural no campus IFC Araquari.
            </p>
            <p>
              Concebido como um laboratório vivo, o espaço reúne diferentes conceitos paisagísticos que promovem não apenas a beleza estética, mas também aprendizado, pesquisa e preservação ambiental.
            </p>
            <p>
              Ao mesmo tempo, oferece aos docentes um ambiente dinâmico e inovador, no qual podem ministrar aulas, desenvolver oficinas e integrar práticas pedagógicas ao contato direto com a natureza.
            </p>
          </div>
          <div class="image-professor-placeholder">
            <img src="../Images/ecolab.jpg" alt="Imagem da Professora" class="placeholder-img" />
          </div>
        </div>
      </section>

      <section class="section history-section">
        <div class="title-line right-aligned">
          <h2 class="title green-title">Sua História</h2>
          <i class="fas fa-angle-right icon-green"></i>
        </div>

        <div class="history-grid">
          
          <div class="history-text-item">
            <p>
              O EcoLab, idealizado e coordenado pela professora Alessandra Klug, nasceu como uma iniciativa de compensação ambiental, resultado da área de vegetação suprimida na parte frontal do campus durante a ampliação da BR-282.
            </p>
          </div>
          <div class="history-image-placeholder">
            <img src="../Images/ecolab2.jpg" alt="História 1" class="placeholder-img" />
          </div>

          <div class="history-image-placeholder">
            <img src="../Images/ecolab3.jpg" alt="História 2" class="placeholder-img" />
          </div>
          <div class="history-text-item">
            <p>
              Antes de ser transformado em jardim, o local era uma área de aterramento coberta por grama, sem qualquer uso definido. Sob a coordenação da professora Alessandra Klug, o espaço passou por um processo cuidadoso de recuperação do solo, planejamento paisagístico e implementação de práticas sustentáveis, tornando-se um ambiente funcional, educativo e integrado à natureza.
            </p>
          </div>

          <div class="history-text-item full-width">
            <p>
              O projeto transforma o espaço em salas de aula ao ar livre, áreas de descanso e convivência, concebido a partir do conceito de protótipos urbanos, inspirado no arquiteto alemão Raul B., permitindo que diferentes tipos de jardins coexistam e se complementem, promovendo aprendizado, interação e aproximação com a natureza.
            </p>
          </div>
        </div>
      </section>

      <section class="section what-is-ecolab">
        <div class="title-line">
          <i class="fas fa-angle-right icon-green"></i>
          <h2 class="title green-title">O EcoLab é Mais</h2>
        </div>
        <div class="intro-text">
          <p>
            O EcoLab é mais que um jardim: é um espaço educativo e experimental, pensado para aproximar alunos, professores e visitantes da natureza e das práticas de sustentabilidade. Cada área do EcoLab foi planejada para estimular a observação, a reflexão e a conexão com o ambiente, permitindo que o espaço seja um ponto de aprendizado e inspiração.
          </p>
          <p>
            O terreno atualmente abriga diferentes tipos de jardins, somando ao total 3 deles, que foram planejados para promover a diversidade e valorizar a biodiversidade local. Cada área possui características próprias e funções específicas, oferecendo experiências distintas de observação e conexão com a natureza.
          </p>
        </div>

        <div class="garden-cards-grid">

          <div class="card tropical-card" @click="openModal('tropical')">
            <div class="card-icon-container">
              <i class="fas fa-seedling icon-large-white"></i>
            </div>
            <div class="card-content">
              <h3 class="card-title">Jardim tropical</h3>
              <p>
                O Jardim Tropical foi planejado para recriar a atmosfera exuberante da Mata Atlântica, bioma nativo da região e um dos mais ricos em biodiversidade do planeta. Reunindo espécies características desse ambiente, o espaço destaca a importância da conservação e valoriza a conexão com a vegetação local. O mesmo convida à contemplação e à reflexão sobre a riqueza natural do Brasil, oferecendo aos visitantes uma experiência imersiva que une aprendizado, inspiração e pertencimento à natureza regional.
              </p>
            </div>
          </div>

          <div class="card polifero-card" @click="openModal('polifero')">
            <div class="card-icon-container">
               <i class="fas fa-bug icon-large-white"></i>
            </div>
            <div class="card-content">
              <h3 class="card-title">Jardim polífero</h3>
              <p>
                O Jardim Polinífero foi criado para valorizar e apoiar o trabalho essencial das abelhas sem ferrão, importantes polinizadoras e fundamentais para a produção de alimentos e equilíbrio dos ecossistemas. O espaço também garante alimento e abrigo para esses insetos, ao mesmo tempo em que permite aos visitantes compreenderem melhor a relação vital entre plantas e polinizadores, sendo assim um ótimo local para o estudo desse tipo de animais e convivência com os mesmos.
              </p>
            </div>
          </div>

          <div class="card chuva-card" @click="openModal('chuva')">
            <div class="card-icon-container">
              <i class="fas fa-cloud-showers-heavy icon-large-white"></i>
            </div>
            <div class="card-content">
              <h3 class="card-title">Jardim de chuva</h3>
              <p>
                O Jardim de Chuva foi desenvolvido para aproveitar e direcionar de forma inteligente a água das chuvas, transformando o espaço em um exemplo de sustentabilidade e integração com os ciclos naturais. Com espécies adaptadas a solos úmidos, o jardim atua como uma área de absorção e filtragem, ajudando a reduzir o escoamento superficial e favorecendo o equilíbrio hídrico do ambiente.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
    
    <teleport to="body">
      <GardenDetailModal 
        v-if="isModalOpen" 
        :garden="currentGarden" 
        @close="closeModal" 
      />
    </teleport>
    
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import GardenDetailModal from './GardenDetailModal.vue';
import Geraltropical from '../Images/Geraltropical.jpg'
import GeralChuva from '../images/jardimChuva.jpg'
import GeralAbelha from "../images/geralabelha.jpg"
import Plantinha1Abelha from '../Images/Plantinha1Abelha.jpg'
import Plantinha2Abelha from '../Images/Plantinha2Abelha.jpg'
import Plantinha3Abelha from '../Images/Platinha1Abelha.jpg'
import Plantinha1Tropical from '../Images/Plantinha1Tropical.jpg'
import Plantinha2Tropical from '../Images/Plantinha2Tropical.jpg'
import Plantinha3Tropical from '../Images/Plantinha3Tropical.jpg'
import Plantinha4Tropical from '../Images/Plantinha4Tropical.jpg'
import Plantinha5Tropical from '../Images/Plantinha6Tropical.jpg'
import Plantinha1Chuva from '../Images/Platinha1Chuva.jpg'
import Plantinha2Chuva from '../Images/Plantinha2Chuva.jpg'


const gardenData = {
    tropical: {
        id: 'tropical',
        title: 'Jardim Tropical',
        color: '#FF6B35', 
        description: 'Recria a atmosfera exuberante da Mata Atlântica, bioma nativo da região.',
        mainImage: Geraltropical, 
        species: [
            { name: 'Cordyline fruticosa', photo: Plantinha1Tropical, description: 'É uma planta resistente que pode crescer em várias condições de solo e clima, tornando-a uma escolha versátil para jardins' },
            { name: 'Croton', photo: Plantinha2Tropical, description: 'Solo fértil e bem drenado é ideal para o crescimento saudável do Croton' },
            { name: 'Papiro', photo: Plantinha3Tropical, description: 'Prefere áreas úmidas e pode ser cultivada em lagos, lagoas ou áreas de jardim com solo constantemente úmido.' },
            { name: 'Furcréia', photo: Plantinha4Tropical, description: 'A Furcraea pode ajudar a prevenir a erosão do solo e fornecer abrigo para pequenos animais e insetos benéficos' },
            { name: 'orquídea', photo: Plantinha5Tropical, description: 'Ter orquídeas no jardim pode ajudar a aumentar a biodiversidade, atraindo polinizadores como abelhas e borboletas' },
        ]
    },
    polifero: {
        id: 'polifero',
        title: 'Jardim Polinífero',
        color: '#ED217C',
        description: 'Um refúgio vital para as abelhas sem ferrão e outros polinizadores essenciais.',
        mainImage: GeralAbelha,
        species: [
            { name: 'Armillaria mellea,', photo: Plantinha1Abelha, description: 'Cresce em madeira morta ou em decomposição' },
            { name: 'Syngonium', photo: Plantinha2Abelha, description: 'Algumas variedades de Syngonium são conhecidas por suas propriedades de purificação do ar, ajudando a remover toxinas do ambiente' },
            { name: 'Ctenanthe oppenheimiana', photo: Plantinha3Abelha, description: ' Esta planta é ideal para áreas sombreadas do jardim, pois prefere luz indireta e pode tolerar condições de pouca luz.' },


        ]
    },
    chuva: {
        id: 'chuva',
        title: 'Jardim de Chuva',
        color: '#33A100',
        description: 'Projetado para absorver e filtrar a água pluvial, auxiliando no equilíbrio hídrico.',
        mainImage: GeralChuva,
        species: [
            { name: '', photo: Plantinha1Chuva, description: '' },
            { name: '', photo: Plantinha2Chuva, description: '' },


        ]
    },
};

const isModalOpen = ref(false);
const selectedGardenId = ref(null);

const currentGarden = computed(() => {
    return gardenData[selectedGardenId.value] || { title: '', color: 'gray', description: '', mainImage: '', species: [] };
});

const openModal = (id) => {
    selectedGardenId.value = id;
    isModalOpen.value = true;
};

const closeModal = () => {
    isModalOpen.value = false;
};
</script>

<style scoped>

.ecolab-info-container {
  background-color: white; 
  max-width: 1700px;
  margin: -100px auto 80px auto; 
  padding: 60px 0; 
  border-radius: 60px;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2); 
  position: relative; 
  z-index: 10; 
}

.content-wrapper {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 60px; 
}

.section {
  margin-bottom: 60px; 
}

.title-line {
  display: flex;
  align-items: center;
  margin-bottom: 40px;
}

.title {
  font-family: 'LEMON MILK', sans-serif;
  font-size: 2.625rem;
  font-weight: bold;
  letter-spacing: 0.18375rem;
}

.green-title {
  color: #33A100;
}

.icon-green {
  color: #33A100;
  font-size: 2rem;
  margin-right: 15px;
}

.right-aligned {
  justify-content: flex-end;
}

.right-aligned .icon-green {
  margin-right: 0;
  margin-left: 15px;
  transform: rotate(180deg);
}

.about-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 80px;
}

.text-block {
  font-family: 'LEMON MILK', sans-serif;
  font-size: 1.5rem;
  color: #33A100; 
  letter-spacing: 0.05rem; 
  line-height: 1.5;
  font-weight: 500; 
}

.text-block p {
  margin-bottom: 24px;
  text-align: justify;
}

.image-professor-placeholder {
  height: 400px;
  border-radius: 45px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.placeholder-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.history-section {
  padding: 40px 0;
  border-radius: 60px;
}

.history-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px 60px;
  align-items: center;
}

.history-text-item {
  font-family: 'LEMON MILK', sans-serif;
  font-size: 1.5rem;
  color: #33A100; 
  letter-spacing: 0.05rem; 
  line-height: 1.5;
  text-align: justify;
  font-weight: 500;
}

.full-width {
  grid-column: span 2;
}

.history-image-placeholder {
  width: 100%;
  height: 350px;
  background-color: #D9D9D9;
  border-radius: 45px;
  overflow: hidden;
}

.intro-text {
  font-family: 'LEMON MILK', sans-serif;
  font-size: 1.5rem;
  color: #33A100; 
  letter-spacing: 0.05rem; 
  line-height: 1.5;
  margin-bottom: 80px;
  text-align: justify;
  font-weight: 500;
}

.garden-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px; 
}

.card {
  border-radius: 45px;
  padding: 50px; 
  color: white;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  transition: transform 0.3s ease, box-shadow 0.3s ease; 
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  cursor: pointer;
}

.card-content {
  width: 100%; 
  z-index: 2;
  position: relative; 
}

.card-title {
  font-family: 'LEMON MILK', sans-serif;
  font-size: 3rem;
  font-weight: bold;
  letter-spacing: 0.21rem;
  margin-bottom: 20px;
  text-transform: uppercase;
}

.card-content p {
  font-family: 'LEMON MILK', sans-serif;
  font-size: 1.5rem;
  letter-spacing: 0.05rem; 
  line-height: 1.5;
  text-align: justify;
  margin-bottom: 0;
  font-weight: 500;
}

/* Container do ícone */
.card-icon-container {
  position: absolute;
  width: 110px; 
  height: 110px; 
  right: 40px;
  top: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.25); 
  border-radius: 50%;
  z-index: 3;
}

.icon-large-white {
    font-size: 3.5rem; 
    color: white;
}

.tropical-card {
  background-color: #FF6B35;
}

.polifero-card {
  background-color: #ED217C;
}

.chuva-card {
  background-color: #33A100; 
}

/* Media Queries (inalteradas) */
@media (max-width: 1000px) {
    .content-wrapper {
        padding: 0 40px;
    }
    
    /* Grid de 'Sobre o Ecolab' (Texto e Imagem) */
    .about-grid {
        grid-template-columns: 1fr; /* Coluna única */
        gap: 40px;
    }
    
    .image-professor-placeholder {
        height: 300px;
    }

    /* Grid de 'Sua História' */
    .history-grid {
        grid-template-columns: 1fr; /* Coluna única */
        gap: 30px;
    }
    
    /* Garantir que o item full-width não quebre o layout no mobile */
    .history-text-item.full-width {
        grid-column: span 1; 
    }
    
    .history-image-placeholder {
        height: 250px;
    }
    
    .title {
        font-size: 2.2rem;
    }

    .text-block, .history-text-item, .intro-text, .card-content p {
        font-size: 1.3rem; /* Tamanho do texto ajustado */
    }
    
    /* Layout das Cartas (Grids de Jardins) */
    .card {
        padding: 40px;
    }
    .card-title {
        font-size: 2.5rem;
    }
    
    .card-icon-container {
        width: 80px;
        height: 80px;
        right: 30px;
        top: 30px;
    }
    
    .icon-large-white {
        font-size: 3rem;
    }
}


/* Ajustes para telas pequenas (Smartphones - até 768px) */
@media (max-width: 768px) {
    .ecolab-info-container {
        margin: -60px 10px 40px 10px; 
        border-radius: 30px;
        padding: 40px 0; /* Padding vertical reduzido */
    }
    
    .content-wrapper {
        padding: 0 20px;
    }
    
    .section {
        margin-bottom: 40px; /* Espaço entre seções reduzido */
    }
    
    .title-line {
        margin-bottom: 25px;
    }
    
    .title {
        font-size: 1.8rem;
    }
    
    .icon-green {
        font-size: 1.5rem;
    }

    .text-block, .history-text-item, .intro-text, .card-content p {
        font-size: 1.1rem; /* Texto ainda menor para celular */
    }
    
    /* Grid de 'Sobre o Ecolab' (Texto e Imagem) */
    .about-grid {
        gap: 30px;
    }
    .image-professor-placeholder {
        height: 250px;
        border-radius: 25px; /* Bordas mais suaves */
    }

    /* Grid de 'Sua História' (já é coluna única) */
    .history-image-placeholder {
        height: 200px;
        border-radius: 25px; /* Bordas mais suaves */
    }
    
    .intro-text {
        margin-bottom: 40px; /* Espaço reduzido antes das cartas */
    }
    
    /* Cartas de Jardins */
    .card {
        padding: 30px;
    }
    
    .card-title {
        font-size: 1.8rem;
        margin-bottom: 15px;
    }
    
    /* Mover ícone para o canto superior-direito e ajustar tamanho */
    .card-icon-container {
        width: 60px;
        height: 60px;
        right: 20px;
        top: 20px;
    }
    .icon-large-white {
        font-size: 2rem;
    }
}

</style>