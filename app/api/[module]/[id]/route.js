import { getCollection, updateRecord, deleteRecord } from "@/lib/store";

export async function GET(_request, { params }) {
  const collection = getCollection(params.module);
  if (!collection) return Response.json({ error: "Unknown module" }, { status: 404 });
  const record = collection.find(item => item.id === params.id);
  return record ? Response.json(record) : Response.json({ error: "Record not found" }, { status: 404 });
}

export async function PUT(request, { params }) {
  const payload = await request.json().catch(() => null);
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return Response.json({ error: "A valid JSON object is required." }, { status: 400 });
  }
  const updated = updateRecord(params.module, params.id, payload);
  if (updated === null) return Response.json({ error: "Unknown module" }, { status: 404 });
  if (updated === undefined) return Response.json({ error: "Record not found" }, { status: 404 });
  return Response.json(updated);
}

export async function DELETE(_request, { params }) {
  const removed = deleteRecord(params.module, params.id);
  if (removed === null) return Response.json({ error: "Unknown module" }, { status: 404 });
  if (removed === undefined) return Response.json({ error: "Record not found" }, { status: 404 });
  return Response.json({ success: true, record: removed });
}
