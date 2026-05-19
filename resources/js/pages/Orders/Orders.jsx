export default function Orders() {
    return (
        <>
            <section className="space-y-4">
                <div className="flex justify-between items-end">
                    <h3 className="font-headline text-3xl font-bold tracking-tight text-[#191c1e]">Cần Chú Ý Khẩn Cấp</h3>
                    <span className="text-sm text-outline font-medium">2 Cảnh báo hoạt động</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-[#996100]/10 border-l-4 border-[#996100] p-6 rounded-xl flex items-center gap-6">
                        <div className="bg-[#996100] w-[50px] h-[50px] p-3 rounded-full text-[#ffeedd]">
                            <span className="material-symbols-outlined text-3xl" data-icon="timer">timer</span>
                        </div>
                        <div>
                            <p className="text-xs font-label uppercase tracking-widest text-[#653e00] mb-1">Cần thay đổi trạng thái</p>
                            <h4 className="font-headline font-bold text-lg text-[#2a1700]">Đơn #AQ-8842 đã giặt xong</h4>
                            <p className="text-sm text-[#653e00]">Chu kỳ giặt kết thúc 32 phút trước. Đang chờ chuyển sang máy sấy.</p>
                        </div>
                    </div>
                    <div className="bg-[#996100]/10 border-l-4 border-[#996100] p-6 rounded-xl flex items-center gap-6">
                        <div className="bg-[#996100] w-[50px] h-[50px] p-3 rounded-full text-[#ffeedd]">
                            <span className="material-symbols-outlined text-3xl" data-icon="assignment_late">assignment_late</span>
                        </div>
                        <div>
                            <p className="text-xs font-label uppercase tracking-widest text-[#653e00] mb-1">Hỏa tốc ưu tiên cao</p>
                            <h4 className="font-headline font-bold text-lg text-[#2a1700]">Đơn #AQ-8901 đang chờ</h4>
                            <p className="text-sm text-[#653e00]">Đơn hàng hỏa tốc cần được phân máy trong vòng 5 phút.</p>
                        </div>
                    </div>
                </div>
            </section>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-[#ffffff] p-8 rounded-[0.75rem] shadow-sm">
                        <h3 className="font-headline font-bold text-xl mb-6">Phân Phối Máy</h3>
                        <div className="relative aspect-square rounded-[0.75rem] overflow-hidden bg-[#e6e8ea] flex flex-col items-center justify-center border-2 border-dashed border-[#c3c6d7] group cursor-pointer">
                            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="z-10 text-center p-8">
                                <span className="material-symbols-outlined text-6xl text-[#004ac6] mb-4" data-icon="qr_code_scanner">qr_code_scanner</span>
                                <p className="font-headline font-bold text-[#191c1e]">Quét mã QR của máy</p>
                                <p className="text-sm text-[#737686] mt-2">Căn chỉnh mã QR của máy vào khung để phân bổ đơn hàng tiếp theo.</p>
                            </div>
                            <div className="absolute top-8 left-8 w-8 h-8 border-t-4 border-l-4 border-[#004ac6]"></div>
                            <div className="absolute top-8 right-8 w-8 h-8 border-t-4 border-r-4 border-[#004ac6]"></div>
                            <div className="absolute bottom-8 left-8 w-8 h-8 border-b-4 border-l-4 border-[#004ac6]"></div>
                            <div className="absolute bottom-8 right-8 w-8 h-8 border-b-4 border-r-4 border-[#004ac6]"></div>
                        </div>
                        <div className="mt-8 space-y-4">
                            <label className="block text-xs font-label uppercase tracking-widest text-[#737686]">Đơn hàng tiếp theo
                                <div className="bg-[#f2f4f6] p-4 rounded-xl flex justify-between items-center mt-2">
                                    <div>
                                        <p className="font-headline font-bold">Đơn #AQ-8911</p>
                                        <p className="text-xs text-[#737686]">6.5kg • Lụa &amp; Đồ mỏng</p>
                                    </div>
                                    <span className="material-symbols-outlined text-[#004ac6]" data-icon="arrow_forward_ios">arrow_forward_ios</span>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-8 space-y-6">
                    <div className="flex justify-between items-center">
                        <h3 className="font-headline text-2xl font-bold tracking-tight">Trạng Thái Máy</h3>
                        <div className="flex gap-2">
                            <span className="flex items-center gap-1.5 px-3 py-1 bg-[#e6e8ea] rounded-[0.75rem] text-xs font-medium">
                                <span className="w-2 h-2 rounded-[0.75rem] bg-[#004ac6] animate-pulse"></span> 12 Hoạt động
                            </span>
                            <span className="flex items-center gap-1.5 px-3 py-1 bg-[#e6e8ea] rounded-[0.75rem] text-xs font-medium">
                                <span className="w-2 h-2 rounded-[0.75rem] bg-[#c3c6d7]"></span> 4 Đang rảnh
                            </span>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-[#ffffff] p-6 rounded-[0.75rem] shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-[#2563eb] flex items-center justify-center text-[#eeefff] washing-pulse">
                                        <span className="material-symbols-outlined" data-icon="laundry">laundry</span>
                                    </div>
                                    <div>
                                        <h4 className="font-headline font-bold">Máy Giặt-04</h4>
                                        <p className="text-xs text-[#737686]">Dòng Công Nghiệp X</p>
                                    </div>
                                </div>
                                <span className="px-3 py-1 bg-[#2563eb]/10 text-[#004ac6] text-[10px] font-bold uppercase tracking-wider rounded-[0.75rem]">Đang giặt</span>
                            </div>
                            <div className="space-y-4">
                                <div className="flex justify-between text-xs font-medium text-[#737686]">
                                    <span>Tiến độ</span>
                                    <span>72%</span>
                                </div>
                                <div className="h-1.5 w-full bg-[#e6e8ea] rounded-[0.75rem] overflow-hidden">
                                    <div
                                    className="h-full bg-[#004ac6] rounded-[0.75rem]"
                                    style={{ width: '72%' }}
                                    ></div>
                                </div>
                                <div className="grid grid-cols-2 gap-4 py-4">
                                    <div>
                                        <p className="text-[10px] text-[#737686] uppercase font-label tracking-tighter">Đơn hiện tại</p>
                                        <p className="text-sm font-bold">#AQ-8890</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-[#737686] uppercase font-label tracking-tighter">Dự kiến xong</p>
                                        <p className="text-sm font-bold">14:45</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-[#ffffffcc] p-6 rounded-[0.75rem] shadow-sm">
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-[#784b00]/10 flex items-center justify-center text-[#784b00]">
                                        <span className="material-symbols-outlined" data-icon="dry">dry</span>
                                    </div>
                                    <div>
                                        <h4 className="font-headline font-bold">Máy Sấy-02</h4>
                                        <p className="text-xs text-outline">Heat-Pump Pro</p>
                                    </div>
                                </div>
                                <span className="px-3 py-1 bg-[#d0e1fb]/30 text-[#505f76] text-[10px] font-bold uppercase tracking-wider rounded-[0.75rem]">Đang sấy</span>
                            </div>
                            <div className="space-y-4">
                                <div className="flex justify-between text-xs font-medium text-[#737686]">
                                    <span>Tiến độ</span>
                                    <span>35%</span>
                                </div>
                                <div className="h-1.5 w-full bg-[#e6e8ea] rounded-[0.75rem] overflow-hidden">
                                    <div className="h-full bg-[#505f76] rounded-[0.75rem]" style={{width: '35%'}}></div>
                                </div>
                                <div className="grid grid-cols-2 gap-4 py-4">
                                    <div>
                                        <p className="text-[10px] text-[#737686] uppercase font-label tracking-tighter">Đơn hiện tại</p>
                                        <p className="text-sm font-bold">#AQ-8872</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-[#737686] uppercase font-label tracking-tighter">Dự kiến xong</p>
                                        <p className="text-sm font-bold">15:10</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-[#ffffff] p-6 rounded-[0.75rem] shadow-sm border-2 border-[#996100]/30">
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-[#996100] flex items-center justify-center text-[#ffeedd]">
                                        <span className="material-symbols-outlined" data-icon="done_all">done_all</span>
                                    </div>
                                    <div>
                                        <h4 className="font-headline font-bold">Máy Giặt-01</h4>
                                        <p className="text-xs text-[#737686]">Dòng Công Nghiệp X</p>
                                    </div>
                                </div>
                                <span className="px-3 py-1 bg-[#996100]/20 text-[#653e00] text-[10px] font-bold uppercase tracking-wider rounded-[0.75rem]">Cảnh báo rảnh</span>
                            </div>
                            <div className="space-y-4">
                                <div className="flex justify-between text-xs font-medium text-[#784b00]">
                                    <span>Đã xong</span>
                                    <span>32p trước</span>
                                </div>
                                <div className="h-1.5 w-full bg-[#996100]/10 rounded-[0.75rem] overflow-hidden">
                                    <div className="h-full bg-[#996100] rounded-[0.75rem]" style={{width: '100%'}}></div>
                                </div>
                                <div className="grid grid-cols-2 gap-4 py-4">
                                    <div>
                                        <p className="text-[10px] text-[#737686] uppercase font-label tracking-tighter">Đơn vừa xong</p>
                                        <p className="text-sm font-bold">#AQ-8842</p>
                                    </div>
                                    <button className="text-xs font-bold text-[#004ac6] hover:underline text-left">Phân đơn mới</button>
                                </div>
                            </div>
                        </div>
                        <div className="bg-[#f2f4f6] p-6 rounded-[0.75rem] opacity-70">
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-[#c3c6d7]/20 flex items-center justify-center text-[#737686]">
                                        <span className="material-symbols-outlined" data-icon="power_settings_new">power_settings_new</span>
                                    </div>
                                    <div>
                                        <h4 className="font-headline font-bold">Máy Giặt-02</h4>
                                        <p className="text-xs text-[#737686]">Dòng Công Nghiệp X</p>
                                    </div>
                                </div>
                                <span className="px-3 py-1 border border-[#c3c6d7] text-[#737686] text-[10px] font-bold uppercase tracking-wider rounded-[0.75rem]">Đang rảnh</span>
                            </div>
                            <div className="flex flex-col items-center justify-center py-8 text-center">
                                <p className="text-sm font-medium text-[#737686]">Không có nhiệm vụ</p>
                                <button className="mt-2 text-xs font-bold text-[#004ac6]">Cưỡng bức chạy</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <section className="space-y-6">
                <div className="flex items-center gap-4">
                    <h3 className="font-headline text-2xl font-bold">Lịch Sử Hoạt Động</h3>
                    <div className="h-px flex-1 bg-[#eceef0]"></div>
                </div>
                <div className="bg-[#ffffff] rounded-[0.75rem] overflow-hidden shadow-sm">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-[#f2f4f6] text-left">
                                <th className="px-8 py-4 text-[10px] font-label uppercase tracking-widest text-[#737686]">Thời gian</th>
                                <th className="px-8 py-4 text-[10px] font-label uppercase tracking-widest text-[#737686]">Thiết bị</th>
                                <th className="px-8 py-4 text-[10px] font-label uppercase tracking-widest text-[#737686]">Hành động</th>
                                <th className="px-8 py-4 text-[10px] font-label uppercase tracking-widest text-[#737686]">Người vận hành</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm divide-y divide-[#f2f4f6]">
                            <tr className="hover:bg-[#f2f4f6] transition-colors">
                                <td className="px-8 py-4 text-[#737686] font-medium">Vừa xong</td>
                                <td className="px-8 py-4 font-bold">Máy Giặt-04</td>
                                <td className="px-8 py-4">
                                    <span className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-[0.75rem] bg-[#004ac6]"></span>
                                        Bắt đầu chu kỳ: Đơn #AQ-8890
                                    </span>
                                </td>
                                <td className="px-8 py-4 text-[#737686]">Hệ thống (Tự động)</td>
                            </tr>
                            <tr className="hover:bg-[#f2f4f6] transition-colors">
                                <td className="px-8 py-4 text-[#737686] font-medium">12 phút trước</td>
                                <td className="px-8 py-4 font-bold">Máy Sấy-02</td>
                                <td className="px-8 py-4">
                                    <span className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-[0.75rem] bg-[#505f76]"></span>
                                        Phân phối: Đơn #AQ-8872
                                    </span>
                                </td>
                                <td className="px-8 py-4 text-[#737686]">Alex R.</td>
                            </tr>
                            <tr className="hover:bg-[#f2f4f6] transition-colors">
                                <td className="px-8 py-4 text-[#737686] font-medium">32 phút trước</td>
                                <td className="px-8 py-4 font-bold">Máy Giặt-01</td>
                                <td className="px-8 py-4">
                                    <span className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-[0.75rem] bg-[#784b00]"></span>
                                        Kết thúc chu kỳ: #AQ-8842
                                    </span>
                                </td>
                                <td className="px-8 py-4 text-[#737686]">Hệ thống (Cảm biến)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
            <section className="space-y-6">
                <div className="flex items-center gap-4">
                    <h3 className="font-headline text-2xl font-bold">Danh Sách Đơn Hàng</h3>
                    <div className="h-px flex-1 bg-[#eceef0]"></div>
                </div>
                <div className="bg-[#ffffff] rounded-[0.75rem] overflow-hidden shadow-sm">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-[#f2f4f6] text-left">
                                <th className="px-8 py-4 text-[10px] font-label uppercase tracking-widest text-[#737686]">Thời gian</th>
                                <th className="px-8 py-4 text-[10px] font-label uppercase tracking-widest text-[#737686]">Khách hàng</th>
                                <th className="px-8 py-4 text-[10px] font-label uppercase tracking-widest text-[#737686]">Sản Phẩm</th>
                                <th className="px-8 py-4 text-[10px] font-label uppercase tracking-widest text-[#737686]">Chú ý</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm divide-y divide-[#f2f4f6]">
                            <tr className="hover:bg-[#f2f4f6] transition-colors">
                                <td className="px-8 py-4 text-[#737686] font-medium">Vừa xong</td>
                                <td className="px-8 py-4 font-bold">Máy Giặt-04</td>
                                <td className="px-8 py-4">
                                    <span className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-[0.75rem] bg-[#004ac6]"></span>
                                        Bắt đầu chu kỳ: Đơn #AQ-8890
                                    </span>
                                </td>
                                <td className="px-8 py-4 text-[#737686]">Hệ thống (Tự động)</td>
                            </tr>
                            <tr className="hover:bg-[#f2f4f6] transition-colors">
                                <td className="px-8 py-4 text-[#737686] font-medium">12 phút trước</td>
                                <td className="px-8 py-4 font-bold">Máy Sấy-02</td>
                                <td className="px-8 py-4">
                                    <span className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-[0.75rem] bg-[#505f76]"></span>
                                        Phân phối: Đơn #AQ-8872
                                    </span>
                                </td>
                                <td className="px-8 py-4 text-[#737686]">Alex R.</td>
                            </tr>
                            <tr className="hover:bg-[#f2f4f6] transition-colors">
                                <td className="px-8 py-4 text-[#737686] font-medium">32 phút trước</td>
                                <td className="px-8 py-4 font-bold">Máy Giặt-01</td>
                                <td className="px-8 py-4">
                                    <span className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-[0.75rem] bg-[#784b00]"></span>
                                        Kết thúc chu kỳ: #AQ-8842
                                    </span>
                                </td>
                                <td className="px-8 py-4 text-[#737686]">Hệ thống (Cảm biến)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </>
    )
}