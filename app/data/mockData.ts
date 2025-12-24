export interface Adventure {
  id: string;
  title: string;
  location: string;
  duration: string;
  difficulty: string;
  price: string;
  image: string;
}

export const adventures: Adventure[] = [
  {
    id: "1",
    title: "Planina Tara - Vikend avantura",
    location: "Tara, Srbija",
    duration: "2 dana",
    difficulty: "Srednje",
    price: "12.500 RSD",
    image: "/adventure-1.jpg",
  },
  {
    id: "2",
    title: "Kopaonik - Zimska magija",
    location: "Kopaonik, Srbija",
    duration: "3 dana",
    difficulty: "Lako",
    price: "15.000 RSD",
    image: "/adventure-2.jpg",
  },
  {
    id: "3",
    title: "Đerdap - Kanjon Dunava",
    location: "Đerdap, Srbija",
    duration: "1 dan",
    difficulty: "Lako",
    price: "8.500 RSD",
    image: "/adventure-3.jpg",
  },
  {
    id: "4",
    title: "Stara Planina - Vrhom Balkana",
    location: "Stara Planina, Srbija",
    duration: "4 dana",
    difficulty: "Teško",
    price: "18.000 RSD",
    image: "/adventure-4.jpg",
  },
  {
    id: "5",
    title: "Fruška Gora - Priroda i istorija",
    location: "Fruška Gora, Srbija",
    duration: "1 dan",
    difficulty: "Lako",
    price: "6.500 RSD",
    image: "/adventure-5.jpg",
  },
  {
    id: "6",
    title: "Zlatibor - Planinarski izazov",
    location: "Zlatibor, Srbija",
    duration: "2 dana",
    difficulty: "Srednje",
    price: "11.000 RSD",
    image: "/adventure-6.jpg",
  },
];

export interface Benefit {
  icon: string;
  title: string;
  description: string;
}

export const benefits: Benefit[] = [
  {
    icon: "shield",
    title: "Sigurnost na prvom mestu",
    description:
      "Naši vodiči su sertifikovani i iskusni. Koristimo najkvalitetniju opremu i pratimo sve sigurnosne protokole.",
  },
  {
    icon: "star",
    title: "Autentična iskustva",
    description:
      "Otkrijte skrivene dragulje prirode sa lokalnim vodičima koji poznaju svaki put i svaki kutak.",
  },
  {
    icon: "heart",
    title: "Strast prema prirodi",
    description:
      "Svaka tura je pažljivo planirana da vam pruži nezaboravno iskustvo i povezanost sa prirodom.",
  },
];


