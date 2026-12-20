export async function POST() {
  return Response.json(
    {
      ok: false,
      message: "Запись временно недоступна.",
    },
    { status: 503 },
  );
}
