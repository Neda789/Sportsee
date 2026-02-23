import { NextResponse } from "next/server";
import { mockUsers } from "../../../data/mockData";

// app/api/user/route.js
export async function GET() {
  try {
    // Dans une vraie application, vous récupéreriez l'utilisateur à partir de la session ou d'une base de données
    const user = mockUsers[0];

    // Simule un délai pour imiter une requête réelle

    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json(
      { error: "Impossible de récupérer l'utilisateur" },
      { status: 500 },
    );
  }
}
