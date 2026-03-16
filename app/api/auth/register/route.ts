import { NextResponse } from "next/server";
import { register } from "@/services/authService";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { name?: string; email?: string; password?: string };

    if (!body.name || !body.email || !body.password) {
      return NextResponse.json({ message: "Nama, email, dan password wajib diisi" }, { status: 400 });
    }

    const user = await register({
      name: body.name,
      email: body.email,
      password: body.password,
    });

    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Terjadi kesalahan saat register";
    return NextResponse.json({ message }, { status: 400 });
  }
}
