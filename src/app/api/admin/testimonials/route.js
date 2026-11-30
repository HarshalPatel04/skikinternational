
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { verifyAdmin } from "@/lib/supabase/admin";

const getAdminDb = () =>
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

async function checkAdmin() {
    const { authorized } = await verifyAdmin();

    if (!authorized) {
        return null;
    }

    return getAdminDb();
}

// GET — Fetch all testimonials for admin
export async function GET() {
    try {
        const db = await checkAdmin();

        if (!db) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const { data, error } = await db
            .from("testimonials")
            .select("*")
            .order("display_order", { ascending: true })
            .order("created_at", { ascending: false });

        if (error) throw error;

        return NextResponse.json({ testimonials: data });
    } catch (error) {
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        );
    }
}

// POST — Add testimonial
export async function POST(request) {
    try {
        const db = await checkAdmin();

        if (!db) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const body = await request.json();

        const { name, country, image, feedback, display_order } = body;

        if (!name?.trim() || !country?.trim() || !image?.trim() || !feedback?.trim()) {
            return NextResponse.json(
                { error: "Please fill in all required fields." },
                { status: 400 }
            );
        }

        const { data, error } = await db
            .from("testimonials")
            .insert({
                name: name.trim(),
                country: country.trim(),
                image: image.trim(),
                feedback: feedback.trim(),
                display_order: Number(display_order) || 0,
            })
            .select()
            .single();

        if (error) throw error;

        return NextResponse.json({ testimonial: data }, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        );
    }
}

// PATCH — Edit testimonial
export async function PATCH(request) {
    try {
        const db = await checkAdmin();

        if (!db) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const body = await request.json();
        const { id, ...updates } = body;

        if (!id) {
            return NextResponse.json(
                { error: "Testimonial ID is required." },
                { status: 400 }
            );
        }

        const allowedFields = [
            "name",
            "country",
            "image",
            "feedback",
            "display_order",
            "is_active",
        ];

        const cleanUpdates = {};

        for (const field of allowedFields) {
            if (updates[field] !== undefined) {
                cleanUpdates[field] = updates[field];
            }
        }

        if (Object.keys(cleanUpdates).length === 0) {
            return NextResponse.json(
                { error: "No valid fields to update." },
                { status: 400 }
            );
        }

        cleanUpdates.updated_at = new Date().toISOString();

        const { data, error } = await db
            .from("testimonials")
            .update(cleanUpdates)
            .eq("id", id)
            .select()
            .single();

        if (error) throw error;

        return NextResponse.json({ testimonial: data });
    } catch (error) {
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        );
    }
}

// DELETE — Remove testimonial
export async function DELETE(request) {
    try {
        const db = await checkAdmin();

        if (!db) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const { id } = await request.json();

        if (!id) {
            return NextResponse.json(
                { error: "Testimonial ID is required." },
                { status: 400 }
            );
        }

        const { error } = await db
            .from("testimonials")
            .delete()
            .eq("id", id);

        if (error) throw error;

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        );
    }
}
