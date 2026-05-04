/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Operation = '+' | '-' | '*';

export interface Question {
  id: string;
  question: string;
  options: (number | string)[];
  answer: number | string;
}

export interface NumberSkin {
  id: string;
  name: string;
  price: number;
  style: string; // Tailwind classes or inline styles
  preview: string; // e.g. "7"
  targetGame: GameMode | 'ALL';
  carModel?: string; // for Car game
  lavaGradient?: string; // for Volcano game
  cellStyle?: string; // for Crossword
  wordStyle?: string; // for Word Guess
}

export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD' | 'LAWS' | 'SCIENTISTS' | 'SECONDARY_2' | 'CAPACITIES';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  goal: number;
  type: 'score' | 'coins' | 'level' | 'skins' | 'special';
  icon: string;
}

export type GameMode = 'MATH' | 'CAR_MATH' | 'VOLCANO' | 'CROSSWORD' | 'WORD_GUESS' | 'SECONDARY_2';
export type GameState = 'START' | 'PLAYING' | 'GAMEOVER' | 'SHOP' | 'ACHIEVEMENTS' | 'LEADERBOARD';
