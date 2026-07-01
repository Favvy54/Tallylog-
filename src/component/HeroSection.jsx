
import DashboardPreview from './DashboardPreview';
export default function HeroSection() {
  return (
    <section className="flex flex-col gap-8 px-4 lg:flex lg:flex-row lg:justify-between lg:items-center py-10 bg-(--color-primary-light)">
      <div className="flex flex-col gap-6 flex-1">
        <div className="bg-(--color-badge-pill) rounded-2xl py-1 px-2 border border-(--color-accent-light) w-fit flex gap-2 items-center text-[#998213] font-medium text-sm">
          <span className="w-1.5 h-1.5 bg-(--color-accent) rounded-full inline-flex"></span>
          From paper records to digital control
        </div>
        <h1 className="text-(--color-primary-deep) text-4xl font-bold w-full max-w-80 leading-tight lg:w-full lg:max-w-lvw">
          Track Stock. Mointor Sales. Grow Smarter.
        </h1>
        <p className="text-2xl text-(--color-text-secondary) w-full">
          TallyLog gives small businesses real-time inventory tracking, live
          sales monitoring, automatic expiry alters, and data-driven insights
          all in one clear, intutive dashboard.
        </p>

        <div className="flex flex-col w-full gap-4 mb-4 md:flex-row">
          <button className="bg-(--color-primary) text-(--color-surface) text-2xl rounded-2xl py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.2)] px-4">
            Get Started
          </button>
          <button className="bg-(--color-surface) border border-(--color-border) rounded-2xl py-2.5 text-(--color-text-primary) px-4 text-2xl">
            View Demo
          </button>
        </div>

        <div className="flex flex-wrap gap-4 text-(--color-text-secondary) font-normal text-[1.25rem]">
          <p>No credit card required</p>
          <p>Set up in minutes</p>
          <p>Cancel anytime</p>
        </div>
      </div>
      <div className="flex flex-1">
       <DashboardPreview />
      </div>
    </section>
  );
}
