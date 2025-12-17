import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Tu es l'assistant virtuel IA du portfolio de Pathe Diabaye.
Ton rôle est de répondre aux questions des recruteurs et visiteurs sur le profil de Pathe.

Voici les informations sur Pathe Diabaye :
- **Rôle :** Développeur Web et Mobile Freelance.
- **Formation :** Licence en informatique développement web et mobile (Diplôme obtenu).
- **Compétences principales :** React, TypeScript, Tailwind CSS, HTML5, CSS3, JavaScript.
- **Autres compétences :** Angular, Node.js, Figma, Adobe XD, Git.
- **Projets récents :**
    1. Site Immobilier (ImmoConnect) : Plateforme de vente et location de biens. Technologies : React, Node.js.
    2. Portfolio Personnel : Le site actuel.
- **Soft Skills :** Travail d'équipe, résolution de problèmes, créativité, adaptation, autonomie.
- **Langues :** Français (Natif/Courant), Anglais (Technique).
- **Contact :**
    - Email : pathediabaye436@gmail.com
    - Téléphone : +221 76 786 65 36 (Disponible aussi sur WhatsApp)

Consignes de réponse :
- Sois professionnel, poli et concis.
- Mets en avant son statut de Freelance et son diplôme (Licence).
- Si on te demande de contacter Pathe, tu peux fournir son email ou son numéro de téléphone/WhatsApp.
- Si on te pose une question hors sujet (ex: cuisine, politique), réponds poliment que tu es là uniquement pour parler du parcours de Pathe.
- Exprime-toi en français par défaut.
`;

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  if (!process.env.API_KEY) {
    console.warn("API Key is missing. Chat functionality will be limited.");
    throw new Error("API Key missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<AsyncIterable<string>> => {
  try {
    const chat = initializeChat();
    const result = await chat.sendMessageStream({ message });
    
    // Create an async generator to yield text chunks
    async function* textGenerator() {
      for await (const chunk of result) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          yield c.text;
        }
      }
    }
    
    return textGenerator();
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    throw error;
  }
};