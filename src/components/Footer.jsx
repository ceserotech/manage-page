

const Footer = () => {
  return (
    <>
      <footer className="bg-black text-white px-6 py-20 ">
        <div className="w-10/10 mx-auto flex flex-col justify-center items-center md:flex-row md:justify-between gap-10 px-20">
          {/* LEFT */}
          <div className="w-3/10 flex flex-col justify-around items-center md:items-start gap-10">
            <img src="images\logo.svg" alt="" />

            <div className="flex gap-5 justify-center md:justify-baseline">
              <img src="images/icon-facebook.svg" alt="" />
              <img src="images/icon-youtube.svg" alt="" />
              <img src="images/icon-twitter.svg" alt="" />
              <img src="images/icon-pinterest.svg" alt="" />
              <img src="images/icon-instagram.svg" alt="" />
            </div>
          </div>

          {/* LINKS */}
          <div className="w-3/10 flex flex-col justify-around md:flex-row gap-10 text-center md:text-left">
            <ul className="space-y-6">
              <li>Home</li>
              <li>Pricing</li>
              <li>products</li>
              <li>About Us</li>
            </ul>

            <ul className="space-y-6">
              <li>Careers</li>
              <li>Support</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          {/* RIGHT */}
          <div className=" md:flex md:flex-row flex flex-col gap-3  md:gap-6 items-center justify-center">
            <input
              placeholder="Updates in your inbox"
              className="rounded-3xl text-black w-full p-3 border-orange-500 bg-white outline-orange-500"
            />
            <button className="mt-6 bg-orange-500 text-white px-4 py-3 rounded-full">
              Go
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
