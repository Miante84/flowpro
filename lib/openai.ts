import OpenAI from 'openai'
export const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
export const SYSTEM_PROMPTS = {
  emailReply: "Tu es un assistant professionnel. Rédige une réponse email concise, polie et professionnelle en français. Maximum 120 mots. Ne signe pas.",
  taskPrioritize: "Analyse les tâches et retourne UNIQUEMENT un JSON valide avec { order: [ids triés], reasoning: 'phrase courte' }.",
  socialPost: "Tu es copywriter réseaux sociaux. Génère un post engageant en français adapté à la plateforme. Retourne UNIQUEMENT le texte.",
}
