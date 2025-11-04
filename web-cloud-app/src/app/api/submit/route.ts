import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Todos os campos são obrigatórios." },
        { status: 400 }
      );
    }

    const submission = await prisma.submission.create({
      data: { name, email, message },
    });

    return NextResponse.json(submission, { status: 201 });
  } catch (error) {
    console.error("Erro ao salvar envio:", error);
    return NextResponse.json(
      { error: "Falha ao processar a solicitação." },
      { status: 500 }
    );
  }
}
