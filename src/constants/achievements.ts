import type { Achievement } from "../types";
import {
  faChessRook,
  faCompass,
  faCrown,
  faDice,
  faDragon,
  faFire,
  faGem,
  faHammer,
  faHatWizard,
  faMedal,
  faMoon,
  faShield,
  faShoePrints,
  faTrophy,
} from "@fortawesome/free-solid-svg-icons";

/** Ordered by time. */
export const achievements: Achievement[] = [
  {
    time: { days: 1 },
    title: "First Step",
    rarity: "common",
    icon: faShoePrints,
  },
  {
    time: { days: 2 },
    title: "Double Down",
    rarity: "common",
    icon: faDice,
  },
  {
    time: { days: 3 },
    title: "Hat Trick",
    rarity: "common",
    icon: faHatWizard,
  },
  {
    time: { weeks: 1 },
    title: "Week One",
    rarity: "uncommon",
    icon: faShield,
  },
  {
    time: { weeks: 2 },
    title: "Fortnight",
    rarity: "uncommon",
    icon: faChessRook,
  },
  {
    time: { months: 1 },
    title: "Full Moon",
    rarity: "rare",
    icon: faMoon,
  },
  {
    time: { months: 2 },
    title: "Iron Will",
    rarity: "rare",
    icon: faHammer,
  },
  {
    time: { months: 3 },
    title: "Quarter Master",
    rarity: "rare",
    icon: faCompass,
  },
  {
    time: { months: 6 },
    title: "Half-Year Hero",
    rarity: "epic",
    icon: faMedal,
  },
  {
    time: { months: 9 },
    title: "Reborn",
    rarity: "epic",
    icon: faFire,
  },
  {
    time: { years: 1 },
    title: "Dragon Slayer",
    rarity: "legendary",
    icon: faDragon,
  },
  {
    time: { years: 2 },
    title: "Unbreakable",
    rarity: "legendary",
    icon: faGem,
  },
  {
    time: { years: 5 },
    title: "Living Legend",
    rarity: "legendary",
    icon: faTrophy,
  },
  {
    time: { years: 10 },
    title: "Immortal",
    rarity: "legendary",
    icon: faCrown,
  },
];
