export type TripStatus = 'active' | 'settlement' | 'settled';

export type SplitMethod = 'equal' | 'exact' | 'percentage';

export type TripParticipant = {
  id: string;
  name: string;
  email?: string;
  role: 'owner' | 'member';
  avatarUrl?: string;
};

export type TripCode = {
  id: string;
  label: string;
  value: string;
  masked: boolean;
};

export type TripExpense = {
  id: string;
  title: string;
  payer: string;
  amount: number;
  splitMethod: SplitMethod;
  split: string;
};

export type Trip = {
  id: string;
  shortName: string;
  title: string;
  dates: string;
  peopleCount: number;
  status: TripStatus;
  spent: number;
  budget: number;
  myBalance: number;
  participants: TripParticipant[];
  expenses: TripExpense[];
  codes: TripCode[];
};

export type FriendSuggestion = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
};

const FOX_AVATAR =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="32" fill="%23f5ebe0"/><polygon points="18,24 14,10 27,18" fill="%23d96b27"/><polygon points="46,24 50,10 37,18" fill="%23d96b27"/><circle cx="32" cy="34" r="16" fill="%23e07a3f"/><ellipse cx="32" cy="40" rx="10" ry="7" fill="%23fff8f0"/><circle cx="26" cy="31" r="2.2" fill="%231f2937"/><circle cx="38" cy="31" r="2.2" fill="%231f2937"/><polygon points="32,39 29,35 35,35" fill="%231f2937"/></svg>';

const BEAR_AVATAR =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="32" fill="%23e8f0ec"/><circle cx="20" cy="20" r="7" fill="%236b4f3a"/><circle cx="44" cy="20" r="7" fill="%236b4f3a"/><circle cx="32" cy="34" r="17" fill="%238c674c"/><ellipse cx="32" cy="40" rx="8" ry="6" fill="%23d8c3b0"/><circle cx="26" cy="30" r="2.2" fill="%231f2937"/><circle cx="38" cy="30" r="2.2" fill="%231f2937"/><ellipse cx="32" cy="38" rx="3" ry="2.2" fill="%231f2937"/></svg>';

export const MOCK_FRIENDS: FriendSuggestion[] = [
  { id: 'f1', name: 'Piotr Wiśniewski', email: 'piotr@example.com' },
  { id: 'f2', name: 'Kasia Lewandowska', email: 'kasia@example.com' },
  { id: 'f3', name: 'Tomek Kamiński', email: 'tomek@example.com' },
  { id: 'f4', name: 'Ola Wójcik', email: 'ola@example.com' },
  { id: 'f5', name: 'Michał Dąbrowski', email: 'michal@example.com' },
  { id: 'f6', name: 'Zosia Mazur', email: 'zosia@example.com' },
  { id: 'f7', name: 'Jakub Krawczyk', email: 'jakub@example.com' },
  { id: 'f8', name: 'Natalia Król', email: 'natalia@example.com' },
];

