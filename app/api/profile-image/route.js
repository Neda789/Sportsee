// app/api/profile-image/route.js
export async function GET(req) {
  const token = req.headers.get("authorization");
  const res = await fetch("http://localhost:8000/images/sophie.png", {
    headers: { Authorization: token },
  });
  // Vérification de la réponse
  const buffer = await res.arrayBuffer();
  return new Response(buffer, {
    headers: { "Content-Type": "image/png" },
  });
}
