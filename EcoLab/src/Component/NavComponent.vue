<template>
  <nav class="navbar" :class="{ 'scrolled': isScrolled }">
    <div class="logo">
      <RouterLink to="/" class="logo-link">
        <i class="fas fa-leaf"></i>
      </RouterLink>
    </div>
<div class="ajuste">
    <div class="menu">
      <RouterLink to="/team" class="menu-item">
        <i class="fas fa-seedling"></i>
        <span>NOSSO TIME</span>
      </RouterLink>
    </div>

    <div class="menu">
      
      <RouterLink to="/revitalizando" class="menu-item">
        <i class="fas fa-seedling"></i>
        <span>REVITALIZANDO</span>
      </RouterLink>

    </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { RouterLink } from 'vue-router'; 


const isScrolled = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 60;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 20px; 
  left: 50%;
  transform: translateX(-50%); 
  width: 90%; 
  max-width: 1200px; 
  z-index: 999; 

  display: flex;
  align-items: center;
  justify-content: space-between;
  
  padding: 15px 40px;
  border-radius: 9999px;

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
} .ajuste{
display: flex;
}

/* ------------------------------------------------ */
/* ESTILO AO ROLAR (CLASSE .scrolled): Verde Suave e mais Transparente */
/* ------------------------------------------------ */
.navbar.scrolled {
  background: rgba(144, 238, 144, 0.6); /* Verde musgo semi-transparente */
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(8px); /* MANTÉM O BLUR */
  top: 20px; 
}

.navbar.scrolled .logo i,
.navbar.scrolled .menu-item,
.navbar.scrolled .menu-item span {
  color: black; 
  stroke: black;
}

/* LOGO */
.logo-link {
  text-decoration: none;
  color: inherit; 
  display: flex;
  align-items: center;
}

.logo i {
  color: black;
  font-size: 20px;
  transition: color 0.3s ease;
}


.menu {
  display: flex;
  align-items: center;
  gap: 36px;
  font-weight: 600;
  color: black;
  transition: color 0.3s ease;
  margin: 0px 5px 0px 5px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease; 
  color: black; 
  text-decoration: none; 
}

.menu-item:hover {
  transform: translateY(-2px);
  opacity: 0.85;
}


.menu-item i {
  font-size: 15px;
  transition: color 0.3s ease;
  color: inherit; 
}

@media (max-width: 768px) {
  .navbar {
    flex-direction: column;
    gap: 12px;
    width: 90%; 
    padding: 8px 20px;
    top: 15px;
  }
  
  .navbar.scrolled {
    top: 15px;
  }

  .menu {
    gap: 20px;
  }
}
</style>