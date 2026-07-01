




export default function HowItWorks() {

  const howItWorksCards = [
    {
      id: "01",
      icon:6 ,
      title: "Add Products",
      description: "Import your catalog or add products one by one. Set stocks levels, prices, and expiry dates in minutes."
    },
    {
      id: "02",
      icon:8 ,
      title: "Record Sales",
      description: "Log every sale at the counter or on the go. Inventory updates automatically with each transaction."
    },

    {
      id: "03",
      icon:5 ,
      title: "Monitor Growth",
      description: "Track revenue, spot top performers, and get insights that help you make smarter decisions every day."
    }
  ];

  return (
    <section className="flex flex-col gap-16 w-full bg- px-4 items-center py-20">
      <div className="flex flex-col gap-3 w-full items-center">
        <h6 className="text-(--color-primary) uppercase font-semibold text-[1.1rem]">How it works</h6>
        <h1 className="text-(--color-primary-deep) leading-tight text-3xl font-bold text-center  md:text-4xl">Up and running in three simple steps</h1>
        <p className="text-(--color-text-primary) text-center text-[1.1rem]">No complex setup. No spreadsheets. Just a clear path from paper to profit.</p>
      </div>
      <div className="relative flex flex-col gap-10 lg:gap-20 items-center w-full max-w-3xl md:flex-row md:justify-betwee md:max-w-lvw md:w-full md:mx-4">
        <div className="lg:absolute lg:left-0 lg:right-0 lg:top-5 lg:h-1 lg:bg-(--color-primary) z-0" />
        {howItWorksCards.map((workCards, index) =>
          <div key={index} className=" relative flex items-center gap-4 flex-col text-center bg-(--color-surface)">
            <div className="w-13 h-13 rounded-full border-4 border-(--color-accent) shadow-lg flex justify-center items-center font-bold text-(--color-primary) z-100">
              <span className="text-(--color-primary)">{workCards.id}</span>
            </div>
            
            <h5 className="text-[1.2rem] font-bold text-(--color-text-primary)">{workCards.title}</h5>
            <p className="text-(--color-text-secondary) text-[1.07rem]">{workCards.description}</p>
          </div>
        )}
      </div>
    </section>
  );
}