import { NextResponse } from "next/server";
import { mockUsers } from "../../../data/mockData";

export async function POST(req) {
  try {
    const { message, userId } = await req.json();

    if (!message || message.length > 500) {
      return NextResponse.json({ error: "Message invalide" }, { status: 400 });
    }

    let content;
    const lowerMessage = message.toLowerCase();

    // Si MISTRAL_API_KEY est défini → utilise l'API Mistral
    if (process.env.MISTRAL_API_KEY) {
      try {
        // Prompt de base pour le coach IA
        let systemPrompt = `
Tu es un coach sportif professionnel intégré dans l'application SportSee.
Tu aides les utilisateurs à améliorer leurs performances, leur nutrition et leur récupération.
Tu réponds de manière claire, motivante et structurée.
`;

        const isProgramRequest =
          lowerMessage.includes("programme") ||
          lowerMessage.includes("planning");

        if (isProgramRequest) {
          systemPrompt += `
Si l'utilisateur demande un programme, réponds UNIQUEMENT en JSON
avec cette structure:

{
  "semaines": [
    {
      "numero": 1,
      "exercices": [
        {
          "jour": "Lundi",
          "nom": "Exercice",
          "description": "détails",
          "duree": 30
        }
      ]
    }
  ]
}

Ne mets aucun texte avant ou après le JSON.
`;
        }

        // Appel à l'API Mistral
        const body = {
          model: "mistral-small-latest",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: message },
          ],
        };

        if (isProgramRequest) {
          body.response_format = { type: "json_object" };
        }

        const response = await fetch(
          "https://api.mistral.ai/v1/chat/completions",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${process.env.MISTRAL_API_KEY}`,
            },
            body: JSON.stringify(body),
          },
        );

        if (!response.ok) {
          throw new Error("Erreur API Mistral");
        }

        const data = await response.json();
        content = data?.choices?.[0]?.message?.content || "Pas de réponse IA.";

        // Nettoie les éléments Markdown pour une réponse plus lisible
        content = cleanMarkdown(content);
      } catch (apiError) {
        console.error("Erreur API Mistral:", apiError);
        content = fallbackCoach(message, userId);
      }
    } else {
      // Sinon, utilise le coach de secours
      content = fallbackCoach(message, userId);
    }

    return NextResponse.json({ message: content });
  } catch (error) {
    console.error("Erreur serveur IA:", error);
    return NextResponse.json({ error: "Erreur serveur IA" }, { status: 500 });
  }
}

// Fonction pour nettoyer les éléments Markdown du texte
function cleanMarkdown(text) {
  return text
    .replace(/\*\*/g, "")
    .replace(/\*/g, "")
    .replace(/#+\s/g, "")
    .trim();
}

// Coach de secours simple basé sur des règles
function fallbackCoach(message, userId) {
  const user = mockUsers.find((u) => u.id === userId) || mockUsers[0];

  if (message.toLowerCase().includes("nutrition")) {
    return `Pour ${user.userInfos.firstName}, il est conseillé de manger des glucides 3h avant la course et de s'hydrater régulièrement.`;
  } else if (
    message.toLowerCase().includes("douleur") ||
    message.toLowerCase().includes("blessure")
  ) {
    return `Attention ${user.userInfos.firstName}, reposez-vous et consultez un médecin si la douleur persiste.`;
  } else if (message.toLowerCase().includes("objectif")) {
    return `Avec vos performances actuelles, un objectif réaliste est de courir votre distance en respectant un rythme progressif.`;
  } else {
    return `Je suis votre coach IA SportSee, je peux vous conseiller sur la course à pied, la nutrition et la récupération.`;
  }
}
