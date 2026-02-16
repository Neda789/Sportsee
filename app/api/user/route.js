import { NextResponse } from "next/server";
import { mockUsers } from "../../../data/mockData";
// app/api/user/route.js
export async function GET() {
  try {
    // Simuler la récupération de l'utilisateur (ici, on prend le premier utilisateur du mock)
    const user = mockUsers[0];
    // Simuler un délai pour l'appel API
    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json(
      { error: "Impossible de récupérer l'utilisateur" },
      { status: 500 },s
    );
  }
}
