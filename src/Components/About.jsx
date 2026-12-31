
const steps = [
  ["Design", "We turn practical concepts into thoughtful designs, made to fit seamlessly into everyday life."],
  ["Print", "Modern 3D printing gives each piece its precision and durability."],
  ["Finish", "Handcrafted finishing adds warmth and attention to detail."],
];

const About = () => (


  <main className="bg-[#F9F8F6] px-6 py-14 text-[#4C4541] md:px-12 md:py-20 lg:px-16">
   
    <div className="mx-auto max-w-[1320px]">
      {/* Intro */}
      <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-20">
       <h1 className="font-['Cormorant_Garamond'] text-[clamp(3rem,7vw,6.5rem)] leading-[0.98]">
        <span className="block font-light">Purposeful,</span>
        <span className="block font-bold italic">
          and{" "}
          <span className="bg-[linear-gradient(transparent_66%,#F2C46A_66%,#F2C46A_90%,transparent_90%)] px-1">
            personal.
          </span>
        </span>
      </h1>
        <p className="max-w-xl font-['Montserrat'] text-base leading-8 md:text-lg">
          At ErgoNyx, we believe the best creations are both. As a co-owned 3D
          printing and handicrafts studio, we design and craft custom,
          functional pieces and thoughtful gifts you’ll value and keep.
        </p>
      </div>

      {/* Process */}
      <ol className="mt-14 grid gap-4 md:mt-20 md:grid-cols-3 md:gap-6">
        {steps.map(([title, text], i) => (
          <li key={title} className="rounded-b-2xl rounded-t-[4rem] bg-[#FCF0DA] px-7 pb-8 pt-10">
            <span className="font-['Cormorant_Garamond'] text-3xl italic">{i + 1}</span>
            <h2 className="mt-3 font-['Cormorant_Garamond'] text-4xl font-bold">{title}</h2>
            <p className="mt-3 font-['Montserrat'] text-sm leading-7">{text}</p>
          </li>
        ))}
      </ol>

      {/* Call to action */}
      <div className="mt-14 rounded-3xl bg-[#4C4541] px-6 py-12 text-center text-[#FCF0DA] md:mt-20 md:py-16">
        <h2 className="font-['Cormorant_Garamond'] text-4xl font-bold italic md:text-6xl">
          Have a vision in mind?
        </h2>
        <p className="mx-auto mt-4 max-w-lg font-['Montserrat'] text-sm leading-7 md:text-base">
          We oversee every project directly, so customisation sits at the heart
          of what we do. Let’s bring your idea to life together.
        </p>
        <a
          href="https://wa.me/919739346227"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-full bg-[#EDC92C] px-8 py-4 font-['Montserrat'] text-sm font-semibold text-[#4C4541] transition-colors hover:bg-[#FCF0DA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EDC92C]"
        >
          Chat on WhatsApp
        </a>
      </div>
    </div>
  </main>
  
    );

export default About;