import { PackageData, SectionContent } from './types';

// Images matching the user's description.
// Note: In a real deployment, these would be local assets.
export const IMAGES = {
  ART: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop", // Luxury Hotel/Art vibe
  WELLNESS: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop", // Spa vibe
  ADVENTURE: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2068&auto=format&fit=crop", // Safari/Elephant vibe
  HERO: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=2144&auto=format&fit=crop", // Landscape
  WINE: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=2070&auto=format&fit=crop" // Vineyard
};

export const CONTACT_NUMBER = "5511918828355"; // Updated to specific requested number

export const INTRO_CONTENT: SectionContent = {
  title: "Sabores & Aromas",
  text: "A África do Sul é um paraíso para os amantes de boa gastronomia e enocultura. Berço de uvas mundialmente apreciadas, a produção de vinhos na África do Sul é um dos maiores destaques para o turismo local. Oferecemos passeios e visitas às vinícolas do Cabo, ou surpreenda-se com uma experiência de produção do próprio rótulo de vinho."
};

export const PACKAGES: PackageData[] = [
  {
    id: "art-architecture",
    title: "ENTUSIASTA DA ARTE E ARQUITETURA",
    subtitle: "Luxo e Cultura",
    description: "Com uma coleção de hotéis de luxo, a África do Sul exibe diferentes conceitos de arquitetura em suas propriedades. Algumas delas guardam em seu interior uma curadoria de obras de arte dignas de uma exposição.",
    details: ["Hotéis Design", "Curadoria Artística Exclusiva", "Tours de Arquitetura Urbana", "Jantares em Galerias Privadas"],
    image: IMAGES.ART,
    imageAlt: "Interior luxuoso com obras de arte"
  },
  {
    id: "wellness",
    title: "FOCADOS EM BEM-ESTAR",
    subtitle: "Corpo e Mente",
    description: "Nem só de aventura e emoção se vive na África do Sul, mas também de paz e relaxamento. O país abriga alguns dos mais renomados SPAs, com tratamentos rejuvenescedores de última geração.",
    details: ["SPAs Premiados Mundialmente", "Retiros de Yoga na Savana", "Tratamentos com Ingredientes Locais", "Desintoxicação Digital"],
    image: IMAGES.WELLNESS,
    imageAlt: "Casal relaxando em um spa com vista para a natureza"
  },
  {
    id: "adventure",
    title: "AVENTUREIROS",
    subtitle: "Safari e Adrenalina",
    description: "A África do Sul oferece doses altas de emoção nos safáris fotográficos em reservas adjacentes ao Parque Nacional Kruger. Para os clientes mais aventureiros, existe ainda a opção de safáris a pé e de balão, sem mencionar a icônica experiência de SLEEP OUT - exclusiva para os mais corajosos.",
    details: ["Big 5 Safari no Kruger", "Safari a Pé e de Balão", "Experiência Sleep Out", "Guias Especializados"],
    image: IMAGES.ADVENTURE,
    imageAlt: "Elefantes em safári na África do Sul"
  }
];