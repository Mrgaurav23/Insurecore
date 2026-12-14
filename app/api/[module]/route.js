import { getCollection, createRecord } from "@/lib/store";

export async function GET(_request, { params }) {
  const data = getCollection(params.module);
  if (!data) return Response.json({ error: "Unknown module" }, { status: 404 });
  return Response.json(data);
}

export async function POST(request, { params }) {
  const payload = await request.json().catch(() => null);
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return Response.json({ error: "A valid JSON object is required." }, { status: 400 });
  }
  const created = createRecord(params.module, payload);
  if (!created) return Response.json({ error: "Unknown module" }, { status: 404 });
  if (created.error) return Response.json({ error: created.error }, { status: 409 });
  return Response.json(created, { status: 201 });
}
