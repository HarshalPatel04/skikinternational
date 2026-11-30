"use client";

import { useEffect, useState } from "react";

export default function Testimonials() {
    const [testimonials, setTestimonials] = useState([]);
    const [active, setActive] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTestimonials = async () => {
            try {
                const response = await fetch("/api/testimonials");
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || "Failed to load testimonials");
                }

                setTestimonials(data.testimonials || []);
                setActive(0);
            } catch (error) {
                console.error("Testimonials fetch error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTestimonials();
    }, []);

    useEffect(() => {
        if (testimonials.length <= 1) return;

        const interval = setInterval(() => {
            setActive((prev) => (prev + 1) % testimonials.length);
        }, 4000);

        return () => clearInterval(interval);
    }, [testimonials.length]);

    if (loading || testimonials.length === 0) {
        return null;
    }

    const current = testimonials[active];

    return (
        <section className="testimonials-section">
            <div className="testimonials-overlay" />

            <div className="testimonials-content">
                <div className="testimonials-heading">
                    <span />
                    <h2>What Our Students Say</h2>
                    <p>Real experiences. Real journeys. Real success.</p>
                </div>

                <div key={current.id} className="testimonial-card">
                    <img
                        src={current.image}
                        alt={current.name}
                        className="testimonial-avatar"
                    />

                    <h3>{current.name}</h3>

                    <p className="testimonial-university">
                        {current.country}
                    </p>

                    <blockquote>
                        “{current.feedback}”
                    </blockquote>
                </div>

                <div className="testimonial-dots">
                    {testimonials.map((item, index) => (
                        <button
                            key={item.id}
                            aria-label={`Show testimonial ${index + 1}`}
                            onClick={() => setActive(index)}
                            className={active === index ? "active" : ""}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}