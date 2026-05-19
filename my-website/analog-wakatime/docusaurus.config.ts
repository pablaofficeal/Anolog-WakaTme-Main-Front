import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Analog WakaTime Download Plug',
  tagline: 'Analog WakaTime Download Plug',
  favicon: 'img/icon-flash.webp',

  future: {
    v4: true,
  },

  url: 'https://docs.analogwakatime.com',
  baseUrl: '/download-plug-my-ide/',

  organizationName: 'analogwakatime',
  projectName: 'download-plug-my-ide',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },

        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/icon-flash.webp',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Analog WakaTime Docs',
      logo: {
        alt: 'Analog WakaTime Logo',
        src: 'img/icon-flash.webp',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Tutorial',
        },
        {
          href: 'https://gitea.com/Analog-Code-Monitor',
          label: 'Gitea',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Tutorial',
              to: '/docs/start',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Telegram',
              href: 'https://t.me/analogwakatime',
            },
            {
              label: 'YouTube',
              href: 'https://youtube.com/@pablaonlayn?si=PPEHQZHlS82blbgG',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'Blog',
              to: 'https://analogwakatime.com/blog',
            },
            {
              label: 'Gitea',
              href: 'https://gitea.com/Analog-Code-Monitor/download-plug-my-ide',
            },
          ],
        },
      ],
      copyright: `©${new Date().getFullYear()} Analog WakaTime. All rights reserved.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
