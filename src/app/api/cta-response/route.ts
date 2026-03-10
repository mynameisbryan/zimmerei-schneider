import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const ctaSchema = z.object({
  businessGoal: z.string(),
  servicePriorities: z.array(z.string()).max(3),
  idealCustomer: z.string(),
  locationFocus: z.string(),
  biggestBottleneck: z.string(),
  timelineUrgency: z.enum(["0-30", "31-90", "90+"]),
  decisionRole: z.string(),
  token: z.string(), // verification token
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = ctaSchema.parse(body);
    // TODO: Forward to DB_Suite prospect_cta_responses via Supabase
    console.log("CTA response:", data);
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ ok: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ ok: false, error: "Internal server error" }, { status: 500 });
  }
}
