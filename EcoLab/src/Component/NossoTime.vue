<template>
  <div class="equipe-container">
    <div class="conteudo">
      <!-- IDEALIZADORA -->
      <section class="idealizadora">
        <div class="titulo-linha">
          <div class="linha-verde"></div>
          <h2 class="titulo">IDEALIZADORA DO PROJETO</h2>
        </div>

        <div class="idealizadora-info">
          <img
            :src="idealizadora.imagem"
            alt="Idealizadora"
            class="idealizadora-foto"
            @click="abrirModal(idealizadora)"
          />
          <h3 class="idealizadora-nome">{{ idealizadora.nome }}</h3>
          <p class="idealizadora-cargo">{{ idealizadora.cargo }}</p>
        </div>
      </section>

      <!-- COLABORADORES -->
      <section class="colaboradores">
        <h2 class="titulo titulo-centro">COLABORADORES GERAIS</h2>
        <div class="colaboradores-grid">
          <div
            v-for="(colaborador, index) in colaboradores"
            :key="index"
            class="colaborador-card"
            @click="abrirModal(colaborador)"
          >
            <img
              v-if="colaborador.foto"
              :src="colaborador.foto"
              :alt="colaborador.nome"
              class="colaborador-foto"
            />
            <div v-else class="colaborador-placeholder"></div>
            <p class="colaborador-nome">{{ colaborador.nome }}</p>
          </div>
        </div>
      </section>
    </div>

    <!-- MODAL -->
    <div v-if="modalAtivo" class="modal-overlay" @click.self="fecharModal">
      <div class="modal">
        <button class="fechar" @click="fecharModal">×</button>
        <img :src="pessoaSelecionada.foto || pessoaSelecionada.imagem" alt="" class="modal-foto" />
        <h3 class="modal-nome">{{ pessoaSelecionada.nome }}</h3>
        <p class="modal-cargo">{{ pessoaSelecionada.cargo }}</p>
        <p class="modal-descricao">{{ pessoaSelecionada.descricao }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import idealizadoraImg from "../images/profcuticuti.webp"
import colaboradorImg from "../images/paulocuticuti.jpg"
import colaboradorImg2 from "../images/wendelcuticuti.jpg"
import colaboradorImg3 from "../images/pedrocuticuti2.jpg"
import colaboradorImg4 from "../images/murilocuticuti.webp"
import colaboradorImg5 from "../images/luancuticuti.webp"

const idealizadora = {
  nome: "ALESSANDRA KLUG",
  cargo: "Idealizadora do Projeto",
  descricao: "Responsável pela criação e coordenação geral do projeto Ecolab, focado em sustentabilidade e inovação.",
  imagem: idealizadoraImg,
}

const colaboradores = [
  {
    nome: "Paulo",
    cargo: "Designer e organizador",
    descricao: "Atua na criação visual e identidade do projeto e gerencia a parte de revitalizar a Ecolab.",
    foto: colaboradorImg,
  },
  {
    nome: "Wendel",
    cargo: "Encarrrega de manutenção",
    descricao: "Cuida da parte de revitalizar a Ecolab.",
    foto: colaboradorImg2,
  },
  {
    nome: "Pedro Gabriel Vieira",
    cargo: "Programador",
    descricao: "Cuida da parte técnica e da programação do site.",
    foto: colaboradorImg3,
  },
  {
    nome: "Murilo",
    cargo: "Programdor chefe",
    descricao: "Cuida da parte técnica e da programação do site e é reponsavel pelo gereciamento do site.",
    foto: colaboradorImg4,
  },
  {
    nome: "Luan",
    cargo: "Encarregado de manutenção",
    descricao: "Cuida da parte de revitalizar a Ecolab e Apoia nas ações locais e eventos ecológicos.",
    foto: colaboradorImg5,
  },
]

// Controle do modal
import { ref } from "vue"
const modalAtivo = ref(false)
const pessoaSelecionada = ref({})

function abrirModal(pessoa) {
  pessoaSelecionada.value = pessoa
  modalAtivo.value = true
}

function fecharModal() {
  modalAtivo.value = false
}
</script>

<style scoped>
/* ==== CONTAINER ==== */
.equipe-container {
  background-color: #fff;
  border-radius: 60px;
  padding: 60px 0;
  margin: 60px auto;
  max-width: 1600px;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
}

.conteudo {
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 50px;
}

/* ==== TÍTULOS ==== */
.titulo-linha {
  display: flex;
  align-items: center;
  margin-bottom: 40px;
}

.linha-verde {
  width: 8px;
  height: 40px;
  background-color: #33a100;
  border-radius: 4px;
  margin-right: 15px;
}

.titulo {
  font-family: "LEMON MILK", sans-serif;
  font-size: 2.3rem;
  font-weight: 700;
  color: #33a100;
}

.titulo-centro {
  text-align: center;
  margin-bottom: 50px;
}

/* ==== IDEALIZADORA ==== */
.idealizadora {
  text-align: center;
  margin-bottom: 80px;
}

.idealizadora-info {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.idealizadora-foto {
  width: 430px;
  height: 430px;
  object-fit: cover;
  border-radius: 35px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.2);
  cursor: pointer;
  transition: transform 0.3s ease;
}.idealizadora-nome{
    color: #33a100;
    font-size: 2rem;
}.idealizadora-cargo{
    font-size: 1.5rem;
}

.idealizadora-foto:hover {
  transform: scale(1.05);
}

/* ==== COLABORADORES ==== */
.colaboradores-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 40px;
  justify-items: center;
}

.colaborador-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.colaborador-card:hover {
  transform: translateY(-5px);
}

.colaborador-foto {
  width: 160px;
  height: 180px;
  object-fit: cover;
  border-radius: 25px;
  box-shadow: 0 5px 12px rgba(0, 0, 0, 0.1);
}

.colaborador-nome {
  margin-top: 10px;
  font-family: "LEMON MILK", sans-serif;
  font-size: 1.rem;
  color: #33a100;
  text-align: center;
}

/* ==== MODAL ==== */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: #fff;
  border-radius: 25px;
  padding: 40px;
  width: 90%;
  max-width: 500px;
  text-align: center;
  position: relative;
  animation: aparecer 0.3s ease-out;
}.modal-cargo{
    font-size: 1.4rem;
}

@keyframes aparecer {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.fechar {
  position: absolute;
  top: 15px;
  right: 20px;
  background: none;
  border: none;
  font-size: 2rem;
  color: #666;
  cursor: pointer;
  transition: color 0.3s ease;
}

.fechar:hover {
  color: #33a100;
}

.modal-foto {
  width: 160px;
  height: 170px;
  object-fit: cover;
  border-radius: 20px;
  margin-bottom: 15px;
}

.modal-nome {
  font-family: "LEMON MILK", sans-serif;
  font-size: 1.5rem;
  color: #33a100;
  margin-bottom: 5px;
}

.modal-cargo {
  color: #555;
  font-weight: 600;
  margin-bottom: 10px;
}

.modal-descricao {
  font-size: 1rem;
  color: #444;
  line-height: 1.4;
}

/* ==== RESPONSIVIDADE ==== */
@media (max-width: 600px) {
  .modal {
    padding: 25px;
  }
  .modal-foto {
    width: 120px;
    height: 130px;
  }
}
</style>
