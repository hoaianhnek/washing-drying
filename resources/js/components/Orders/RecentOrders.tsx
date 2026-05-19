function RecentOrders() {
  return (
    <section class="bg-[#f2f4f6] rounded-[0.75rem] p-10">
      <div class="flex justify-between items-center mb-10">
        <div>
          <h2 class="text-2xl font-[Manrope] font-extrabold tracking-tight text-[#191c1e]">Đơn hàng gần đây</h2>
          <p class="text-slate-500 text-sm mt-1">Cập nhật trạng thái thời gian thực cho ca làm việc hiện tại.</p>
        </div>
        <button class="text-[#004ac6] font-bold text-sm hover:underline">Xem tất cả lịch sử</button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full border-separate border-spacing-y-4">
          <thead>
            <tr class="text-left text-[10px] font-bold uppercase tracking-widest text-slate-400">
              <th class="px-6 pb-2">Khách hàng</th>
              <th class="px-6 pb-2">Loại dịch vụ</th>
              <th class="px-6 pb-2">Thời gian còn lại</th>
              <th class="px-6 pb-2">Trạng thái</th>
              <th class="px-6 pb-2">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr class="bg-[#ffffff] transition-all hover:bg-[#e6e8ea] group rounded-xl">
              <td class="px-6 py-4 rounded-l-xl">
                <div class="flex items-center gap-3">
                  <img class="h-10 w-10 rounded-full object-cover" data-alt="chân dung một doanh nhân chuyên nghiệp mặc áo sơ mi trắng tinh khôi đang mỉm cười nhẹ" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEhJwn3q-W76b2syRlUXDBUIF4WTaLczrq5IA46BZ1JCGJE2MV2b9SU2zBWrHa67wHGRhTN7O0_HnZyTM5bS4L-hGHrH1bt-WMHBrUonyv2_W9Yn1RskYtqrZlJIsj2-7QkXcIRigMUGNu7Y9DvoYPyJsv6lQtSkZa-EHXwWoDsR7MasNuxt64Rv8PMb3H1eQxklFRii0IlbzhklWIWXL2rQVhPASPhvcqIrCXN_AZFKbAb7Wqg9WBEa_QqvmH5elc0aTb5LfCdSU" />
                  <div>
                    <p class="font-bold text-sm">Marcus Avery</p>
                    <p class="text-[10px] text-slate-400">Giặt khô cao cấp</p>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <span class="text-xs font-medium px-3 py-1 bg-[#e0e3e5] rounded-full">Ủi Editorial</span>
              </td>
              <td class="px-6 py-4">
                <span class="text-xs font-[Manrope] font-bold">42 Phút</span>
              </td>
              <td class="px-6 py-4">
                <span class="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#2563eb]/10 text-[#004ac6] text-[10px] font-bold uppercase tracking-wider pulse-soft">
                  <span class="h-1.5 w-1.5 rounded-full bg-[#004ac6]"></span>
                  Đang giặt
                </span>
              </td>
              <td class="px-6 py-4 rounded-r-xl">
                <button class="material-symbols-outlined text-slate-400 group-hover:text-[#004ac6] transition-colors">more_vert</button>
              </td>
            </tr>
            <tr class="bg-[#ffffff] transition-all hover:bg-[#e6e8ea] group rounded-xl">
              <td class="px-6 py-4 rounded-l-xl">
                <div class="flex items-center gap-3">
                  <img class="h-10 w-10 rounded-full object-cover" data-alt="cận cảnh một người phụ nữ phong cách đeo kính đang nhìn vào màn hình trong môi trường văn phòng sáng sủa" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDndTHKFMaY60Bx2NMy1UOoHf6hkP_nUdz7SO6MAOmcf4FYlRGq2rDxv39aPSpwyHfB0egnTnyWjqNzVxre2XX9390JIc46CBi0y1XgILmWz8w8PPvxAu7acE3Tqyz1iR1x6HMPHpZJA9ZTMe0Jkc9YwL8Hs2o-PRZaEa1XvF15JB2yo6HlIsByYbdqRIZK-bOQQpV-0a-MVyIrKl7BiL-pTVdHyoSz9_5kL_04cwObfYbdmQstWBPcShCzY2IZDM6Tn2Fnf3jZjGY" />
                  <div>
                    <p class="font-bold text-sm">Elena Rosales</p>
                    <p class="text-[10px] text-slate-400">Giặt &amp; Sấy thường</p>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <span class="text-xs font-medium px-3 py-1 bg-[#e0e3e5] rounded-full">Làm mềm tiêu chuẩn</span>
              </td>
              <td class="px-6 py-4">
                <span class="text-xs font-[Manrope] font-bold">12 Phút</span>
              </td>
              <td class="px-6 py-4">
                <span class="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#2563eb]/20 text-[#004ac6] text-[10px] font-bold uppercase tracking-wider pulse-soft">
                  <span class="h-1.5 w-1.5 rounded-full bg-[#b4c5ff]"></span>
                  Đang sấy
                </span>
              </td>
              <td class="px-6 py-4 rounded-r-xl">
                <button class="material-symbols-outlined text-slate-400 group-hover:text-[#004ac6] transition-colors">more_vert</button>
              </td>
            </tr>
            <tr class="bg-[#ffffff] transition-all hover:bg-[#e6e8ea] group rounded-xl">
              <td class="px-6 py-4 rounded-l-xl">
                <div class="flex items-center gap-3">
                  <img class="h-10 w-10 rounded-full object-cover" data-alt="người phụ nữ chuyên nghiệp tự tin trong trang phục công sở giản dị với phông nền trung tính" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcSY4lrv6Cw6qLehshyDJSHvQy1hNO464RSP44zZrGs_S1GVqzAeb1AtjnZ0X5ojD8iZ6BKMKUsJrJqjRUkgN8coV3SHy126_0Lra9-6Qnq_488wGgsbNwwiyipNucpI38hxapjBAbGFmSG0_-OCOfke7_o7zxglBLEXU3jGJrzVBrMCE1KSk8rT5W9lEYkq3UMRR5lfmbojjhli9KPhRA-trW0En6M0iszCHM82NqIIg-nsdUnL4nYtTkQAa0eUZDmk5NlY-pbMA" />
                  <div>
                    <p class="font-bold text-sm">Julian Chen</p>
                    <p class="text-[10px] text-slate-400">Chuyên gia tẩy vết bẩn</p>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <span class="text-xs font-medium px-3 py-1 bg-[#e0e3e5] rounded-full">Giặt sâu</span>
              </td>
              <td class="px-6 py-4">
                <span class="text-xs font-[Manrope] font-bold">Sẵn sàng</span>
              </td>
              <td class="px-6 py-4">
                <span class="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-outline-variant text-[#191c1e] text-[10px] font-bold uppercase tracking-wider">
                  <span class="h-1.5 w-1.5 rounded-full bg-[#191c1e]"></span>
                  Đã hoàn thành
                </span>
              </td>
              <td class="px-6 py-4 rounded-r-xl">
                <button class="material-symbols-outlined text-slate-400 group-hover:text-[#004ac6] transition-colors">more_vert</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default RecentOrders