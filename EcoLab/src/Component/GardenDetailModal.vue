<template>
  <div class="garden-detail-modal-overlay" @click.self="$emit('close')">
      
      <div class="garden-detail-modal" :style="{ 'border-color': garden.color }">
          
          <button class="close-btn" @click="$emit('close')" :style="{ 'color': garden.color }">
            <i class="fas fa-times"></i>
          </button>
          
          <div class="modal-header">
              <h2 class="modal-title" :style="{ 'color': garden.color }">{{ garden.title }}</h2>
              <p class="modal-subtitle">{{ garden.description }}</p>
          </div>
          
          <div class="modal-body">
              
              <div class="modal-content-grid">
                
                <div class="main-info">
                    <div class="main-image-container">
                        <img :src="garden.mainImage" :alt="'Foto geral do ' + garden.title" class="main-image">
                    </div>
                </div>

                <div class="species-list-container">
                    <h3>Espécies em Destaque</h3>
                    
                    <div class="species-column">
                        <div v-for="(specie, index) in garden.species" :key="index" class="specie-item">
                            
                            <div class="specie-image-box">
                                <img :src="specie.photo" :alt="specie.name" class="specie-image">
                            </div>
                            
                            <div class="specie-text">
                                <p class="specie-name" :style="{ 'color': garden.color }">{{ specie.name }}</p>
                                <p class="specie-description">{{ specie.description }}</p>
                            </div>
                        </div>
                    </div>
                </div>
                
              </div>
          </div>
      </div>
  </div>
</template>

<script setup>
// Define as propriedades (props) que o modal espera receber do componente pai
const props = defineProps({
  // O objeto 'garden' deve conter 'title', 'color', 'description', 'mainImage' e 'species'
  garden: {
    type: Object,
    required: true,
  }
});

// Define os eventos que este componente pode emitir
const emit = defineEmits(['close']);
</script>

<style scoped>
/* ================================== */
/* ESTILOS DO MODAL REVISADO */
/* ================================== */

/* Camada escura de fundo */
.garden-detail-modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.8);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    backdrop-filter: blur(5px);
    overflow-y: hidden;
    padding: 20px; 
}

/* Container principal do modal */
.garden-detail-modal {
    background-color: white;
    width: 95%;
    max-width: 1300px;
    max-height: 90vh;
    border-radius: 40px;
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.5);
    position: relative;
    overflow: hidden;
    /* Borda colorida */
    border: 10px solid; 
    transition: all 0.3s ease-in-out;
    display: flex;
    flex-direction: column;
}

.close-btn {
    position: absolute;
    top: 25px;
    right: 30px;
    background: none;
    border: none;
    font-size: 2rem;
    cursor: pointer;
    z-index: 10;
    transition: opacity 0.2s;
}

.close-btn:hover {
    opacity: 0.7;
}

.modal-header {
    padding: 40px 80px 30px; 
    text-align: center;
    background-color: #ffffff;
    border-bottom: 1px solid #e0e0e0;
}

.modal-title {
    font-family: 'LEMON MILK', sans-serif;
    font-size: 3rem; 
    font-weight: bold;
    letter-spacing: 0.25rem;
    margin-bottom: 5px;
}

.modal-subtitle {
    font-family: 'LEMON MILK', sans-serif;
    font-size: 1.3rem; 
    font-weight: 400;
    line-height: 1.4;
    letter-spacing: 0.05rem;
    max-width: 900px;
    margin: 0 auto;
    color: #6c757d; 
}

.modal-body {
    padding: 40px 80px 60px 80px;
    overflow-y: auto;
    flex-grow: 1;
}

/* NOVO LAYOUT: LADO A LADO */
.modal-content-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 60px;
}

/* ------------------------------------------- */
/* ATUALIZAÇÃO CHAVE PARA FORÇAR ASPECT RATIO */
/* ------------------------------------------- */
.main-image-container {
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.15);
    
    /* 1. Usar padding-top ou aspect-ratio para forçar o formato horizontal (ex: 16:9) */
    /* Padding-bottom de 56.25% (9/16) cria uma proporção de 16:9 */
    padding-bottom: 56.25%; 
    height: 0;
    position: relative;
}

.main-image {
    position: absolute; /* Para preencher o contêiner com padding-bottom */
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: block;
    
    /* 2. Força a imagem a preencher a área, cortando o excesso */
    object-fit: cover; 
}
/* ------------------------------------------- */
/* FIM DA ATUALIZAÇÃO CHAVE */
/* ------------------------------------------- */


/* Seção de Espécies (1/3 da largura) */
.species-list-container {
    padding-left: 20px;
    border-left: 1px solid #cccccc;
}

.species-list-container h3 {
    font-family: 'LEMON MILK', sans-serif;
    font-size: 1.8rem;
    font-weight: bold;
    letter-spacing: 0.1rem;
    color: #33A100;
    margin-top: 0;
    margin-bottom: 30px;
    text-align: left; 
}

/* LAYOUT DE COLUNA PARA AS ESPÉCIES */
.species-column {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.specie-item {
    display: flex;
    align-items: flex-start;
    padding-bottom: 20px;
    border-bottom: 1px dotted #e0e0e0;
}

.specie-item:last-child {
    border-bottom: none;
    padding-bottom: 0;
}

.specie-image-box {
    min-width: 80px; 
    width: 80px;
    height: 80px;
    border-radius: 50%;
    overflow: hidden;
    margin-right: 15px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    flex-shrink: 0;
}

.specie-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.specie-text {
    text-align: left;
}

.specie-name {
    font-family: 'LEMON MILK', sans-serif;
    font-size: 1.1rem;
    font-weight: bold;
    letter-spacing: 0.05rem;
    margin: 0;
}

.specie-description {
    font-family: sans-serif;
    font-size: 0.85rem;
    line-height: 1.4;
    color: #6c757d;
    margin-top: 5px;
}

/* ================================== */
/* MEDIA QUERIES (Responsividade) */
/* ================================== */
@media (max-width: 1000px) {
    /* Mudar para layout de coluna em telas menores */
    .modal-content-grid {
        grid-template-columns: 1fr;
        gap: 40px;
    }

    .species-list-container {
        padding-left: 0;
        border-left: none;
        padding-top: 40px;
        border-top: 1px solid #e0e0e0;
    }
}

@media (max-width: 768px) {
    .garden-detail-modal {
        border-width: 5px;
        max-height: 95vh;
        border-radius: 20px;
    }
    
    .modal-header {
        padding: 30px 20px 20px;
    }

    .modal-title {
        font-size: 2rem;
    }
    
    .modal-subtitle {
        font-size: 1rem;
    }

    .modal-body {
        padding: 20px 20px 30px 20px;
    }
    
    .species-list-container h3 {
        font-size: 1.5rem;
        margin-bottom: 20px;
    }
    
    .specie-image-box {
        min-width: 60px;
        width: 60px;
        height: 60px;
    }
    
    .close-btn {
        top: 15px;
        right: 15px;
        font-size: 1.5rem;
    }
}
</style>