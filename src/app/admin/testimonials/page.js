
"use client";

import { useCallback, useEffect, useState } from "react";
import {
    Plus,
    Pencil,
    Trash2,
    X,
    Upload,
    MessageSquareQuote,
    Loader2,
    Image as ImageIcon,
    Eye,
    EyeOff,
    Save,
    GripVertical,
} from "lucide-react";

const emptyForm = {
    name: "",
    country: "",
    image: "",
    feedback: "",
    display_order: 0,
    is_active: true,
};

export default function TestimonialsAdminPage() {
    const [testimonials, setTestimonials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [preview, setPreview] = useState("");
    const [error, setError] = useState("");

    const loadTestimonials = useCallback(async () => {
        try {
            setLoading(true);

            const response = await fetch("/api/admin/testimonials");
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Unable to load testimonials.");
            }

            setTestimonials(result.testimonials || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadTestimonials();
    }, [loadTestimonials]);

    const updateField = (field, value) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));
    };

    const openAddModal = () => {
        setEditingId(null);
        setForm({
            ...emptyForm,
            display_order: testimonials.length,
        });
        setPreview("");
        setError("");
        setModalOpen(true);
    };

    const openEditModal = (item) => {
        setEditingId(item.id);
        setForm({
            name: item.name || "",
            country: item.country || "",
            image: item.image || "",
            feedback: item.feedback || "",
            display_order: item.display_order ?? 0,
            is_active: item.is_active ?? true,
        });
        setPreview(item.image || "");
        setError("");
        setModalOpen(true);
    };

    const uploadImage = async (file) => {
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Please select a valid image.");
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            setError("Image must be smaller than 10 MB.");
            return;
        }

        try {
            setUploading(true);
            setError("");

            const formData = new FormData();
            formData.append("file", file);

            const response = await fetch(
                "/api/admin/testimonials/upload",
                {
                    method: "POST",
                    body: formData,
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Image upload failed.");
            }

            updateField("image", result.image);
            setPreview(result.image);
        } catch (err) {
            setError(err.message);
        } finally {
            setUploading(false);
        }
    };

    const saveTestimonial = async (event) => {
        event.preventDefault();

        if (!form.name.trim() || !form.country.trim() ||
            !form.image.trim() || !form.feedback.trim()) {
            setError("Please complete all fields and upload an image.");
            return;
        }

        try {
            setSaving(true);
            setError("");

            const response = await fetch("/api/admin/testimonials", {
                method: editingId ? "PATCH" : "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(
                    editingId
                        ? { id: editingId, ...form }
                        : form
                ),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Unable to save testimonial.");
            }

            setModalOpen(false);
            await loadTestimonials();
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    const toggleStatus = async (item) => {
        try {
            const response = await fetch("/api/admin/testimonials", {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: item.id,
                    is_active: !item.is_active,
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Unable to update status.");
            }

            await loadTestimonials();
        } catch (err) {
            alert(err.message);
        }
    };

    const deleteTestimonial = async (item) => {
        const confirmed = window.confirm(
            `Delete testimonial from ${item.name}? This cannot be undone.`
        );

        if (!confirmed) return;

        try {
            const response = await fetch("/api/admin/testimonials", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ id: item.id }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Unable to delete testimonial.");
            }

            await loadTestimonials();
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <main className="min-h-screen bg-[#f5f6f8] p-4 sm:p-7 lg:p-9">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#86C33C]">
                            <MessageSquareQuote size={17} />
                            CONTENT MANAGEMENT
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight text-[#0B1D36]">
                            Testimonials
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            Manage student experiences displayed on your website.
                        </p>
                    </div>

                    <button
                        onClick={openAddModal}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#0B1D36] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#18385e]"
                    >
                        <Plus size={18} />
                        Add Testimonial
                    </button>
                </div>

                {/* Summary */}
                <div className="mb-7 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <p className="text-sm text-slate-500">Total testimonials</p>
                        <p className="mt-2 text-3xl font-bold text-[#0B1D36]">
                            {testimonials.length}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <p className="text-sm text-slate-500">Active</p>
                        <p className="mt-2 text-3xl font-bold text-green-600">
                            {testimonials.filter((item) => item.is_active).length}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <p className="text-sm text-slate-500">Hidden</p>
                        <p className="mt-2 text-3xl font-bold text-slate-500">
                            {testimonials.filter((item) => !item.is_active).length}
                        </p>
                    </div>
                </div>

                {/* List */}
                {loading ? (
                    <div className="flex justify-center rounded-2xl border border-slate-200 bg-white py-20">
                        <Loader2 className="animate-spin text-[#86C33C]" size={30} />
                    </div>
                ) : testimonials.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-20 text-center">
                        <MessageSquareQuote className="mx-auto mb-4 text-slate-300" size={40} />
                        <h3 className="text-lg font-bold text-[#0B1D36]">
                            No testimonials yet
                        </h3>
                        <p className="mt-2 text-sm text-slate-500">
                            Add your first student testimonial.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {testimonials.map((item) => (
                            <article
                                key={item.id}
                                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                            >
                                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
                                    <span className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                                        <GripVertical size={15} />
                                        Order: {item.display_order}
                                    </span>

                                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${item.is_active
                                            ? "bg-green-50 text-green-700"
                                            : "bg-slate-100 text-slate-500"
                                        }`}>
                                        {item.is_active ? "Active" : "Hidden"}
                                    </span>
                                </div>

                                <div className="p-5">
                                    <div className="flex items-center gap-4">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-16 w-16 rounded-full border-2 border-slate-100 object-cover"
                                        />

                                        <div className="min-w-0">
                                            <h3 className="truncate font-bold text-[#0B1D36]">
                                                {item.name}
                                            </h3>
                                            <p className="mt-1 text-sm text-slate-500">
                                                {item.country}
                                            </p>
                                        </div>
                                    </div>

                                    <p className="mt-5 min-h-24 text-sm leading-7 text-slate-600">
                                        “{item.feedback}”
                                    </p>

                                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                                        <button
                                            onClick={() => toggleStatus(item)}
                                            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-[#0B1D36]"
                                        >
                                            {item.is_active ? (
                                                <><EyeOff size={16} /> Hide</>
                                            ) : (
                                                <><Eye size={16} /> Activate</>
                                            )}
                                        </button>

                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => openEditModal(item)}
                                                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
                                                aria-label="Edit testimonial"
                                            >
                                                <Pencil size={16} />
                                            </button>

                                            <button
                                                onClick={() => deleteTestimonial(item)}
                                                className="rounded-lg border border-red-100 p-2 text-red-500 hover:bg-red-50"
                                                aria-label="Delete testimonial"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {/* Modal */}
                {modalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#07182F]/65 p-4">
                        <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
                            <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
                                <div>
                                    <h2 className="text-xl font-bold text-[#0B1D36]">
                                        {editingId ? "Edit Testimonial" : "Add Testimonial"}
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Enter the student's details below.
                                    </p>
                                </div>

                                <button
                                    onClick={() => setModalOpen(false)}
                                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={saveTestimonial} className="space-y-5 p-5 sm:p-6">

                                {/* Image */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-[#0B1D36]">
                                        Student photo *
                                    </label>

                                    <div className="flex flex-wrap items-center gap-4">
                                        <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50">
                                            {preview ? (
                                                <img
                                                    src={preview}
                                                    alt="Student preview"
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <ImageIcon className="text-slate-300" size={30} />
                                            )}
                                        </div>

                                        <label className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-[#0B1D36] hover:bg-slate-50 ${uploading ? "pointer-events-none opacity-50" : ""
                                            }`}>
                                            {uploading ? (
                                                <Loader2 size={17} className="animate-spin" />
                                            ) : (
                                                <Upload size={17} />
                                            )}
                                            {uploading ? "Uploading..." : "Upload image"}

                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                disabled={uploading}
                                                onChange={(event) => uploadImage(event.target.files?.[0])}
                                            />
                                        </label>
                                    </div>
                                </div>

                                {/* Name and country */}
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-[#0B1D36]">
                                            Student name *
                                        </label>
                                        <input
                                            value={form.name}
                                            onChange={(e) => updateField("name", e.target.value)}
                                            placeholder="Enter student name"
                                            maxLength={150}
                                            required
                                            className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-[#86C33C]"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-[#0B1D36]">
                                            Country *
                                        </label>
                                        <input
                                            value={form.country}
                                            onChange={(e) => updateField("country", e.target.value)}
                                            placeholder="e.g. Canada"
                                            maxLength={100}
                                            required
                                            className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-[#86C33C]"
                                        />
                                    </div>
                                </div>

                                {/* Feedback */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-[#0B1D36]">
                                        Student feedback *
                                    </label>
                                    <textarea
                                        value={form.feedback}
                                        onChange={(e) => updateField("feedback", e.target.value)}
                                        placeholder="Enter the student's experience..."
                                        rows={5}
                                        maxLength={2000}
                                        required
                                        className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-[#86C33C]"
                                    />
                                    <p className="mt-1 text-right text-xs text-slate-400">
                                        {form.feedback.length}/2000
                                    </p>
                                </div>

                                {/* Order and visibility */}
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-[#0B1D36]">
                                            Display order
                                        </label>
                                        <input
                                            type="number"
                                            value={form.display_order}
                                            onChange={(e) => updateField("display_order", Number(e.target.value))}
                                            className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-[#86C33C]"
                                        />
                                    </div>

                                    <label className="flex cursor-pointer items-center gap-3 self-end rounded-lg border border-slate-200 px-4 py-3">
                                        <input
                                            type="checkbox"
                                            checked={form.is_active}
                                            onChange={(e) => updateField("is_active", e.target.checked)}
                                            className="h-4 w-4 accent-[#86C33C]"
                                        />
                                        <span className="text-sm font-semibold text-[#0B1D36]">
                                            Show on website
                                        </span>
                                    </label>
                                </div>

                                {error && (
                                    <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                                        {error}
                                    </p>
                                )}

                                <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                                    <button
                                        type="button"
                                        onClick={() => setModalOpen(false)}
                                        className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={saving || uploading}
                                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1D36] px-6 py-3 text-sm font-bold text-white hover:bg-[#18385e] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {saving ? (
                                            <Loader2 size={17} className="animate-spin" />
                                        ) : (
                                            <Save size={17} />
                                        )}
                                        {saving ? "Saving..." : editingId ? "Save Changes" : "Add Testimonial"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}
