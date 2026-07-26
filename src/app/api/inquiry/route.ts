import { NextResponse } from "next/server";

type InquiryPayload = {
  name: string;
  email: string;
  company: string;
  role: string;
  companySize: string;
  interest: string;
  timeline: string;
  message: string;
};

function isValidPayload(data: unknown): data is InquiryPayload {
  if (typeof data !== "object" || data === null) return false;
  const required = [
    "name",
    "email",
    "company",
    "role",
    "companySize",
    "interest",
    "timeline",
    "message",
  ] as const;
  const record = data as Record<string, unknown>;
  return required.every((key) => typeof record[key] === "string" && record[key].trim().length > 0);
}

export async function POST(request: Request) {
  let data: unknown;

  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!isValidPayload(data)) {
    return NextResponse.json(
      { error: "Please complete all required fields." },
      { status: 422 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 422 },
    );
  }

  console.log("New talent brand inquiry received:", {
    ...data,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
