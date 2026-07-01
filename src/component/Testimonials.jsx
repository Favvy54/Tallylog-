import {Quote, Star } from 'lucide-react';
export default function Testimonial() {
  const testimonialsCard = [
    {
      
      description:
        'TallyLog replaced three notebooks and a messy spreadsheet. I finally know exactly what is selling and what is about to expire.',
      initials: 'AO',
      name: 'Amaka Okafor',
      title: 'Owner, Fresh Market Grocerys',
    },

    {
      
      description:
        'The low-stock alerts alone paid for the subscription. We have not run out of our best seller since i started using TallyLog.',
      initials: 'DR',
      name: 'Daniel Reyes',
      title: 'Founder, Brew & Bean Cafe',
    },

    {
    
      description:
        'Sales monitoring gives me a clear picture of the business every morning. it feels like having a financial analyst on the team.',
      initials: 'PN',
      name: 'Priya Nair',
      title: 'Manager, Nair Pharmacy',
    },
  ];
  return (
    <section className="flex flex-col gap-14 w-full bg- px-4 items-center py-20">
      <div className="flex flex-col gap-2 w-full items-center">
        <h6 className="text-(--color-primary) uppercase font-semibold text-[1.1rem]">
          TESTIMONIALS
        </h6>
        <h1 className="text-(--color-primary-deep) leading-tight text-3xl font-bold text-center  md:text-4xl">
          Loved by small business owners
        </h1>
      </div>
      <div className="flex flex-col mx-auto gap-4 items-center max-w-full md:flex-row md:justify-between md:max-w-250 md:mx-auto">
        {testimonialsCard.map((card, index) => (
          <div
            key={index}
            className="flex items-center gap-4 flex-col bg-(--color-surface) border-[1.5px] border-(--color-border) shadow-xs rounded-2xl flex-1 p-6">
            
               <Quote className="h-8 w-8 fill-(--color-primary-dark) stroke-(--color-primary-dark)" aria-hidden="true" />
                            <div className="mt-3 flex gap-0.5">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} className="h-4 w-4 fill-(--color-accent) stroke-(--color-accent) text-gold" aria-hidden="true" />
                              ))}
                            </div>
          
            <p className="text-[1.1rem]">{card.description}</p>
            <hr className="w-full mx-auto border-[0.15px] border-(--color-text-secondary)" />
            <div className="flex items-center gap-3 w-full">
              <span className="w-10 h-10 flex items-center justify-center text-(--color-surface) rounded-full bg-(--color-primary)">
                {card.initials}
              </span>
              <p className="flex flex-col font-semibold text-[16px]">
                {card.name}
                <span className="text-[13px] text-(--color-text-secondary) -mt-0.5">
                  {card.title}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
