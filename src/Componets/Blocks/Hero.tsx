function Hero() {
  return (
    <section className="relative w-full h-screen">
      <div className="w-full h-full bg-center bg-cover bg-no-repeat flex items-center justify-center md:w-full sm:w-full bg-[url('/images/hero.jpg')]">
        <h1 className="text-5xl md:text-4xl  text-gray-600 leading-none tracking-[0.1em] absolute left-6 bottom-8.5 font-serif">
          Le Catering
        </h1>
      </div>
    </section>
  );
}
export default Hero;