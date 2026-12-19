import { db } from "@/db";
import { appointments } from "@/db/schema";
import { parseAppointment } from "@/lib/appointment";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, message: "Некорректный формат данных." },
      { status: 400 },
    );
  }

  const { data, errors } = parseAppointment(body);

  if (!data) {
    return Response.json(
      { ok: false, message: "Проверьте заполнение формы.", errors },
      { status: 422 },
    );
  }

  try {
    const [record] = await db
      .insert(appointments)
      .values({
        name: data.name,
        phone: data.phone,
        service: data.service,
        preferredDate: data.date,
        preferredTime: data.time,
      })
      .returning({ id: appointments.id });

    return Response.json(
      {
        ok: true,
        id: record.id,
        message: "Заявка принята. Администратор свяжется с вами для подтверждения.",
      },
      { status: 201 },
    );
  } catch {
    return Response.json(
      {
        ok: false,
        message: "Не удалось сохранить заявку. Попробуйте позже или позвоните нам.",
      },
      { status: 500 },
    );
  }
}
