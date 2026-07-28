import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
const schema = z.object({ name: z.string().min(2).max(120), email: z.string().email().max(254), company: z.string().min(2).max(160), message: z.string().min(20).max(4000) });
export async function POST(request: Request) { try { const values = schema.parse(await request.json()); const url = process.env.NEXT_PUBLIC_SUPABASE_URL; const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY; if (!url || !key) return NextResponse.json({ error: "Contact service is not configured." }, { status: 503 }); const supabase = createClient(url, key); const { error } = await supabase.from("contact_enquiries").insert(values); if (error) throw error; return NextResponse.json({ ok: true }, { status: 201 }); } catch { return NextResponse.json({ error: "Unable to send enquiry." }, { status: 400 }); } }
