export default function NotFound() {
    return (
        <>
            <div class="max-w-4xl w-full text-center space-y-12">
                <div class="relative inline-block">
                    <div class="absolute -right-16 w-32 h-32 md:w-48 md:h-48 opacity-20 transform rotate-12">
                        <img class="rounded-xl object-cover w-full h-full grayscale" data-alt="Close-up of a single clean white cotton sock resting on a pristine tiled floor with soft natural light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnuy3tZeCQOhmfScY2BGHvP37270oVsTZVpN50AVUa7erPAz4tncF3ZZe2Eo0piENeN-Bzfp0cUNXlroPo2j-iFrohbuPs2GpbHpDSkBUK0Ls1gKjS5Z5TSldskMAQuFTqcsJ0O_CAx3U_rsJIBx-ZfBW_p5RNIXVJCyVNhClTmJw4ggZQ_MdNcYxixPIeBiAxYcPY7OaDEyGiDHxj4h6duaYYKzLHLTRoDoraavg4VCYQJbIZKbPHoHa91cP4ulw_oCCgqp21P3U" />
                    </div>
                    <h1 class="font-[manrope] text-[12rem] md:text-[18rem] font-extrabold leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-[#004ac6]/20 to-[#004ac6]/5 select-none">
                        404
                    </h1>
                    <div class="md:absolute bg-white md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 glass-card rounded-[0.75rem] p-8 md:p-12 shadow-2xl space-y-4 max-w-lg mx-auto">
                        <div class="flex justify-center mb-6">
                            <div class="bg-[#d0e1fb] w-16 h-16 rounded-[0.75rem] flex items-center justify-center">
                                <span class="material-symbols-outlined text-[#004ac6] text-3xl">local_laundry_service</span>
                            </div>
                        </div>
                        <p class="font-body text-[#434655] leading-relaxed">
                            Rất tiếc, trang bạn tìm kiếm không tồn tại hoặc đã bị di chuyển. Đừng lo, chúng tôi sẽ giúp bạn quay lại đúng luồng công việc.
                        </p>
                    </div>
                </div>
                <div class="flex flex-col md:flex-row items-center justify-center gap-6 pt-8">
                    <a class="bg-[#004ac6] text-[#ffffff] px-8 py-4 rounded-[0.75rem] font-[manrope] font-bold tracking-tight shadow-xl hover:scale-105 transition-transform flex items-center gap-2" href="#">
                        <span class="material-symbols-outlined">dashboard</span>
                        Quay lại Bảng điều khiển
                    </a>
                    <a class="text-[#434655] hover:text-[#004ac6] font-[manrope] font-semibold tracking-tight transition-colors flex items-center gap-2 px-6 py-4" href="#">
                        <span class="material-symbols-outlined">report_problem</span>
                        Báo cáo sự cố
                    </a>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-left pt-12">
                    <div class="bg-[#f2f4f6] p-6 rounded-[0.75rem] group cursor-pointer hover:bg-[#e6e8ea] transition-colors">
                        <div class="flex items-center gap-4">
                            <div class="bg-[#f2f4f6] p-3 rounded-[0.75rem] shadow-sm">
                                <span class="material-symbols-outlined text-[#004ac6]">inventory_2</span>
                            </div>
                            <div>
                                <h3 class="font-bold text-sm font-manrope">Kiểm kho</h3>
                                <p class="text-xs text-on-surface-variant">Kiểm tra hóa chất &amp; vật tư</p>
                            </div>
                        </div>
                    </div>
                    <div class="bg-[#f2f4f6] p-6 rounded-[0.75rem] group cursor-pointer hover:bg-[#e6e8ea] transition-colors">
                        <div class="flex items-center gap-4">
                            <div class="bg-[#f2f4f6] p-3 rounded-[0.75rem] shadow-sm">
                                <span class="material-symbols-outlined text-[#004ac6]">shopping_basket</span>
                            </div>
                            <div>
                                <h3 class="font-bold text-sm font-manrope">Đơn hàng mới</h3>
                                <p class="text-xs text-on-surface-variant">Tạo lệnh giặt ủi mới</p>
                            </div>
                        </div>
                    </div>
                    <div class="bg-[#f2f4f6] p-6 rounded-[0.75rem] group cursor-pointer hover:bg-[#e6e8ea] transition-colors">
                        <div class="flex items-center gap-4">
                            <div class="bg-[#f2f4f6] p-3 rounded-[0.75rem] shadow-sm">
                                <span class="material-symbols-outlined text-[#004ac6]">support_agent</span>
                            </div>
                            <div>
                                <h3 class="font-bold text-sm font-manrope">Hỗ trợ kỹ thuật</h3>
                                <p class="text-xs text-on-surface-variant">Liên hệ đội ngũ vận hành</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}