export const MOCK_TRIPS: Trip[] = [
  {
    id: 'mazury-2026',
    shortName: 'Mazury',
    title: 'Mazury — domek przy pomoście',
    dates: '12–15 czerwca 2026',
    peopleCount: 4,
    status: 'active',
    spent: 2845.5,
    budget: 3800,
    myBalance: 248.75,
    participants: [
      { id: 'p1', name: 'Ty', email: 'ty@splitty.pl', role: 'owner' },
      {
        id: 'p2',
        name: 'Ania Nowak',
        email: 'ania@example.com',
        role: 'member',
        avatarUrl: FOX_AVATAR,
      },
      {
        id: 'p3',
        name: 'Kamil Zieliński',
        email: 'kamil@example.com',
        role: 'member',
        avatarUrl: BEAR_AVATAR,
      },
      { id: 'p4', name: 'Marta Kowal', email: 'marta@example.com', role: 'member' },
    ],
    expenses: [
      {
        id: 'm1',
        title: 'Domek nad jeziorem (zaliczka)',
        payer: 'Ania',
        amount: 1200,
        splitMethod: 'equal',
        split: 'po równo',
      },
      {
        id: 'm2',
        title: 'Zakupy na grilla — Lidl',
        payer: 'Ty',
        amount: 342.5,
        splitMethod: 'equal',
        split: 'po równo',
      },
      {
        id: 'm3',
        title: 'Paliwo i autostrada',
        payer: 'Kamil',
        amount: 218,
        splitMethod: 'percentage',
        split: 'procentowo',
      },
      {
        id: 'm4',
        title: 'Wynajem kajaków i kapoków',
        payer: 'Ty',
        amount: 320,
        splitMethod: 'exact',
        split: 'konkretne kwoty',
      },
      {
        id: 'm5',
        title: 'Kolacja w tawernie nad portem',
        payer: 'Marta',
        amount: 465,
        splitMethod: 'exact',
        split: 'konkretne kwoty',
      },
      {
        id: 'm6',
        title: 'Drewno na ognisko i węgiel',
        payer: 'Kamil',
        amount: 145,
        splitMethod: 'equal',
        split: 'po równo',
      },
      {
        id: 'm7',
        title: 'Lody i kawa na przystani',
        payer: 'Ania',
        amount: 155,
        splitMethod: 'percentage',
        split: 'procentowo',
      },
    ],
    codes: [
      { id: 'reservation', label: 'Numer rezerwacji', value: 'BK-4920-8173', masked: false },
      { id: 'lockbox', label: 'Skrzynka na klucze', value: '7319', masked: true },
      { id: 'gate', label: 'Brama wjazdowa', value: '4829#', masked: true },
      { id: 'door', label: 'Drzwi do domku', value: '1904', masked: true },
      { id: 'wifi', label: 'Wi-Fi (Mazury_5G)', value: 'lato2026!', masked: true },
    ],
  },
  {
    id: 'gdansk-2026',
    shortName: 'Gdańsk',
    title: 'Gdańsk — weekend nad morzem',
    dates: '8–10 maja 2026',
    peopleCount: 3,
    status: 'settlement',
    spent: 1890,
    budget: 2000,
    myBalance: -112.5,
    participants: [
      { id: 'g-p1', name: 'Ty', email: 'ty@splitty.pl', role: 'owner' },
      {
        id: 'g-p2',
        name: 'Ania Nowak',
        email: 'ania@example.com',
        role: 'member',
        avatarUrl: FOX_AVATAR,
      },
      {
        id: 'g-p3',
        name: 'Kamil Zieliński',
        email: 'kamil@example.com',
        role: 'member',
        avatarUrl: BEAR_AVATAR,
      },
    ],
    expenses: [
      {
        id: 'g1',
        title: 'Apartament przy Motławie',
        payer: 'Ania',
        amount: 950,
        splitMethod: 'percentage',
        split: 'procentowo',
      },
      {
        id: 'g2',
        title: 'Kolacja na Długiej',
        payer: 'Kamil',
        amount: 285,
        splitMethod: 'exact',
        split: 'konkretne kwoty',
      },
      {
        id: 'g3',
        title: 'Bilety na kolej i tramwaje',
        payer: 'Ty',
        amount: 185,
        splitMethod: 'equal',
        split: 'po równo',
      },
      {
        id: 'g4',
        title: 'Śniadanie w piekarni rzemieślniczej',
        payer: 'Ania',
        amount: 140,
        splitMethod: 'equal',
        split: 'po równo',
      },
      {
        id: 'g5',
        title: 'Rejs na Westerplatte',
        payer: 'Ty',
        amount: 210,
        splitMethod: 'exact',
        split: 'konkretne kwoty',
      },
      {
        id: 'g6',
        title: 'Parking przy Starym Mieście',
        payer: 'Kamil',
        amount: 120,
        splitMethod: 'percentage',
        split: 'procentowo',
      },
    ],
    codes: [
      { id: 'domofon', label: 'Kod do domofonu', value: '24#881', masked: true },
      { id: 'wifi-gd', label: 'Wi-Fi (Motlawa_Guest)', value: 'gdansk26', masked: true },
      { id: 'parking-gd', label: 'Szlaban parkingowy', value: '9912*', masked: true },
    ],
  },
  {
    id: 'tatry-2026',
    shortName: 'Tatry',
    title: 'Zakopane — długi weekend w górach',
    dates: '20–24 sierpnia 2026',
    peopleCount: 6,
    status: 'active',
    spent: 3420,
    budget: 5200,
    myBalance: 410,
    participants: [
      { id: 't-p1', name: 'Ty', email: 'ty@splitty.pl', role: 'owner' },
      { id: 't-p2', name: 'Piotr Wiśniewski', email: 'piotr@example.com', role: 'member' },
      { id: 't-p3', name: 'Kasia Lewandowska', email: 'kasia@example.com', role: 'member' },
      { id: 't-p4', name: 'Tomek Kamiński', email: 'tomek@example.com', role: 'member' },
      { id: 't-p5', name: 'Ola Wójcik', email: 'ola@example.com', role: 'member' },
      { id: 't-p6', name: 'Michał Dąbrowski', email: 'michal@example.com', role: 'member' },
    ],
    expenses: [
      {
        id: 't1',
        title: 'Willa pod Nosalem (3 noce)',
        payer: 'Ty',
        amount: 2100,
        splitMethod: 'equal',
        split: 'po równo',
      },
      {
        id: 't2',
        title: 'Bilety do TPN i kolejka na Kasprowy',
        payer: 'Piotr',
        amount: 540,
        splitMethod: 'exact',
        split: 'konkretne kwoty',
      },
      {
        id: 't3',
        title: 'Obiad w karczmie po zejściu z Rysów',
        payer: 'Kasia',
        amount: 480,
        splitMethod: 'percentage',
        split: 'procentowo',
      },
      {
        id: 't4',
        title: 'Zakupy spożywcze na śniadania',
        payer: 'Ola',
        amount: 300,
        splitMethod: 'equal',
        split: 'po równo',
      },
    ],
    codes: [
      { id: 't-res', label: 'Numer rezerwacji', value: 'ZAK-2026-8841', masked: false },
      { id: 't-gate', label: 'Kod do bramy', value: '3314#', masked: true },
      { id: 't-wifi', label: 'Wi-Fi (Willa_Nosal)', value: 'Tatry2026!', masked: true },
    ],
  },
  {
    id: 'wroclaw-2025',
    shortName: 'Wrocław',
    title: 'Wrocław — city break',
    dates: '14–16 listopada 2025',
    peopleCount: 4,
    status: 'settled',
    spent: 1640,
    budget: 1800,
    myBalance: 0,
    participants: [
      { id: 'w-p1', name: 'Ty', email: 'ty@splitty.pl', role: 'owner' },
      { id: 'w-p2', name: 'Zosia Mazur', email: 'zosia@example.com', role: 'member' },
      { id: 'w-p3', name: 'Jakub Krawczyk', email: 'jakub@example.com', role: 'member' },
      { id: 'w-p4', name: 'Natalia Król', email: 'natalia@example.com', role: 'member' },
    ],
    expenses: [
      {
        id: 'w1',
        title: 'Hotel w centrum (2 pokoje)',
        payer: 'Zosia',
        amount: 960,
        splitMethod: 'percentage',
        split: 'procentowo',
      },
      {
        id: 'w2',
        title: 'Bilety do Hydropolis i ZOO',
        payer: 'Jakub',
        amount: 320,
        splitMethod: 'equal',
        split: 'po równo',
      },
      {
        id: 'w3',
        title: 'Kolacja na Rynku',
        payer: 'Ty',
        amount: 360,
        splitMethod: 'exact',
        split: 'konkretne kwoty',
      },
    ],
    codes: [{ id: 'w-res', label: 'Kod zameldowania', value: 'WRO-5519', masked: true }],
  },
];

