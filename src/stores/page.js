import { ref } from 'vue';
import { defineStore } from 'pinia';

export const usePageStore = defineStore('page', () => {
  // STATE
  const isMenuOpen = ref(false);

  const resumeUrl = ref('https://files.pbielanin.pl/s/i6BrAAcQAsDAoNs');

  const experiences = ref([
    {
      title: 'FootballTeam Game',
      logo: 'footballteam-logo.png',
      position: 'Frontend Developer (Remote)',
      description: [
        'Development and maintenance of web-based game application - implementation of new features, advanced animations, bug fixes, and mobile optimization improvements (Vue.js 2, Vuex, Tailwind, Anime.js)',
        'Built mobile application from scratch for Android and iOS platforms (Vue.js 3, Ionic, Pinia, Tailwind)',
        'Created landing page for affiliate system <a class="underline text-light-secondary" href="https://affiliate.footballteamgame.com" target="_blank">https://affiliate.footballteamgame.com</a> (JavaScript)',
      ],
      badges: [
        { name: 'Vue 2/3', icon: 'vue' },
        { name: 'JavaScript', icon: 'js' },
        { name: 'Ionic', icon: 'ionic' },
        { name: 'Tailwind', icon: 'tailwind' },
        { name: 'CSS/SASS/LESS', icon: 'css' },
        { name: 'GIT', icon: 'git' },
        { name: 'GitLab', icon: 'gitlab' },
        { name: 'Figma', icon: 'figma' },
      ],
      date: '07.2023 - Present',
    },
    {
      title: 'OFF-SITE sp. z o.o.',
      logo: 'offsite-logo.png',
      position: 'Full-stack Developer (On-site Katowice)',
      description: [
        'Website development and maintenance - bug fixes, feature implementation, SEO optimization, and cross-device performance enhancement for desktop and mobile platforms (Nuxt.js)',
        'Web application maintenance and enhancements - debugging, feature development, and system improvements (Vue.js 2/3, PHP)',
        'API design and implementation - developed external API integration to establish seamless communication between company website and web application',
        'Discord bot development - designed and implemented an automated bot for real-time statistics monitoring via API integration with notification delivery to company employees through Discord platform',
      ],
      badges: [
        { name: 'Vue 2', icon: 'vue' },
        { name: 'Nuxt 2', icon: 'nuxt' },
        { name: 'Tailwind', icon: 'tailwind' },
        { name: 'CSS/SASS/LESS', icon: 'css' },
        { name: 'PHP 8', icon: 'php' },
        { name: 'Laravel', icon: 'laravel' },
        { name: 'Docker', icon: 'docker' },
        { name: 'MySQL', icon: 'mysql' },
        { name: 'SEO', icon: 'seo' },
        { name: 'GIT', icon: 'git' },
        { name: 'GitLab', icon: 'gitlab' },
        { name: 'Bash', icon: 'linux' },
      ],
      date: '06.2021 - 07.2023',
    },
  ]);

  const projects = ref([
    {
      title: 'Villa Murcia',
      preview: 'villamurcia-preview.png',
      description:
        'A website for a Spanish Airbnb rental property, developed for a client based on their Figma design.',
      link_github: null,
      link_website: 'https://villamurcia.com',
      badges: [
        { name: 'Vue 3', icon: 'vue' },
        { name: 'Tailwind', icon: 'tailwind' },
      ],
    },
    {
      title: 'Cyberpunk 2077 Discord Theme',
      preview: 'cyberpunk-preview.png',
      description: 'Popular theme for Better Discord inspired by Cyberpunk 2077 user interface.',
      link_github: 'https://github.com/PatrykBielanin/discord-cyberpunk2077-theme',
      link_website: 'https://betterdiscord.app/theme/Cyberpunk%202077',
      badges: [
        { name: 'CSS', icon: 'css' },
        { name: 'JavaScript', icon: 'js' },
      ],
    },
    {
      title: 'Better discord theme website',
      preview: 'cyberpunk-website-preview.png',
      description: 'Website created for my better discord theme. Includes configuration tool for users.',
      link_github: 'https://github.com/PatrykBielanin/discord-cyberpunk2077-website',
      link_website: 'https://cyberpunk.pbielanin.pl',
      badges: [
        { name: 'Nuxt 2', icon: 'nuxt' },
        { name: 'Tailwind', icon: 'tailwind' },
      ],
    },
  ]);

  const contact = ref({
    email: 'patrykbielanin@gmail.com',
    socials: [
      { name: 'GitHub', icon: 'github', url: 'https://github.com/patrykbielanin' },
      { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/patrykbielanin' },
      { name: 'X', icon: 'x', url: 'https://x.com/PatrykBielanin' },
    ],
  });

  // ACTIONS

  function scrollToSection(sectionId, useCloseMenu = false) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }

    if (useCloseMenu) {
      closeMenu();
    }
  }

  function toggleMenu() {
    isMenuOpen.value = !isMenuOpen.value;
  }

  function closeMenu() {
    isMenuOpen.value = false;
  }

  const variables = {
    isMenuOpen,
    resumeUrl,
    experiences,
    projects,
    contact,
  };

  const actions = {
    scrollToSection,
    toggleMenu,
    closeMenu,
  };

  return { ...variables, ...actions };
});
