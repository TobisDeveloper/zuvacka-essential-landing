export interface Plan {
  id: 'bubble' | 'puff' | 'stretch';
  name: string;
  tagline: string;
  players: string;
  ramGb: number;
  diskGb: number;
  hourlyEur: number;
  weekendEur: number;
  twoWeekEur: number;
  offlineMonthEur: number;
  accent: string;
  featured?: boolean;
  perks: string[];
}

export const STORAGE_FEE_PER_GB = 0.02;

export const PLANS: Plan[] = [
  {
    id: 'bubble',
    name: 'Bubble',
    tagline: 'Ideálne pre duo alebo malú partiu',
    players: '2–5 hráčov',
    ramGb: 2,
    diskGb: 5,
    hourlyEur: 0.03,
    weekendEur: 1.09,
    twoWeekEur: 1.49,
    offlineMonthEur: 5 * STORAGE_FEE_PER_GB,
    accent: 'var(--pastel-mint)',
    perks: [
      'Paper, Purpur, Vanilla & pluginy',
      'DDoS ochrana a okamžitý štart',
      'Vypnutý server: len 0,10 €/mes za disk',
    ],
  },
  {
    id: 'puff',
    name: 'Puff',
    tagline: 'Najobľúbenejší balík na SMP s kamošmi',
    players: '5–12 hráčov',
    ramGb: 4,
    diskGb: 10,
    hourlyEur: 0.06,
    weekendEur: 2.49,
    twoWeekEur: 3.59,
    offlineMonthEur: 10 * STORAGE_FEE_PER_GB,
    accent: 'var(--brand-pink)',
    featured: true,
    perks: [
      'Fabric, Forge, pluginy aj modpacky',
      'Automatické zálohy + subdoména zdarma',
      'Vypnutý server: len 0,20 €/mes za disk',
    ],
  },
  {
    id: 'stretch',
    name: 'Stretch',
    tagline: 'Pre ťažké modpacky, väčšie SMP aj FiveM',
    players: '12–30 hráčov',
    ramGb: 8,
    diskGb: 40,
    hourlyEur: 0.09,
    weekendEur: 4.49,
    twoWeekEur: 6.59,
    offlineMonthEur: 40 * STORAGE_FEE_PER_GB,
    accent: 'var(--pastel-lavender)',
    perks: [
      'ATM 10, Better MC, Cobblemon bez lagov',
      'Prioritná pomoc na Discorde',
      'Vypnutý server: len 0,80 €/mes za disk',
    ],
  },
];

export interface ModTile {
  label: string;
  short: string;
  bg: string;
  fg: string;
  tag?: string;
}