export function getTripStatusMeta(status: TripStatus) {
  switch (status) {
    case 'active':
      return { label: '● Aktywny', color: 'var(--splitty-brand)' };
    case 'settlement':
      return { label: '● Do rozliczenia', color: '#b54708' };
    case 'settled':
      return { label: '● Rozliczony', color: 'var(--splitty-muted)' };
  }
}

export function getSplitMethodLabel(method: SplitMethod) {
  switch (method) {
    case 'equal':
      return 'Po równo';
    case 'exact':
      return 'Konkretne kwoty';
    case 'percentage':
      return 'Procentowo';
  }
}

export function getSplitLabel(method: SplitMethod) {
  switch (method) {
    case 'equal':
      return 'po równo';
    case 'exact':
      return 'konkretne kwoty';
    case 'percentage':
      return 'procentowo';
  }
}

export function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function formatMoney(value: number) {
  return `${value.toLocaleString('pl-PL', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} zł`;
}

export function formatSignedMoney(value: number) {
  const prefix = value > 0 ? '+' : '';
  return `${prefix}${formatMoney(value)}`;
}

export function getBalanceSummary(balance: number) {
  if (balance > 0) {
    return 'Szacowany zwrot po zakończeniu rozliczeń.';
  }
  if (balance < 0) {
    return 'Szacowana dopłata do uregulowania po zakończeniu rozliczeń.';
  }
  return 'Saldo jest wyrównane.';
}
