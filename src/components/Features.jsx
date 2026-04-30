function Feature() {
  const data = [
    {
      id: 1,
      tittle: "Track company-wide progress",
      text: " See how your day-to-day tasks fit into the wider vision. Go from  tracking progress at the milestone level all the way done to the smallest of details. Never lose sight of the bigger picture again.",
    },
    {
      id: 2,
      tittle: "Advanced built-in reports",
      text: " Set internal delivery estimates and track progress toward company goals. Our customisable dashboard helps you build out the reports you need to keep key stakeholders informed.",
    },
    {
      id: 3,
      tittle: "Everything you need in one place",
      text: " Stop jumping from one service to another to communicate, store files, track tasks and share documents. Manage offers an all-in-one team productivity solution.",
    },
  ];
  return (
    <section className="max-w-9/10 mx-auto px-6 py-16 grid md:grid-cols-2 gap-6 mb-10">
      {/* Left */}
      <div>
        <h2 className="text-3xl font-bold">What’s different about Manage?</h2>
        <p className="text-gray-500 mt-4">
          Manage provides all the functionality your team needs, without the
          complexity. Our software is tailor-made for modern digital product
          teams.
        </p>
      </div>

      {/* Right */}
      <div className="space-y-6 w-4/5">
        {data.map((item) => (
          <div key={item.id} className="flex gap-6 mt-3">
            <div className="bg-orange-500 text-white px-4 py-1 h-8  rounded-full">
              0{item.id}
            </div>
            <div>
              <h3 className="font-bold">{item.tittle}</h3>
              <p className="text-gray-500 text-sm">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Feature;
