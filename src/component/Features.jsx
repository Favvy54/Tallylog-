

export default function Features() {
  const tallylogFeatures = [
    {
      icon: 4,
      title: "Inventory Tracking",
      description: "See exactly what is on your shelves in real time. Track stock levels, set reorder points, and never run out of your best sellers"

    },

       {
      icon: 4,
      title: "Sales Monitoring",
      description: "Watch every sales as it happens. Mointor daily, weekly, and monthly revenue trends from a single live dashboard."

    },
       
       {
      icon: 4,
      title: "Expiry Alerts",
      description: "Get notified before perishable products expire so you can act early, cut waste, and protect your margins"

    },
          {
      icon: 4,
      title: "Product Performance Reports",
      description: "Understand which products drive profit and which sit idle with clear, exportable performance reports."

    },
             {
      icon: 4,
      title: "Smart Business Insights",
      description: "Turn raw data into decisions with insights that highlights growth opportunities and hidden risks."

    }
  ]


  return (
    <section className="flex flex-col gap-16 w-full bg- px-4 items-center py-16 bg-(--color-primary-light)">
      <div className="flex flex-col gap-3 w-full items-center">
       <h6 className="text-(--color-primary) uppercase font-semibold text-xl">Features</h6>
    <h1 className="text-(--color-primary-deep) text-[1.5rem] font-bold text-center md:w-[28%] md:text-4xl ">Everything you need to run your business</h1>
    <p className="text-(--color-text-primary) text-center text-[1.1rem] md:w-[47%]">Powerful tools built for small businessess designed to be simple enough to use from day one.</p>
      </div>
   
      <div className="grid grid-cols-1 gap-4 md:grid md:grid-cols-3">
        {tallylogFeatures.map((FeatureCards, index) =>
        <div key={index} className="bg-(--color-surface) border border-(--color-border) p-4 rounded-2xl">
          <h5 className="text-[1.2rem] font-bold text-(--color-text-primary)">{FeatureCards.title}</h5>
          <p className="text-(--color-text-secondary) pt-6">{ FeatureCards.description}</p>
        </div>
    )}
    </div>
      
  </section>
    )

}