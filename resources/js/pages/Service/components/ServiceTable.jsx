import React from "react";

export default function ServiceTable({ services, onEdit, onDelete }) {

    const categoryConfig = {
        "Giặt + Sấy": { icon: "waves", color: "bg-blue-50 text-blue-600" },
        "Giặt": { icon: "local_laundry_service", color: "bg-blue-50 text-blue-600" },
        "Sấy": { icon: "local_fire_department", color: "bg-orange-50 text-orange-600" },
        "Hấp": { icon: "air", color: "bg-purple-50 text-purple-600" },
        "Tẩy": { icon: "shutter_speed", color: "bg-red-50 text-red-600" },
        "Ủi": { icon: "iron", color: "bg-amber-50 text-amber-600" }
    };

    if (!services.length) {
        return (
            <div className="text-center py-10 text-slate-400">
                Không có dịch vụ
            </div>
        );
    }

    return (
        <table className="w-full text-left">
            <thead className="border-b border-[#c3c6d7]/10">
                <tr>
                    <th className="pb-4 text-[10px] uppercase tracking-widest font-bold text-slate-400">Tên dịch vụ</th>
                    <th className="pb-4 text-[10px] uppercase tracking-widest font-bold text-slate-400">Xử lý dự kiến</th>
                    <th className="pb-4 text-[10px] uppercase tracking-widest font-bold text-slate-400">Giá cơ bản</th>
                    <th className="pb-4 text-[10px] uppercase tracking-widest font-bold text-slate-400">Trạng thái</th>
                    <th className="pb-4 text-right"></th>
                </tr>
            </thead>

            <tbody className="divide-y divide-[#c3c6d7]/5">
                {services.map((item) => {
                    const config = categoryConfig[item.category?.name] || {
                        icon: "category",
                        color: "bg-gray-50 text-gray-400"
                    };

                    return (
                        <React.Fragment key={item.id}>

                            {/* 🔹 DÒNG CHA */}
                            <tr className="group hover:bg-surface-container-low transition-colors">
                                <td className="py-5">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${config.color}`}>
                                            <span className="material-symbols-outlined">
                                                {config.icon}
                                            </span>
                                        </div>
                                        <span className="font-bold text-[#191c1e]">
                                            {item.name}
                                        </span>
                                    </div>
                                </td>

                                <td className="py-5 text-sm text-slate-600">
                                    {item.duration_hours || "--"} giờ
                                </td>

                                <td className="py-5 font-bold text-[#004ac6]">
                                    {item.base_price != 0 && `${Number(item.base_price || 0).toLocaleString()}đ/kg`}

                                    {item.min_weight && (
                                        <div className="text-xs text-slate-500 mt-1">
                                            &lt; {item.min_weight}kg →{" "}
                                            {Number(item.fixed_price).toLocaleString()}đ
                                        </div>
                                    )}
                                </td>

                                <td className="py-5">
                                    {item.status === 1 ? (
                                        <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-[0.75rem] bg-[#2563eb]/10 text-[#004ac6] text-[11px] font-bold">
                                            <span className="w-1.5 h-1.5 rounded-[0.75rem] bg-[#004ac6] animate-pulse"></span>
                                            Hoạt động
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-[0.75rem] bg-[#e0e3e5] text-[#434655] text-[11px] font-bold">
                                            Tạm ngưng
                                        </span>
                                    )}
                                </td>

                                <td>
                                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button 
                                        onClick={() => onEdit(item)}
                                        className="w-8 h-8 rounded-[0.75rem] flex items-center justify-center hover:bg-[#e6e8ea] text-slate-500"><span className="material-symbols-outlined text-sm">edit</span></button>
                                        <button 
                                        onClick={() => onDelete(item.id)}
                                        className="w-8 h-8 rounded-[0.75rem] flex items-center justify-center hover:bg-[#ba1a1a]/10 text-[#ba1a1a]"><span className="material-symbols-outlined text-sm">delete</span></button>
                                    </div>
                                </td>
                            </tr>

                            {/* 🔥 DÒNG CON: SPECIAL ITEMS */}
                            {item.special_items?.length > 0 && (
                                <tr className="bg-[#f8fafc]">
                                    <td colSpan="5" className="px-10 py-4">
                                        <div className="flex flex-wrap gap-2">
                                            <div className="flex justify-between items-center mb-2">
                                                <h4 className="text-[10px] font-black uppercase tracking-widest text-[#737686]">Sản phẩm đặc biệt (Giá cố định)</h4>
                                            </div>

                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            
                                            {item.special_items.map((sp, index) => (
                                                <div 
                                                    key={index}
                                                    className="bg-[#ffffff] p-2 rounded-lg flex justify-between items-center group hover:shadow-md transition-all">
                                                    <span className="font-semibold text-[#191c1e]">{sp.name}</span>
                                                    <div className="flex items-center gap-4">
                                                        <span className="font-bold text-[#191c1e]">{Number(sp.price).toLocaleString()}đ</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                    </td>
                                </tr>
                            )}

                        </React.Fragment>
                    )
                }
                )}
            </tbody>
        </table>
    );
}