import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_PATH = path.join(process.cwd(), "src/data/resume.json");

export async function GET() {
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  return NextResponse.json(JSON.parse(raw));
}

export async function PUT(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      { error: "로컬 개발 환경에서만 수정할 수 있습니다." },
      { status: 403 }
    );
  }
  const body = await request.json();
  fs.writeFileSync(DATA_PATH, JSON.stringify(body, null, 2), "utf-8");
  return NextResponse.json({ ok: true });
}
