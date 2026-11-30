
import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { verifyAdmin } from "@/lib/supabase/admin";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request) {
    try {
        const { authorized } = await verifyAdmin();

        if (!authorized) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const formData = await request.formData();
        const file = formData.get("file");

        if (!file || typeof file === "string") {
            return NextResponse.json(
                { error: "Please select an image." },
                { status: 400 }
            );
        }

        if (!file.type.startsWith("image/")) {
            return NextResponse.json(
                { error: "Only image files are allowed." },
                { status: 400 }
            );
        }

        if (file.size > 10 * 1024 * 1024) {
            return NextResponse.json(
                { error: "Image size must be below 10 MB." },
                { status: 400 }
            );
        }

        const buffer = Buffer.from(await file.arrayBuffer());

        const result = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                {
                    folder: "skik-international/testimonials",
                    resource_type: "image",
                },
                (error, uploadedImage) => {
                    if (error) reject(error);
                    else resolve(uploadedImage);
                }
            );

            stream.end(buffer);
        });

        return NextResponse.json({
            success: true,
            image: result.secure_url,
        });
    } catch (error) {
        console.error("Testimonial image upload error:", error);

        return NextResponse.json(
            { error: "Image upload failed. Please try again." },
            { status: 500 }
        );
    }
}
