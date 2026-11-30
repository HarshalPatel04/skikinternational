import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const getPublicDb = () =>
    createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY,
        {
            auth: {
                autoRefreshToken: false,
                persistSession: false,
            },
        }
    );

export async function GET() {
    try {
        const db = getPublicDb();

        const { data, error } = await db
            .from("testimonials")
            .select("id, name, country, image, feedback")
            .eq("is_active", true)
            .order("display_order", { ascending: true })
            .order("created_at", { ascending: false });

        if (error) throw error;

        return NextResponse.json({ testimonials: data });
    } catch (error) {
        console.error("Public testimonials error:", error);

        return NextResponse.json(
            { error: "Unable to load testimonials." },
            { status: 500 }
        );
    }
}