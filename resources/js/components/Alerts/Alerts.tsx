function Alerts() {
    return (
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div class="lg:col-span-8 bg-[#996100] rounded-[0.75rem] p-8 text-[#ffffff] shadow-2xl shadow-tertiary/10">
                <div class="flex items-center gap-4 mb-6">
                    <span class="material-symbols-outlined text-3xl">priority_high</span>
                    <h2 class="text-xl font-[Manrope] font-extrabold tracking-tight uppercase">Cảnh báo</h2>
                </div>
                <div class="space-y-4">
                    <div class="bg-white/10 backdrop-blur-md rounded-xl p-4 flex justify-between items-center">
                        <div>
                            <p class="font-bold">Đơn #8842 - Đồ lụa cao cấp</p>
                            <p class="text-sm opacity-80">Còn 15 phút cho khung giờ giao hàng hỏa tốc</p>
                        </div>
                        <button class="bg-[#ffeedd] text-[#996100] px-4 py-2 rounded-lg font-bold text-xs uppercase">Xử lý ngay</button>
                    </div>
                    <div class="bg-white/10 backdrop-blur-md rounded-xl p-4 flex justify-between items-center">
                        <div>
                            <p class="font-bold">Đơn #8851 - Lô khăn trải giường công ty</p>
                            <p class="text-sm opacity-80">Lỗi cảm biến máy #4 trong chu kỳ giặt</p>
                        </div>
                        <button class="bg-[#ffeedd] text-[#996100] px-4 py-2 rounded-lg font-bold text-xs uppercase">Kiểm tra máy</button>
                    </div>
                </div>
            </div>
            <div class="lg:col-span-4 bg-[#ffffff] rounded-[0.75rem] p-8 overflow-hidden relative group">
                <div class="mb-6">
                    <h2 class="text-lg font-[Manrope] font-extrabold tracking-tight mb-1">Theo dõi giao hàng</h2>
                    <p class="text-xs font-medium text-slate-400">Hệ thống Logistics Pristine</p>
                </div>
                <div class="space-y-6 relative z-10">
                    <div class="flex items-start gap-4">
                        <div class="bg-[#b4c5ff] p-2 rounded-lg">
                            <span class="material-symbols-outlined text-[#004ac6]">local_shipping</span>
                        </div>
                        <div>
                            <h4 class="text-xs font-bold uppercase tracking-wider">Vùng miễn phí vận chuyển</h4>
                            <p class="text-[10px] text-slate-500">Khoảng cách &lt; 2km từ Trạm A</p>
                        </div>
                        <span class="ml-auto text-[#004ac6] font-bold text-xs">8 Hoạt động</span>
                    </div>
                    <div class="flex items-start gap-4">
                        <div class="bg-[#d3e4fe] p-2 rounded-lg">
                            <span class="material-symbols-outlined text-[#505f76]">distance</span>
                        </div>
                        <div>
                            <h4 class="text-xs font-bold uppercase tracking-wider">Bán kính tiêu chuẩn</h4>
                            <p class="text-[10px] text-slate-500">Phí 10k cho khoảng cách &gt; 2km</p>
                        </div>
                        <span class="ml-auto text-[#191c1e] text-xs font-bold">14 Hoạt động</span>
                    </div>
                    <div class="mt-4 rounded-xl overflow-hidden h-32 w-full grayscale contrast-125 opacity-70 group-hover:opacity-100 transition-all duration-700">
                        <img class="w-full h-full object-cover" data-alt="giao diện bản đồ sạch sẽ tối giản với các mốc màu xanh teal cho tài xế giao hàng đang di chuyển qua các đường phố" data-location="Hanoi" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVUiVw5yULD-fkDKVHT-SDIF_EePb_wbcfq4hFI7InzkU0EehQeB7XUNrn0T5jaz5l9FbRAfy5eZnKoUcYy7HOZchOJ6cPHwsyuPvbsWDT0t94XsSOPdZRMN5Wf0OUA0iHaMzblRB6JnnxVHEavOpsuXAVUT15ZLg_9GiP2WQRJwD0E_BPJPQvymAhq5h1V_IdtuMgMZdqTX3y2O3YyqQYg5H0D3uPrViKu3gbk0xy7dNweX1Z3GcDL7_O3nXpMmTzVGbmZfENSGg" />
                    </div>
                </div>
            </div>
        </section>
  );
}

export default Alerts;