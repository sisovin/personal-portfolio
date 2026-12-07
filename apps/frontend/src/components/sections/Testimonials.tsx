import { useId } from 'react';

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  attribution?: string;
};

type TestimonialsProps = {
  testimonials: readonly Testimonial[];
};

export function Testimonials({ testimonials }: TestimonialsProps) {
  const headingId = useId();

  if (testimonials.length === 0) return null;

  return (
    <section className="testimonials" aria-labelledby={headingId}>
      <div className="container">
        <h2 id={headingId}>Testimonials</h2>
        <div className="testimonials-grid">
          {testimonials.map(({ id, quote, name, attribution }) => (
            <figure className="testimonial" key={id}>
              <blockquote>
                <p>{quote}</p>
              </blockquote>
              <figcaption>
                <strong>{name}</strong>
                {attribution && <span>{attribution}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
