<template>
  <div class="ecolab-info-container">
    <div class="content-wrapper">

      <section class="section about-ecolab">
        <div class="title-line">
          <i class="fas fa-angle-right icon-green"></i>
          <h2 class="title green-title">Ações de Revitalização</h2>
        </div>

        <div class="about-grid">
          <div class="text-block">
            <p>
              O processo de revitalização do EcoLab é contínuo e essencial para manter o espaço vibrante e educativo. Recentemente, implementamos diversas melhorias focadas na saúde das plantas e na infraestrutura de convivência.
            </p>
            <p>
              As ações não apenas restauram a beleza estética, mas também reforçam o conceito de laboratório vivo, onde cada intervenção serve como um novo ponto de estudo e aprendizado prático para a comunidade acadêmica.
            </p>
          </div>
          <div class="image-professor-placeholder">
            <img src="https://picsum.photos/562/600?random=1" alt="Equipe de revitalização" class="placeholder-img" />
          </div>
        </div>
      </section>
    
      <section class="section history-section">
        <div class="title-line right-aligned">
          <h2 class="title green-title">Novas Intervenções no Jardim</h2>
          <i class="fas fa-angle-right icon-green"></i>
        </div>

        <div class="history-grid">
          
          <div class="history-text-item">
            <p>
              Para melhorar a acessibilidade e o fluxo de visitantes, foi criado um novo acesso físico ao jardim. Essa nova entrada facilita a integração do EcoLab com o restante do campus, convidando mais pessoas a explorarem o espaço.
            </p>
          </div>
          <div class="history-image-placeholder">
            <img src="https://picsum.photos/597/426?random=2" alt="Nova Entrada do Jardim" class="placeholder-img" />
          </div>

          <div class="history-image-placeholder">
            <img src="https://picsum.photos/597/426?random=3" alt="Canteiro em Espiral" class="placeholder-img" />
          </div>
          <div class="history-text-item">
            <p>
              Além disso, para promover a renovação e o crescimento saudável, foi realizado um extenso trabalho de poda das árvores e espécies mais antigas. Também restauramos o canteiro em espiral de tijolos, que agora está limpo e replantado, servindo como um belo exemplo de design sustentável.
            </p>
          </div>

          <div class="history-text-item full-width">
            <p>
              Cada intervenção, desde a nova entrada até a poda, é documentada pelos alunos, transformando a revitalização em uma atividade de pesquisa e extensão, onde o conhecimento teórico é aplicado diretamente no ambiente do campus.
            </p>
          </div>
        </div>
      </section>

      
      <section class="section what-is-ecolab">
        <div class="title-line">
          <i class="fas fa-angle-right icon-green"></i>
          <h2 class="title green-title">O Que Está Por Vir</h2>
        </div>
        <div class="intro-text">
          <p>
            O EcoLab continua a evoluir com projetos ambiciosos em andamento, focados em soluções criativas para a sustentabilidade e valorização da biodiversidade. Esses projetos dependem da colaboração de toda a comunidade.
          </p>
        </div>

        <div class="garden-cards-grid">

          <div class="card tropical-card">
            <div class="card-icon-container">
              <i class="fas fa-paint-roller icon-large-white"></i>
            </div>
            <div class="card-content">
              <h3 class="card-title">Acabamento dos Bancos</h3>
              <p>
                A colocação de ladrilhos no banco de convivência estava a caminho e com todos os preparativos, mas o tempo perdido pela proibiçao de ficar no campus no momento do conselho de classe impedio o termino. Este projeto visa não só a durabilidade do mobiliário, mas também a introdução de elementos artísticos e culturais que enriquecem a experiência dos visitantes.
              </p>
            </div>
          </div>

          <div class="card polifero-card">
            <div class="card-icon-container">
               <i class="fas fa-box-open icon-large-white"></i>
            </div>
            <div class="card-content">
              <h3 class="card-title">Hortas de Reuso</h3>
              <p>
                O projeto inovador de hortas utilizando caixas de ar condicionado reaproveitadas está em fase de implementação. Esta iniciativa demonstra como materiais descartados podem ser transformados em infraestrutura funcional para o cultivo de alimentos e plantas medicinais.
              </p>
            </div>
          </div>

          <div class="card chuva-card">
            <div class="card-icon-container">
              <i class="fas fa-tree icon-large-white"></i>
            </div>
            <div class="card-content">
              <h3 class="card-title">Troncos para Orquídeas</h3>
              <p>
                Para apoiar a flora local, estamos preparando troncos específicos para o plantio e suporte de orquídeas. Essa técnica simula o ambiente natural epífita, crucial para a saúde dessas espécies, e embeleza as áreas de sombra do jardim.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <teleport to="body">
        </teleport>
      
    </div>
  </div>
</template>

<script setup>
// Sem lógica de modal ou dados, apenas estrutura
</script>

<style scoped>
/* Os estilos (CSS) não precisam ser reescritos, pois a estrutura e a aparência 
   foram mantidas idênticas ao original. 
   Estou omitindo o bloco <style> aqui para economizar espaço, mas use os mesmos 
   estilos do seu componente anterior.
*/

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

/* Media Queries (inalteradas - Responsividade garantida) */
@media (max-width: 1000px) {
  .content-wrapper {
    padding: 0 40px;
  }
  
  .about-grid {
    grid-template-columns: 1fr; 
    gap: 40px;
  }
  
  .image-professor-placeholder {
    height: 300px;
  }

  .history-grid {
    grid-template-columns: 1fr; 
    gap: 30px;
  }
  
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
    font-size: 1.3rem; 
  }
  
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

@media (max-width: 768px) {
  .ecolab-info-container {
    margin: -60px 10px 40px 10px; 
    border-radius: 30px;
    padding: 40px 0; 
  }
  
  .content-wrapper {
    padding: 0 20px;
  }
  
  .section {
    margin-bottom: 40px; 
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
    font-size: 1.1rem; 
  }
  
  .about-grid {
    gap: 30px;
  }
  .image-professor-placeholder {
    height: 250px;
    border-radius: 25px; 
  }

  .history-image-placeholder {
    height: 200px;
    border-radius: 25px; 
  }
  
  .intro-text {
    margin-bottom: 40px; 
  }
  
  .card {
    padding: 30px;
  }
  
  .card-title {
    font-size: 1.8rem;
    margin-bottom: 15px;
  }
  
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