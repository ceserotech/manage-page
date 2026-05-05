function Hero() {
  return (
    <div className="relative">
      <img src="images/bg-tablet-pattern.svg" alt="" className="w-full -top-50 md:max-w-lg absolute md:-top-30 md:-right-10  -z-10 overflow-hidden" />
      <section className="flex flex-col-reverse md:flex-row items-center max-w-9/10 mx-auto px-1 py-20 gap-10">
        {/* Text */}
        <div className="text-center md:text-left w-full md:w-3/7">
          <h1 className="text-3xl md:text-5xl font-bold fonts">
            Bring everyone together to build better products
          </h1>

          <p className="mt-4 text-gray-500 fonts">
            Manage makes it simple for software teams to plan day-to-day tasks
            while keeping the larger team goals in view.
          </p>

          <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-full cursor-pointer">
            Get Started
          </button>
        </div>

        {/* Image */}
        <div className="text-center w-full  md:w-3/6 p-0">
          <img src="public\images\illustration-intro.svg" alt="" className="block ml-auto w-full md:w-4/6 m-0" />
        </div>
        
      </section>
    </div>
  );
}

export default Hero;
