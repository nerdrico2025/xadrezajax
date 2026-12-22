import capablanca from "@/assets/avatars/capablanca.webp";
import morphy from "@/assets/avatars/morphy.webp";
import petrosian from "@/assets/avatars/petrosian.webp";
import tal from "@/assets/avatars/tal.webp";

export type LegendId = "tal" | "capablanca" | "petrosian" | "morphy";

export interface Legend {
  id: LegendId;
  name: string;
  image: string;
  /** O estilo em poucas palavras. */
  style: string;
  about: string;
  trains: string[];
}

export const LEGENDS: Legend[] = [
  {
    id: "tal",
    name: "Mikhail Tal",
    image: tal,
    style: "Ataque e sacrifícios",
    about: "Campeão mundial em 1960. Entregava peças para abrir caminho até o rei.",
    trains: ["Ver o sacrifício que funciona", "Calcular até o fim", "Atacar o rei"],
  },
  {
    id: "capablanca",
    name: "José Raúl Capablanca",
    image: capablanca,
    style: "Simplicidade e finais",
    about: "Campeão mundial de 1921 a 1927. Trocava peças e vencia no final, sem complicar.",
    trains: ["Jogar finais sem damas", "Ganhar com pouca vantagem", "Achar o plano simples"],
  },
  {
    id: "petrosian",
    name: "Tigran Petrosian",
    image: petrosian,
    style: "Defesa e controle",
    about: "Campeão mundial de 1963 a 1969. Tirava as opções do adversário antes de atacar.",
    trains: ["Achar lances quietos", "Limitar as peças do rival", "Preparar antes de atacar"],
  },
  {
    id: "morphy",
    name: "Paul Morphy",
    image: morphy,
    style: "Desenvolvimento e ataque rápido",
    about: "O melhor do mundo no fim dos anos 1850. Desenvolvia rápido e punia quem demorava.",
    trains: ["Punir o rei no centro", "Dar mate cedo na partida", "Usar todas as peças"],
  },
];

export const legendById = (id: string | null | undefined): Legend | undefined =>
  LEGENDS.find((l) => l.id === id);
