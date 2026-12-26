import { NextRequest, NextResponse } from "next/server";

const HOST = "cars-by-api-ninjas.p.rapidapi.com";
const PARAMS = ["make", "year", "model", "limit", "fuel_type"];

// Runs on the server, so the API key never reaches the browser.
export async function GET(request: NextRequest) {
  const key = process.env.RAPIDAPI_KEY;
  if (!key) {
    return NextResponse.json({ error: "RAPIDAPI_KEY is not set" }, { status: 500 });
  }

  const query = new URLSearchParams();
  for (const name of PARAMS) {
    query.set(name, request.nextUrl.searchParams.get(name) ?? "");
  }

  try {
    const response = await fetch(`https://${HOST}/v1/cars?${query}`, {
      headers: { "X-RapidAPI-Key": key, "X-RapidAPI-Host": HOST },
      cache: "no-store",
    });
    return NextResponse.json(await response.json(), { status: response.status });
  } catch {
    return NextResponse.json({ error: "Could not load cars" }, { status: 502 });
  }
}
