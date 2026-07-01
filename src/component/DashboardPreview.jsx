



export default function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full lg:w-[80%]  h-full">
      {/* Browser frame */}
      <div className="rounded-2xl shadow-xl overflow-hidden bg-(--color-surface) border border-(--color-border)">
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-(--color-border) bg-[#f5f9fc]">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full  bg-(--color-error)"></span>
            <span className="w-3 h-3 rounded-full  bg-(--color-accent-light)"></span>
            <span className="w-3 h-3 rounded-full  bg-(--color-success)"></span>
          </div>
          <div className=" flex items-center px-2 py-1 rounded-full bg-(--color-surface) text-xs text-(--color-text-secondary) border border-(--color-border) my-auto">
           <span className="text-sm"> app.tallylog.com/dashboard</span>
          </div>
          <span className="text-xs text-gray-400">Today</span>
        </div>

        {/* Dashboard content (placeholder) */}
        <div className="py-4 space-y-4 px-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 px-4 rounded-xl bg-(--color-surface)">
              <p className="text-xs text-(--color-text-secondary)">Revenue</p>
              <p className="text-lg font-semibold text-(--color-text-primary)">N48.2k</p>
              <p className="text-sm font-medium text-(--color-success)">↗ 6.1%</p>
            </div>
            <div className="p-3 rounded-xl bg-gray-50">
              <p className="text-xs text-(--color-text-secondary)">Orders</p>
              <p className="text-lg font-semibold text-(--color-text-primary)">1,284</p>
              <p className="text-sm font-medium text-(--color-success)">↗ 6.1%</p>
            </div>
            <div className="p-3 rounded-xl bg-(--color-badge-pill) border border-(--color-accent-light)">
              <p className="text-xs text-[#998213] font-medium">SKUs tracked</p>
              <p className="text-lg font-bold text-(--color-primary-dark)">512</p>
              <p className="text-sm font-medium text-[#e7cc46]">Live</p>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-gray-50">
            <div className="flex justify-between items-center mb-2">
              <div>
              <h6 className="text-xl  font-medium text-(--color-text-primary)">Revenue overview</h6>
              <p className="text-sm font-medium text-(--color-text-secondary)">Last 12 weeks</p>
              </div>
              <span className="text-xs text-(--color-success)">↗ Trending up</span>
            </div>
            <div className="h-20 bg-linear-to-t from-blue-100 to-transparent rounded-lg"></div>
          </div>

          <div className="flex flex-wrap justify-between gap-2 lg:flex-nowrap">
            <div className="p-3 rounded-xl bg-(--color-surface) border-[1.9px] border-(--color-border) w-full lg:w-[60%]">
              <p className="text-sm font-medium mb-2">Inventory</p>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <p className="flex flex-col gap-0.5 font-semibold text-[13px]">Organic Coffee Beans<span className="text-[8px] text-(--color-text-secondary)">BEV-014</span></p>
                  <p className=" flex flex-row gap-1.5 text-[12px] font-bold mt-4 h-fit">248<span className="inline-block bg-(--color-success-light) py-0.5 w-fit px-1.5 rounded-xl items-center text-(--color-success) font-bold text-[0.75rem]">In stock</span></p>
                </div>
                <div className="flex justify-between">
                  <p className="flex flex-col font-semibold text-[13px]">Almond Milk 1L<span className="text-[8px] text-(--color-text-secondary)">BEV-027</span></p>
                    <p  className=" flex flex-row h-fit gap-1.5 text-[12px] font-bold mt-4">32<span className="bg-(--color-error-light) py-0.5 w-fit px-1.5 rounded-xl flex items-center text-(--color-error) font-bold text-[0.75rem]">Low</span></p>
                </div>
                <div className="flex justify-between">
                  <p className="flex flex-col font-semibold text-[13px]">Whole Wheat Flour <span className="text-[8px] text-(--color-text-secondary)">BAK-008</span></p>
                    <p className=" flex flex-row gap-1.5 text-[12px] font-bold mt-4 h-fit">96<span className="inline-block bg-(--color-success-light) py-0.5 w-fit px-1.5 rounded-xl items-center text-(--color-success) font-bold text-[0.75rem]">In stock</span></p>
                </div>
                <div className="flex justify-between">
                  <p className="flex flex-col font-semibold text-[13px]">Greek Yougurt 500g<span className="text-[8px] text-(--color-text-secondary)">DRY-041</span></p>
                   <p className="flex gap-1.5 flex-row h-fit text-[12px] font-bold mt-4">12<span className="bg-(--color-error-light) py-0.5 w-fit px-1.5 rounded-xl flex items-center text-(--color-error) font-bold text-[0.75rem]">Low</span></p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2.5 p-3 rounded-xl bg-(--color-error-light) border border-(--color-error) w-full lg:w-[40%]">
              <p className="text-lg font-bold text-(--color-error)">Low stock</p>
              <h5 className="text-3xl font-bold text-(--color-error)">7</h5>
              <p className="text-sm font-medium text-(--color-error)">items below reorder point</p>
              <button className="bg-(--color-error) text-(--color-surface) py-1 px-2 rounded-2xl w-full">Reorder now</button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating card */}
      <div className="hidden lg:absolute top-20 -left-4 bg-white rounded-xl shadow-2xl px-4 py-1.5 lg:flex items-center gap-4 max-w-50 w-full">
        <span className="text-orange-500"></span>
        <div>
          <p className="text-[14px] font-bold text-(--color-text-primary)">Expiring soon</p>
          <p className="text-[14px] text-(--color-text-secondary)">8 items expire in 3 days</p>
        </div>
      </div>

      <div className="hidden lg:absolute bottom-10 -right-8 bg-white rounded-2xl shadow-lg px-4 py-2 lg:flex items-center gap-4 max-w-50 w-full">
        <span className="text-orange-500">77</span>
        <div>
          <p className="text-xs font-medium text-(--color-text-secondary)">Top product</p>
          <p className="text-[13px] text-black font-bold flex justify-between gap-4">Cold Brew Kit <span className="text-(--color-success) font-bold">+24%</span></p>
        </div>
      </div>
    </div>
  );
}