export const MOD_ROWS: ModTile[][] = [
  // Row 1 — scrolls LEFT
  [
    { label: 'Paper', short: 'PAPER', bg: 'linear-gradient(135deg,#2a3548,#131b26)', fg: '#e5f1ff', tag: 'CORE' },
    { label: 'Purpur', short: 'PURPUR', bg: 'linear-gradient(135deg,#5a2c82,#26103a)', fg: '#e8caff', tag: 'FAST' },
    { label: 'Fabric', short: 'FABRIC', bg: 'linear-gradient(135deg,#8d745a,#4a3b2c)', fg: '#fff1db', tag: 'MOD' },
    { label: 'Forge', short: 'FORGE', bg: 'linear-gradient(135deg,#334966,#182334)', fg: '#cfe6ff', tag: 'MOD' },
    { label: 'All the Mods 10', short: 'ATM 10', bg: 'linear-gradient(135deg,#1d6ea8,#33b5b5)', fg: '#fff9b0' },
    { label: 'Create', short: 'CREATE', bg: 'linear-gradient(135deg,#c97a32,#6e3610)', fg: '#ffe7be' },
    { label: 'Cobblemon', short: 'COBBLE', bg: 'linear-gradient(135deg,#c7384d,#26334a)', fg: '#ffffff' },
    { label: 'SkyFactory 4', short: 'SKY 4', bg: 'linear-gradient(135deg,#324e9e,#17203f)', fg: '#9be7ff' },
    { label: 'Better MC', short: 'BMC', bg: 'linear-gradient(135deg,#59326e,#1d2e4c)', fg: '#ffdb99' },
    { label: 'NeoForge', short: 'NEO', bg: 'linear-gradient(135deg,#d96b27,#5e2a0c)', fg: '#fff0d6' },
  ],
  // Row 2 — scrolls RIGHT
  [
    { label: 'Fabulously Opt.', short: 'FO', bg: 'linear-gradient(135deg,#dcd4c2,#a89c86)', fg: '#231b20' },
    { label: 'Sodium', short: 'SODIUM', bg: 'linear-gradient(135deg,#1f8a6e,#0e3d31)', fg: '#b8ffe8' },
    { label: 'Spigot', short: 'SPIGOT', bg: 'linear-gradient(135deg,#d49824,#6e4309)', fg: '#fff8d4' },
    { label: 'DawnCraft', short: 'DAWN', bg: 'linear-gradient(135deg,#872e8e,#2f1942)', fg: '#ffc7f1' },
    { label: 'RAD 2', short: 'RAD 2', bg: 'linear-gradient(135deg,#8c2a1b,#2b1512)', fg: '#ffe29c' },
    { label: 'Valhelsia', short: 'VALH', bg: 'linear-gradient(135deg,#255a8f,#14253b)', fg: '#d4ecff' },
    { label: 'RLCraft', short: 'RLC', bg: 'linear-gradient(135deg,#4f2419,#1e120f)', fg: '#ffb099' },
    { label: 'Modrinth', short: 'MODR', bg: 'linear-gradient(135deg,#1bd96a,#0c5c2d)', fg: '#041d0f' },
    { label: 'Stoneblock', short: 'STONE', bg: 'linear-gradient(135deg,#585e68,#252930)', fg: '#e6edf5' },
    { label: 'GeyserMC', short: 'GEYSER', bg: 'linear-gradient(135deg,#26a6d1,#134157)', fg: '#ffffff' },
  ],
  // Row 3 — scrolls LEFT
  [
    { label: 'LuckPerms', short: 'LP', bg: 'linear-gradient(135deg,#66c453,#255a1c)', fg: '#ffffff' },
    { label: 'WorldEdit', short: 'WE', bg: 'linear-gradient(135deg,#8759c4,#382059)', fg: '#f0e3ff' },
    { label: 'EssentialsX', short: 'ESSX', bg: 'linear-gradient(135deg,#d65a31,#59210e)', fg: '#ffeed9' },
    { label: 'Dynmap', short: 'MAP', bg: 'linear-gradient(135deg,#2a7fa3,#113747)', fg: '#d1f4ff' },
    { label: 'Iris Shaders', short: 'IRIS', bg: 'linear-gradient(135deg,#5545c7,#c74f9e)', fg: '#ffffff' },
    { label: 'CurseForge', short: 'CF', bg: 'linear-gradient(135deg,#e06726,#4d200a)', fg: '#fff1e3' },
    { label: 'Pixelmon', short: 'PIXEL', bg: 'linear-gradient(135deg,#e03c4d,#ffd24c)', fg: '#1c1208' },
    { label: 'OneBlock', short: '1BLK', bg: 'linear-gradient(135deg,#e6ba2e,#966109)', fg: '#1f1503' },
    { label: 'FiveM', short: '5M', bg: 'linear-gradient(135deg,#ff4a9f,#70204d)', fg: '#ffffff' },
    { label: 'Velocity', short: 'VEL', bg: 'linear-gradient(135deg,#2389c4,#0e314a)', fg: '#dcf3ff' },
  ],
];

