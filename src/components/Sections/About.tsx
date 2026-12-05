import Image from 'next/image';
import {FC, memo} from 'react';

import {credentials, SectionId, testimonial, workingFacts} from '../../data/data';
import profilepic from '../../images/profilepic-2.png';

const About: FC = memo(() => (
  <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6" id={SectionId.About}>
    <h2 className="font-mono text-2xl font-bold [font-stretch:112.5%] sm:text-3xl">About</h2>

    <div className="mt-10 grid gap-12 md:grid-cols-[14rem_1fr_1fr]">
      <div>
        <Image
          alt="Portrait of Ahmed Alsabbahy"
          className="aspect-square w-40 rounded-lg border border-line object-cover grayscale-[35%] md:w-full"
          placeholder="blur"
          sizes="(min-width: 768px) 14rem, 10rem"
          src={profilepic}
        />
        <dl className="mt-6 space-y-3 text-sm">
          {workingFacts.map(({label, text}) => (
            <div key={label}>
              <dt className="text-muted">{label}</dt>
              <dd className="text-ink">{text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-muted">Education and certifications</h3>
        <ul className="mt-4 space-y-4">
          {credentials.map(c => (
            <li key={c.title}>
              <p className="text-ink">{c.title}</p>
              <p className="text-sm text-muted">
                {c.issuer}, {c.year}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <figure className="self-start border-l-2 border-lilac pl-5">
        <blockquote className="text-lg leading-relaxed text-ink/90">“{testimonial.text}”</blockquote>
        <figcaption className="mt-4 text-sm text-muted">{testimonial.name}, LinkedIn recommendation</figcaption>
      </figure>
    </div>
  </section>
));

About.displayName = 'About';
export default About;
