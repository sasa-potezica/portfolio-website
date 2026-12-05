const About = () => {
  return (
    <section
      id="about"
      className="scroll-mt-20 w-full bg-[#0a192f] py-24 text-gray-300"
    >
      <div className="mx-auto w-full max-w-[1000px] px-4">
        <h2 className="mb-10 inline-block border-b-4 border-teal-400 text-4xl font-bold">
          About
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          <p className="text-2xl font-bold leading-snug sm:text-3xl md:text-right">
            Hi, I'm Saša, nice to meet you. Please take a look around.
          </p>
          <p className="leading-relaxed text-gray-300">
            I am passionate about building excellent software that improves the
            lives of those around me. I specialize in creating software for
            clients ranging from individual and small-businesses all the way to
            large enterprise corporations. What would you do if you had a
            software expert available at your fingertips.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
