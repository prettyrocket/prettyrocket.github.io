import achievementsArt from '@/assets/projects/achievements-art.png';
import achievementsIcon from '@/assets/projects/achievements-icon.png';
import bonesArt from '@/assets/projects/bones-art.png';
import bonesIcon from '@/assets/projects/bones-icon.png';
import monsterExamineArt from '@/assets/projects/monster-examine-art.png';
import monsterExamineIcon from '@/assets/projects/monster-examine-icon.png';
import slayerArt from '@/assets/projects/slayer-art.png';
import slayerIcon from '@/assets/projects/slayer-icon.png';

/**
 * Gives a card the look of its project. Every field is optional; anything left
 * out keeps the site theme. A card with colors keeps them in light and dark
 * mode, so set `background` and the text colors together.
 */
export interface CardStyle {
  background?: string;
  border?: string;
  text?: string;
  mutedText?: string;
  /** Link buttons. */
  accent?: string;
  /** Background of the tech tags. */
  chip?: string;
  /** Small image beside the title. */
  icon?: string;
  /** Large faded image, cropped by the card's lower-right corner. */
  art?: string;
  /** Adjusts the art for its shape; the defaults suit a tall image. */
  artPlacement?: { height?: string; right?: string; bottom?: string; opacity?: number };
}

export interface Project {
  name: string;
  description: string;
  tech: string[];
  repo: string;
  /** Live site, if there is one. */
  demo?: string;
  /** RuneLite Plugin Hub page, for plugins. */
  pluginHub?: string;
  style?: CardStyle;
}

export interface ProjectSection {
  title: string;
  projects: Project[];
}

const repo = (name: string) => `https://github.com/prettyrocket/${name}`;
const site = (name: string) => `https://prettyrocket.github.io/${name}/`;

export const sections: ProjectSection[] = [
  {
    title: 'Old School RuneScape',
    projects: [
      {
        name: 'Better Monster Examine',
        description:
          'A RuneLite side panel for searching any monster and viewing its combat stats and drops.',
        tech: ['Java'],
        repo: repo('better-monster-examine'),
        pluginHub: 'https://runelite.net/plugin-hub/show/better-monster-examine',
        // RuneLite's side panel colors (its ColorScheme), as the plugin uses them.
        style: {
          background: '#1e1e1e',
          border: 'rgba(220, 138, 0, 0.5)',
          text: '#fff',
          mutedText: '#a5a5a5',
          accent: '#dc8a00',
          chip: '#600818', // Jad's red
          icon: monsterExamineIcon,
          // TzTok-Jad, from the Old School RuneScape Wiki (File:TzTok-Jad.png).
          art: monsterExamineArt,
          artPlacement: { height: '115%', right: '-14%', bottom: '-22%', opacity: 0.45 },
        },
      },
      {
        name: 'Combat Achievements Tracker',
        description: 'Filter, search and sort Combat Achievement tasks and track your completions.',
        tech: ['React', 'TypeScript', 'Tailwind CSS'],
        repo: repo('combat-achievements-tracker'),
        demo: site('combat-achievements-tracker'),
        // The app's dark, neutral palette (its src/index.css).
        style: {
          background: '#171717',
          border: 'rgba(255, 255, 255, 0.1)',
          text: '#fafafa',
          mutedText: '#a1a1a1',
          accent: '#fafafa',
          chip: '#5a3232', // the book's maroon
          // From the Old School RuneScape Wiki (File:Combat icon.png and
          // File:Combat achievements detail.png).
          icon: achievementsIcon,
          art: achievementsArt,
          artPlacement: { height: '105%', right: '-14%', bottom: '-28%', opacity: 0.3 },
        },
      },
      {
        name: 'Slayer Playground',
        description: 'Find where and what to kill for your Slayer task.',
        tech: ['React', 'TypeScript', 'MUI'],
        repo: repo('slayer-playground'),
        demo: site('slayer-playground'),
        // Purples sampled from the purple Slayer helmet in the art; the button
        // color is a lighter shade of them so it stays readable.
        style: {
          background: '#170d1f',
          border: '#682090',
          text: '#fff',
          mutedText: 'rgba(255, 255, 255, 0.72)',
          accent: '#b46ade',
          chip: '#501070',
          icon: slayerIcon,
          // From the Old School RuneScape Wiki (File:Purple slayer helmet detail.png).
          art: slayerArt,
          artPlacement: { height: '115%', right: '-6%', bottom: '-22%', opacity: 0.5 },
        },
      },
      {
        name: 'Just a Few More Bones',
        description: 'A route and checklist for collecting the bones in Rag and Bone Man III.',
        tech: ['React', 'TypeScript', 'MUI'],
        repo: repo('bones'),
        demo: site('bones'),
        // The colors and item images of the app itself (its src/theme.ts).
        style: {
          background: '#1e1925',
          border: 'rgba(185, 167, 224, 0.38)',
          text: '#ece8e1',
          mutedText: '#cbc4b9',
          accent: '#b9a7e0',
          chip: '#4c3d70', // a deep shade of the app's lavender
          icon: bonesIcon,
          art: bonesArt,
        },
      },
    ],
  },
  {
    title: 'Other projects',
    projects: [
      {
        name: 'create-prettyrocket-app',
        description:
          'A command-line starter for web apps that are ready to deploy to GitHub Pages.',
        tech: ['Vite', 'React', 'TypeScript', 'MUI'],
        repo: repo('create-prettyrocket-app'),
        // Only the tags, in a deep shade of this site's accent.
        style: { chip: '#4f3d80' },
      },
    ],
  },
];
