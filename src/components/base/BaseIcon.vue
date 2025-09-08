<template>
  <svg v-if="name === 'linkedin'" class="fill-[#fff]" :class="iconClass" viewBox="0 0 24 24">
    <path
      d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
    />
  </svg>

  <Code v-else-if="name === 'css'" :size="24" />
  <Mail v-else-if="name === 'mail'" :size="24" />
  <FileText v-else-if="name === 'resume'" :size="24" />
  <ExternalLink v-else-if="name === 'link'" :size="24" />
  <Menu v-else-if="name === 'menu'" :size="24" />
  <CircleX v-else-if="name === 'close'" :size="32" />
  <User v-else-if="name === 'user'" :size="256" />

  <svg v-else :fill="customColor" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" :class="iconClass">
    <path :d="iconData.path" />
  </svg>
</template>

<script setup>
  import * as simpleIcons from 'simple-icons';
  import { FileText, ExternalLink, Mail, Code, Menu, CircleX, User } from 'lucide-vue-next';

  const props = defineProps({
    name: {
      type: String,
      required: true,
    },
    customColor: {
      type: String,
      default: '#fff',
    },
    iconClass: {
      type: String,
      default: 'w-5 h-5',
    },
  });

  const iconMap = {
    github: simpleIcons.siGithub,
    vue: simpleIcons.siVuedotjs,
    nuxt: simpleIcons.siNuxt,
    php: simpleIcons.siPhp,
    laravel: simpleIcons.siLaravel,
    figma: simpleIcons.siFigma,
    x: simpleIcons.siX,
    docker: simpleIcons.siDocker,
    tailwind: simpleIcons.siTailwindcss,
    js: simpleIcons.siJavascript,
    mysql: simpleIcons.siMysql,
    seo: simpleIcons.siGoogleanalytics,
    git: simpleIcons.siGithub,
    linux: simpleIcons.siLinux,
    ionic: simpleIcons.siIonic,
    gitlab: simpleIcons.siGitlab,
  };

  const iconData = iconMap[props.name] || simpleIcons.siGithub;
</script>