export const CORE_LOADERS = [
  { name: 'Paper', desc: 'Najrýchlejšia voľba pre pluginy & SMP', color: 'var(--pastel-sky)' },
  { name: 'Purpur', desc: 'Extra úpravy a výkon nad Paperom', color: 'var(--pastel-lavender)' },
  { name: 'Fabric', desc: 'Ľahké moderné mody a optimalizácia', color: 'var(--pastel-peach)' },
  { name: 'Forge / NeoForge', desc: 'Klasické veľké modpacky na 1 klik', color: 'var(--pastel-yellow)' },
  { name: 'FiveM', desc: 'RP servery s TXAdmin pripravené hneď', color: 'var(--brand-pink)' },
];

export const REVIEWS = [
  {
    quote: 'Konečne neplatím 12 € za server, ktorý hráme len cez víkend. Na víkend za 2,49 € pre celú triedu je top.',
    author: 'Matej · Bubble/Puff SMP',
    accent: 'var(--pastel-mint)',
  },
  {
    quote: 'Hodili sme tam Fabric modpack a šlo to na 20 TPS bez čakania v rade. A vypnutý svet nás stojí pár centov.',
    author: 'Kika · Fabric Modpack',
    accent: 'var(--pastel-pink)',
  },
  {
    quote: 'Zaplatil som cez Paysafecard za minútu a server bol online hneď. Žiadne trápne reklamy ani popup okná.',
    author: 'Ondrej · Paper 1.21.5',
    accent: 'var(--pastel-sky)',
  },
];

export const FAQS = [
  {
    q: 'Ako presne funguje „zapnutý server = platíš“?',
    a: 'Zuvacka je robená pre ľudí, ktorí nehrajú 24/7. Keď server zapneš, účtuje sa zvolený plán (napr. Bubble 0,03 €/hod). Keď ho vypneš, neplatíš za RAM ani CPU — len symbolické úložisko 0,02 €/GB mesačne, aby sa ti bezpečne uložil svet (pre 5 GB je to iba 0,10 €/mes).',
  },
  {
    q: 'Aké platobné metódy podporujete?',
    a: 'Platiť vieš jednoducho v eurách (€) cez Stripe (karta, Apple Pay, Google Pay) alebo cez Paysafecard. Žiadne mätúce virtuálne meny ani skryté konverzie.',
  },
  {
    q: 'Kedy sa oplatí hodinový, víkendový a 2-týždňový plán?',
    a: 'Hodinový plán je najlepší na rýchle večery s kamošmi. Ak idete hrať celý piatok až nedeľu, víkendový balík (od 1,09 €) je výhodnejší. Na prázdniny alebo dlhšie SMP siahni po 14-dňovom balíku (od 1,49 €).',
  },
  {
    q: 'Podporujete Paper, Purpur, Fabric, Forge aj modpacky?',
    a: 'Áno! Všetky obľúbené jadrá (Paper, Purpur, Spigot, Fabric, Forge, NeoForge, Velocity, Bedrock s Geyserom) aj známe modpacky ako ATM 10, Better MC, Cobblemon či Create vieš spustiť na pár klikov. Vlastné JAR súbory sú samozrejmosť.',
  },
  {
    q: 'Dá sa preniesť svet z Aternosu alebo iného hostingu?',
    a: 'Jasné. Stiahni si priečinok so svetom, nahraj ho cez správcu súborov alebo SFTP v paneli a pokračuješ bez čakačky a bez lagov.',
  },
  {
    q: 'Môžem službu kedykoľvek zrušiť alebo odstúpiť od zmluvy?',
    a: 'Samozrejme. Bez viazanosti a bez nátlaku. V pätičke nájdeš aj online tlačidlo pre odstúpenie od zmluvy podľa § 20a zákona č. 108/2024 Z. z.',
  },
];

export function formatEur(value: number): string {
  return value.toFixed(2).replace('.', ',') + ' €';
}
