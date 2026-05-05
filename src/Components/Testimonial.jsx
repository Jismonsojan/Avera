import { useRef } from "react";
import { useScroll, useTransform, motion } from "motion/react";
import { TESTIMONIALS } from "../Constants";
import rock from "../assets/round-rock.jpg";

export const Testimonial = () => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [1, 1, 0.7]);

  return (
    <section ref={sectionRef} className="max-w-7xl mx-auto px-4 py-10 border-b-2 border-[#f1e8e8]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Left side sticky only desktop */}
        <div className="md:sticky md:top-20 h-fit flex justify-center">
          <motion.img
            src={rock}
            alt="Data insights visual"
            style={{ y, scale, opacity }}
            className="w-full max-w-lg h-auto md:h-[700px] object-cover rounded-4xl"
          />
        </div>

        {/* Right side testimonials */}
        <div className="space-y-12 md:space-y-24">
          {TESTIMONIALS.map((review, index) => (
            <div
              key={index}
              className="min-h-auto md:min-h-screen flex flex-col justify-center"
            >
              <p className="text-2xl md:text-3xl leading-relaxed pb-4">
                "{review.testimonial}"
              </p>
              <p className="font-semibold">{review.name}</p>
              <p className="text-sm text-gray-600">{review.domain}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
