import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET() {
  try {
    const supabase = await createClient()

    const { data: feedback, error } = await supabase
      .from("feedback")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching feedback:", error)
      return NextResponse.json({ error: "Failed to fetch feedback" }, { status: 500 })
    }

    return NextResponse.json({ feedback })
  } catch (error) {
    console.error("Error in GET /api/feedback:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, message, rating } = await request.json()

    if (!name || !message || !rating || rating < 1 || rating > 5) {
      return NextResponse.json({ error: "Invalid input data" }, { status: 400 })
    }

    const supabase = await createClient()

    const { data: feedback, error } = await supabase
      .from("feedback")
      .insert([{ name, message, rating }])
      .select()
      .single()

    if (error) {
      console.error("Error inserting feedback:", error)
      return NextResponse.json({ error: "Failed to submit feedback" }, { status: 500 })
    }

    return NextResponse.json({ feedback })
  } catch (error) {
    console.error("Error in POST /api/feedback:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
