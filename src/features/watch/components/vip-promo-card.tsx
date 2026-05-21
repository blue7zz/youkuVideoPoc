export function VipPromoCard() {
  return (
    <div className="bg-[#3E3423] rounded-lg p-4 border border-[#52442b]">
      <p className="text-[#f1dbb1] font-medium text-sm mb-2">
        首月9.9元/月，成为会员享以下特权
      </p>

      <div className="flex gap-4 text-xs text-[#a39478] mb-3">
        <span className="inline-flex items-center">
          <span className="w-3 h-3 bg-[#e0a863] text-black rounded-full inline-flex items-center justify-center mr-1 text-[8px] font-bold">
            <svg className="h-[6px] w-[6px]" viewBox="0 0 10 10" fill="currentColor">
              <path d="M5 0C5 0 2 3.5 2 6C2 8.2 3.3 10 5 10C6.7 10 8 8.2 8 6C8 3.5 5 0 5 0Z" />
            </svg>
          </span>
          热剧抢先看
        </span>
        <span className="inline-flex items-center">
          <span className="w-3 h-3 bg-[#e0a863] text-black rounded-full inline-flex items-center justify-center mr-1 text-[8px] font-bold">
            <svg className="h-[6px] w-[6px]" viewBox="0 0 10 10" fill="currentColor">
              <path d="M5 0C5 0 2 3.5 2 6C2 8.2 3.3 10 5 10C6.7 10 8 8.2 8 6C8 3.5 5 0 5 0Z" />
            </svg>
          </span>
          广告特权
        </span>
        <span className="inline-flex items-center">
          <span className="w-3 h-3 bg-[#e0a863] text-black rounded-full inline-flex items-center justify-center mr-1 text-[8px] font-bold">
            <svg className="h-[6px] w-[6px]" viewBox="0 0 10 10" fill="currentColor">
              <path d="M5 0C5 0 2 3.5 2 6C2 8.2 3.3 10 5 10C6.7 10 8 8.2 8 6C8 3.5 5 0 5 0Z" />
            </svg>
          </span>
          帧享影音
        </span>
      </div>

      <button
        type="button"
        className="w-full bg-[#F0D59F] hover:bg-[#ffe6b3] text-[#4a3a1f] font-bold py-2 rounded transition-colors text-sm"
      >
        立即开通
      </button>
    </div>
  )
}
