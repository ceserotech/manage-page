function Testimonials() {
   const data = [
    {
      id:1,
      image:"/images/avatar-shanai.png",
      tittle:"Richard Watts",
      text: " “Manage allows us to provide structure and process. It keeps us organized and focused. I can’t stop recommending them to everyone I talk to!”"
    },
     {
      id:2,
      image:"/images/avatar-richard.png",
      tittle:"Ali Bravo",
      text: "  “We have been able to cancel so many other subscriptions since using Manage. There is no more cross-channel confusion and  everyone is much more focused.”"
    },
    {
      id:3,
      image:"/images/avatar-anisha.png",
      tittle:"Anisha Li",
      text: "“Manage has supercharged our team’s workflow. The ability to maintain visibility on larger milestones at all times keep everyone motivated.”"
    },
   
  ]

  return (
    <section className="max-w-9/10 text-center py-16 mx-auto px-6 mb-10">
      <h2 className="text-3xl font-bold mb-20 fonts">
        What they’ve said
      </h2>

      <div className="grid gap-16 md:grid-cols-3 max-w-6xl mx-auto">
        {data.map((item) => (
          <div key={item.id} className="bg-gray-100 p-6 rounded-lg text-center flex flex-col gap-5 items-center justify-center">
            <img src={item.image} alt="" className="w-20 -mt-17" />
            <p className="font-bold">{item.tittle}</p>
            <p className="text-gray-500">
              {item.text}
            </p>
          </div>
        ))}
      </div>

       <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-full">
            Get Started
          </button>
    </section>
  );
}

export default Testimonials