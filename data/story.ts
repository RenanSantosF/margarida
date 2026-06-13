export interface StoryScreen {
  id: number;
  title?: string;
  text: string;
  subtext?: string;
  theme: "daisies" | "stars" | "hearts" | "petals" | "lights" | "particles" | "warm" | "cosmic" | "garden";
  textAnimation: "typewriter" | "fade" | "slide-up" | "zoom" | "stagger" | "reveal";
  emoji?: string;
}

export const storyScreens: StoryScreen[] = [
  {
    id: 1,
    title: "Uma mensagem especial...",
    text: "Achou que os presentes seriam apenas uma meia e algumas flores?",
    subtext: "Se enganou, garotinha! 😄",
    theme: "daisies",
    textAnimation: "typewriter",
    emoji: "🌼",
  },
  {
    id: 2,
    text: "Desde o momento em que te conheci, eu já tinha a sensação de que nos daríamos bem.",
    subtext: "Você foi uma daquelas pessoas que, logo na primeira conversa, transmitiu algo diferente.",
    theme: "warm",
    textAnimation: "slide-up",
    emoji: "✨",
  },
  {
    id: 3,
    text: "Era fácil falar com você, era fácil sorrir ao seu lado, e cada vez que a gente conversava eu tinha mais certeza de que queria continuar te conhecendo.",
    theme: "garden",
    textAnimation: "fade",
    emoji: "🌸",
  },
  {
    id: 4,
    text: "Mas, sendo sincero, eu não imaginava que nos daríamos tão bem assim.",
    subtext: "O que eu não sabia era que me apaixonaria tão profundamente, de uma forma tão intensa e verdadeira.",
    theme: "stars",
    textAnimation: "zoom",
    emoji: "💫",
  },
  {
    id: 5,
    text: "Não imaginava que você se tornaria alguém tão importante para mim, alguém que faz parte dos meus pensamentos durante o dia, dos meus planos para o futuro e dos momentos mais felizes que vivi nos últimos tempos.",
    theme: "cosmic",
    textAnimation: "stagger",
    emoji: "🌙",
  },
  {
    id: 6,
    text: "Com você, aprendi que amar não é apenas admirar as qualidades de alguém. Amar também é aceitar os defeitos, as manias, as diferenças.",
    subtext: "Afinal, eu cheguei ao ponto de amar até seus defeitos... como o fato de você ser palmeirense. Isso realmente prova que meu amor é grande! 😂",
    theme: "hearts",
    textAnimation: "reveal",
    emoji: "💚",
  },
  {
    id: 7,
    text: "Quero te agradecer por tudo o que vivemos até aqui. Por cada conversa que parecia durar poucos minutos, mas na verdade passava horas.",
    subtext: "Por cada risada compartilhada, por cada momento de carinho, por cada mensagem que alegrou meus dias.",
    theme: "lights",
    textAnimation: "slide-up",
    emoji: "🙏",
  },
  {
    id: 8,
    text: "Você trouxe mais leveza para a minha vida. Tornou dias comuns em dias especiais e transformou pequenos momentos em lembranças que eu guardo com muito carinho.",
    theme: "petals",
    textAnimation: "fade",
    emoji: "🌼",
  },
  {
    id: 9,
    text: "Você me faz feliz de um jeito que eu nem sabia que era possível.",
    subtext: "E, olhando para tudo o que construímos até aqui, eu tenho certeza de que quero continuar escrevendo essa história com você.",
    theme: "garden",
    textAnimation: "zoom",
    emoji: "❤️",
  },
  {
    id: 10,
    text: "Obrigado por tudo. Obrigado por tanto.",
    subtext: "Então, depois de tudo isso, só me resta fazer a pergunta mais importante...",
    theme: "daisies",
    textAnimation: "typewriter",
    emoji: "🌼❤️",
  },
];

export const noButtonPhrases = [
  "Tem certeza? 😅",
  "Essa opção parece suspeita 🤔",
  "Tenta o outro botão 😏",
  "Você clicou errado 😂",
  "Eita, esse botão não funciona 😆",
  "Não é por aqui... 🙈",
  "Esse botão é decoração 🌼",
  "Quase! Tenta o verde 💚",
  "Hmm, botão com defeito 🔧",
  "Ele não quer ser clicado 😹",
];

export const celebrationMessages = [
  "Você acabou de me fazer a pessoa mais feliz do mundo ❤️",
  "Agora oficialmente somos namorados.",
  "Eu te amo, Maria Margarida 🌼❤️",
];
