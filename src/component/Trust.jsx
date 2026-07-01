import DashboardPreview from './DashboardPreview';
export default function Trust() {
  const trustContainer = [
    {
      icon: 1,
      title: 'Prevent store shortage',
      description:
        'Smart reorder points and alerts keep your best sellers always in stock.',
    },
    {
      icon: 1,
      title: 'Reduce expired inventory',
      description:
        'Expiry tracking helps you sell or discount perishables before they go to waste.',
    },
    {
      icon: 1,
      title: 'Understand business performance',
      description:
        'Clear dashboards reveal what is working so you can double down on profits.',
    },
    {
      icon: 1,
      title: 'Replace paper records',
      description:
        'Move messy notebooks and spreadsheets into one reliable digital source of truth.',
    },
  ];
  return (
    <section className="flex flex-col gap-16 w-full px-4 items-center py-20  bg-(--color-primary-light)">
      <div className=" flex flex-col justify-between gap-8 lg:flex-row ">
        <div className='flex flex-col flex-1 gap-6'>
           <div className="flex flex-col gap-3 w-full">
          <h6 className="text-(--color-primary) uppercase font-semibold text-xl">
            Why Tallog
          </h6>
          <h1 className="text-(--color-primary-deep) text-[1.7rem] font-bold md:text-4xl ">
            Built to help small business grow with confidence
          </h1>
          <p className="text-(--color-text-secondary) text-[1.23rem] ">
            Stop guessing and start knowing. TallyLog turns everyday operations
            into cear, actionable data.
          </p>
        </div>
        <div className="grid grid-cols-1 max-w-sm gap-6 md:grid-cols-2 lg:max-w-full">
          {trustContainer.map((trustItem, index) => (
            <div key={index} className="lg:flex gap-4">
              <img src={trustItem.icon} alt="" />
              <div>
                <h5 className="text-black text-xl font-bold">
                  {trustItem.title}
                </h5>
                <p className="text-[1.18rem] text-(--color-text-secondary)">
                  {trustItem.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        </div>
        <div className="flex flex-1 ">
          <DashboardPreview className="h-20" />
       </div>
      </div>
      
    </section>
  );
}
