import CustomerRow from "./CustomerRow";

export default function CustomerTable({ customers }) {
  return (
    <table className="w-full text-left border-collapse">
      <thead>
          <tr className="bg-[#f2f4f6]/50">
              <th className="px-8 py-5 text-xs font-label uppercase tracking-widest text-slate-500 font-bold">Danh tính Khách hàng</th>
              <th className="px-6 py-5 text-xs font-label uppercase tracking-widest text-slate-500 font-bold">Phân loại</th>
              <th className="px-6 py-5 text-xs font-label uppercase tracking-widest text-slate-500 font-bold text-center">Sản lượng</th>
              <th className="px-6 py-5 text-xs font-label uppercase tracking-widest text-slate-500 font-bold">Hoạt động cuối</th>
              <th className="px-8 py-5"></th>
          </tr>
      </thead>
      <tbody className="divide-y-0">
        {customers.map((item) => (
          <CustomerRow key={item.id} item={item} />
        ))}
        {customers.length === 0 && (
            <tr>
                <td colSpan="5" className="text-center text-red-500 py-10">
                    Không có khách hàng
                </td>
            </tr>
        )}
      </tbody>
    </table>
  );
}