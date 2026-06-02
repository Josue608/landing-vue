<template>
  <div class="app">
    <AppNavbar />
    <main>
      <HeroSection />
      <FeaturesSection />
      <ContactSection />
    </main>
    <AppFooter />
  </div>
</template>

<script>
import AppNavbar       from '../components/layout/AppNavbar.vue';
import AppFooter       from '../components/layout/AppFooter.vue';
import HeroSection     from '../components/sections/HeroSection.vue';
import FeaturesSection from '../components/sections/FeaturesSection.vue';
import ContactSection  from '../components/sections/ContactSection.vue';

export default {
  name: 'HomeView',
  components: { AppNavbar, AppFooter, HeroSection, FeaturesSection, ContactSection },
};
</script>
