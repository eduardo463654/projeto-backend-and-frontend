
import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.API_URL;

async function handler(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  if (!API_URL) {
    return NextResponse.json(
      { message: "API_URL não configurada." },
      { status: 500 },
    );
  }

  const { path } = await context.params;

  // Remove o prefixo "backend" antes de encaminhar ao NestJS.
  const backendPath =
    path[0] === "backend" ? path.slice(1) : path;

  // Remove barras excedentes do endereço do Render.
  const baseUrl = API_URL.replace(/\/+$/, "");

  // Monta a URL final da API.
  const url = `${baseUrl}/${backendPath.join("/")}${request.nextUrl.search}`;

  const headers = new Headers(request.headers);

  headers.delete("host");
  headers.delete("connection");
  headers.delete("origin");

  try {
    const response = await fetch(url, {
      method: request.method,
      headers,
      body:
        request.method !== "GET" && request.method !== "HEAD"
          ? await request.arrayBuffer()
          : undefined,
      redirect: "manual",
      cache: "no-store",
    });

    const responseHeaders = new Headers(response.headers);

    responseHeaders.delete("content-encoding");
    responseHeaders.delete("content-length");
    responseHeaders.delete("transfer-encoding");

    return new NextResponse(response.body, {
      status: response.status,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("Erro ao conectar com o backend:", error);

    return NextResponse.json(
      { message: "Não foi possível conectar ao servidor da API." },
      { status: 502 },
    );
  }
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
