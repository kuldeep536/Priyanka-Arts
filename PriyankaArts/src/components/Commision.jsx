import { Link } from "react-router-dom";

function Commission() {
  return (
    <section
      id="commission"
      className="relative overflow-hidden rounded-2xl bg-[#292f2d] text-white px-8 md:px-12 py-12 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8"
    >
      <div>
        <p className="text-xs tracking-[0.35em] mb-4">
          LET'S CREATE SOMETHING TOGETHER
        </p>

        <h2 className="font-serif text-4xl md:text-5xl">
          Have an idea? Let's talk.
        </h2>
      </div>

      < Link
       to={"/contact"}
        className="border border-white rounded-full px-8 py-4 text-sm hover:bg-white hover:text-black transition whitespace-nowrap"
      >
        Contact Me →
      </Link>
    </section>
  );
}
export default Commission