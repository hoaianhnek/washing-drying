import { useNavigate } from "react-router-dom";

export default function CustomerRow({ item }) {
	const navigate = useNavigate();

	return (
		<tr
			className="group hover:bg-[#f2f4f6] transition-colors duration-200 cursor-pointer border-b border-[#f2f4f6]/50"
			onClick={() => navigate("/customers/" + item.id)}
		>
			<td className="px-8 py-6">
				<div className="flex items-center">
					<div className="w-10 h-10 rounded-xl overflow-hidden mr-4 border border-[#c3c6d7]/10">
						<img
							className="w-full h-full object-cover"
							src={item.avatar || "https://via.placeholder.com/40"}
						/>
					</div>
					<div>
						<div className="text-sm font-bold text-[#191c1e]">
							{item.name}
						</div>
						<div className="text-xs text-[#434655]">
							{item.number_phone}
						</div>
					</div>
				</div>
			</td>
			<td className="px-6 py-6">
				<span className="px-3 py-1 bg-[#2563eb]/10 text-[#2563eb] text-[10px] font-bold uppercase rounded-full">
					{item.classify == 1 ? "Mới" : "Quay lại"}
				</span>
			</td>
			<td className="px-6 py-6 text-center">
				<div className="text-sm font-bold text-[#191c1e]">
					{item.total_orders || 0}
				</div>
				<div className="text-[10px] text-[#434655] uppercase">
					Tổng đơn
				</div>
			</td>

			<td className="px-6 py-6">
				<div className="text-xs text-[#191c1e]">
					{new Date(item.updated_at).toLocaleDateString("vi-VN")}
				</div>
				<div className="text-[10px] text-[#2563eb] uppercase">
					Hoạt động
				</div>
			</td>

			<td className="px-8 py-6 text-right">
				<span className="material-symbols-outlined">
					chevron_right
				</span>
			</td>
		</tr>
	);
}