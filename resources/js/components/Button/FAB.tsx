
import { useState } from "react";

function FAB() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    customer: "",
    service: "wash",
    type: "",
    weight: 3,
    pickupTime: "",
    urgent: true,
    note: "",
    delivery: "self",
    payment: "cash",
  });

  const handleChange = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <>
      {/* Button mở modal */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-10 right-10 w-16 h-16 bg-gradient-to-br from-[#004ac6] to-[#2563eb] text-white rounded-full flex items-center justify-center shadow-2xl shadow-primary/40 hover:scale-110 active:scale-95 transition-all z-50"
      >
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>
      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#f2f4f6]/50 backdrop-blur-sm">
          <div className="glass-modal w-full max-w-4xl max-h-[921px] overflow-hidden rounded-[2rem] shadow-2xl flex flex-col">
            <div className="p-8 flex justify-between items-center bg-[#f2f4f6]/50">
              <div>
                <h2 className="text-2xl font-black text-[#004ac6] tracking-tighter headline">Tạo đơn hàng mới</h2>
              </div>
              <button className="w-10 h-10 rounded-[0.75rem] flex items-center justify-center hover:bg-[#e6e8ea] transition-colors"
                onClick={() => setOpen(false)}>
                <span className="material-symbols-outlined text-outline">close</span>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 grid grid-cols-1 md:grid-cols-12 gap-10">
              <div className="md:col-span-8 space-y-10">
                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg headline flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#004ac6]">person</span>
                      Thông tin khách hàng
                    </h3>
                    <button className="text-sm font-semibold text-[#004ac6] hover:underline">Thêm khách mới</button>
                  </div>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-[#004ac6] transition-colors">search</span>
                    <input className="w-full pl-12 pr-4 py-4 bg-[#e6e8ea] border-none rounded-xl focus:ring-2 focus:ring-[#004ac6]/20 focus:bg-[#ffffff] transition-all text-[#191c1e]" placeholder="Nhập SĐT hoặc Tên khách hàng..." type="text" 
                    value={form.customer}
                    onChange={(e) => handleChange("customer", e.target.value)}
                    />
                  </div>
                </section>
                <section className="space-y-6">
                  <h3 className="font-bold text-lg headline flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#004ac6]">local_laundry_service</span>
                    Dịch vụ &amp; Phân loại
                  </h3>
                  <div className="grid grid-cols-4 gap-3">
                    <button className="flex flex-col items-center justify-center p-4 rounded-xl bg-[#004ac6] text-white shadow-lg shadow-[#004ac6]/20 transition-all"
                    onClick={() => handleChange("service", "wash")}
                    >
                      <span className="material-symbols-outlined mb-2">wash</span>
                      <span className="text-xs font-bold uppercase tracking-widest">Giặt</span>
                    </button>
                    <button className="flex flex-col items-center justify-center p-4 rounded-xl bg-[#ffffff] text-[#191c1e] hover:bg-[#e6e8ea] transition-all"
                    onClick={() => handleChange("service", "wash")}>
                      <span className="material-symbols-outlined mb-2 text-primary">vaping_rooms</span>
                      <span className="text-xs font-bold uppercase tracking-widest">Hấp</span>
                    </button>
                    <button className="flex flex-col items-center justify-center p-4 rounded-xl bg-[#ffffff] text-[#191c1e] hover:bg-[#e6e8ea] transition-all"
                    onClick={() => handleChange("service", "wash")}>
                      <span className="material-symbols-outlined mb-2 text-primary">opacity</span>
                      <span className="text-xs font-bold uppercase tracking-widest">Tẩy</span>
                    </button>
                    <button className="flex flex-col items-center justify-center p-4 rounded-xl bg-[#ffffff] text-[#191c1e] hover:bg-[#e6e8ea] transition-all"
                    onClick={() => handleChange("service", "wash")}>
                      <span className="material-symbols-outlined mb-2 text-primary">iron</span>
                      <span className="text-xs font-bold uppercase tracking-widest">Ủi</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-[#505f76] ml-1">Loại đồ</label>
                      <select className="w-full p-4 bg-[#e6e8ea] border-none rounded-xl focus:ring-2 focus:ring-[#004ac6]/20">
                        <option>Đồ mỏng / Hàng ngày</option>
                        <option>Đồ dày / Áo khoác</option>
                        <option>Chăn ga / Rèm cửa</option>
                        <option>Đồ cao cấp / Lụa</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-[#505f76] ml-1">Trọng lượng (kg)</label>
                      <div className="relative">
                        <input className="w-full p-4 bg-[#e6e8ea] border-none rounded-xl focus:ring-2 focus:ring-[#004ac6]/20" step="0.1" type="number" 
                        value={form.weight}
                        onChange={(e) => handleChange("weight", Number(e.target.value))} />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-[#737686]">KG</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#505f76] ml-1">
                      Thời gian nhận đồ
                    </label>

                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#737686]">
                        schedule
                      </span>

                      <input
                        type="datetime-local"
                        className="w-full pl-12 pr-4 py-4 bg-[#e6e8ea] border-none rounded-xl focus:ring-2 focus:ring-[#004ac6]/20 focus:bg-[#ffffff] transition-all text-[#191c1e]"
                        value={form.pickupTime}
                        onChange={(e) => handleChange("pickupTime", e.target.value)}
                      />
                    </div>
                  </div>
                </section>
                <section className="space-y-4">
                  <textarea className="w-full p-4 bg-[#e6e8ea] border-none rounded-xl focus:ring-2 focus:ring-[#004ac6]/20 h-24 text-sm" placeholder="Ghi chú đặc biệt (Ví dụ: Vết bẩn cà phê ở cổ áo...)"
                  value={form.note}
                  onChange={(e) => handleChange("note", e.target.value)}></textarea>
                </section>
              </div>
              <div className="md:col-span-4 space-y-6">
                <div className="bg-[#f2f4f6] rounded-[1.5rem] p-6 space-y-6">
                  <h3 className="font-bold text-lg headline text-[#191c1e]">Tóm tắt đơn hàng</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#505f76]">Dịch vụ giặt (3.0kg)</span>
                      <span className="font-semibold">20.000đ</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#505f76]">Sấy khô tự động</span>
                      <span className="font-semibold">15.000đ</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#505f76]">Phí xử lý gấp (20%)</span>
                      <span className="font-semibold text-[#784b00]">+7.000đ</span>
                    </div>
                    <div className="pt-4 border-t border-[#c3c6d7]/30">
                      <div className="flex justify-between items-end">
                        <span className="text-sm font-bold">Tổng dự kiến</span>
                        <span className="text-2xl font-black text-[#004ac6] tracking-tight headline">42.000đ</span>
                      </div>
                      <p className="text-[10px] text-[#505f76] mt-2 leading-tight">Chính sách: Đơn dưới 3kg tính tối thiểu 20.000đ.</p>
                    </div>
                  </div>
                  <div className="space-y-4 pt-4">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#505f76] mb-2 block">Giao nhận</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button className="py-2 text-xs font-bold rounded-lg bg-[#004ac6] text-white">Tự đến lấy</button>
                        <button className="py-2 text-xs font-bold rounded-lg bg-[#e6e8ea] text-[#505f76] hover:bg-[#e0e3e5] transition-colors">Giao tận nơi</button>
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#505f76] mb-2 block">Thanh toán</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button className="py-2 text-xs font-bold rounded-lg bg-[#e0e3e5] text-[#004ac6]">Tiền mặt</button>
                        <button className="py-2 text-xs font-bold rounded-lg bg-[#e6e8ea] text-[#505f76] hover:bg-[#e0e3e5] transition-colors">Chuyển khoản</button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <button className="w-full py-4 rounded-xl bg-gradient-to-r from-[#004ac6] to-[#2563eb] text-white font-bold text-lg shadow-xl shadow-[#004ac6]/30 hover:scale-[0.98] transition-all">
                    Xác nhận tạo đơn
                  </button>
                  <button className="w-full py-3 rounded-xl text-[#505f76] font-semibold text-sm hover:bg-[#f2f4f6] transition-all"
                    onClick={() => setOpen(false)}>
                    Hủy bỏ &amp; Thoát
                  </button>
                </div>
                <div className="p-4 rounded-xl bg-[#ffffff] flex items-center gap-3">
                  <img alt="Nhân viên" className="w-10 h-10 rounded-full object-cover" data-alt="portrait of a professional laundry service worker with a friendly smile in a clean workshop background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBamx7q_RVbYqaP0LD3A8Ji87RwBgMB7eyvLMTwUzQafOxvsIng_UxchDAaIupNW3RymE5WdlE2kPx9S8WnWlHxEfMbZ1caNMEnK47kV4zKUlCYRSW7HsPshUUbVUsPeKCV3SakTxt3a2M72XuuG0_hs7QGICEXaFFtRANsx2FhhDBjRXy_rsxdNtOarULE8jXsUdWice9MSWy_dFZe21f_TGWK0ku4ZmLkZbgHfXyqLlFmepTEBTVKh6u129IgyJerUAbgcsDVw04" />
                  <div>
                    <p className="text-[10px] text-[#505f76] uppercase font-bold tracking-widest">Nhân viên tạo</p>
                    <p className="text-sm font-bold">Minh Anh - Quầy 01</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default FAB