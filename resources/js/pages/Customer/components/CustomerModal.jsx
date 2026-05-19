import { useState } from "react";

export default function CustomerModal({ open, onClose, onSubmit }) {
    const defaultFrom = {
        name: "",
        number_phone: "",
        classify: 1,
        note: "",
    }
    const [form, setForm] = useState(defaultFrom);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 bg-black/30 flex items-center justify-center z-50"
            onClick={onClose}
        >
            <div
                className="bg-[#ffffff] w-full max-w-2xl rounded-[2rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="px-8 py-6 border-b border-[#c3c6d7]/10 flex justify-between items-center bg-white">
                    <h3 className="text-xl font-headline font-bold text-[#191c1e]">Tạo thông tin khách hàng</h3>
                    <button className=" hover:bg-slate-100 transition-colors text-slate-400"
                        onClick={onClose}>
                        <span className="material-symbols-outlined" data-icon="close">close</span>
                    </button>
                </div>
                <form className="p-8 space-y-6 max-h-[80vh] overflow-y-auto custom-scrollbar">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-1">Họ và tên</label>
                            <input
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Nhập tên khách hàng"
                                className="w-full bg-[#f2f4f6] border-none focus:ring-2 focus:ring-[#004ac6]/20 rounded-xl px-4 py-3 text-sm font-medium"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-1">Số điện thoại</label>
                            <input
                                name="number_phone"
                                value={form.number_phone}
                                onChange={handleChange}
                                placeholder="+84 ..."
                                type="tel"
                                className="w-full bg-[#f2f4f6] border-none focus:ring-2 focus:ring-[#004ac6]/20 rounded-xl px-4 py-3 text-sm font-medium"
                            />
                        </div>
                    </div>
                    <div className="pt-4 border-t border-outline-variant/10">
                        <h4 className="text-sm font-bold text-on-surface mb-4 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-lg" data-icon="settings_suggest">settings_suggest</span>
                            Sở thích cá nhân
                        </h4>
                        <div className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-1">Ghi chú</label>
                                <textarea
                                    name="note"
                                    value={form.note}
                                    onChange={handleChange}
                                    placeholder="Ví dụ: Ưu tiên loại không mùi (scent-free detergent)"
                                    className="w-full bg-[#f2f4f6] border-none focus:ring-2 focus:ring-[#004ac6]/20 rounded-xl px-4 py-3 text-sm font-medium"
                                />
                            </div>
                        </div>
                    </div>
                </form>
                <div className="px-8 py-6 bg-slate-50 flex items-center justify-end gap-3 border-t border-[#c3c6d7]/10">
                    <button className="px-6 py-2.5 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-200/50 transition-colors"
                        onClick={onClose}>
                        Hủy
                    </button>
                    <button className="px-8 py-2.5 bg-gradient-to-r from-[#004ac6] to-[#2563eb] text-white rounded-xl text-sm font-bold shadow-lg shadow-[#004ac6]/20 hover:opacity-90 transition-opacity"
                        onClick={() => {
                            onSubmit(form);
                            setForm(defaultFrom);
                            onClose();
                        }}>
                        Lưu thay đổi
                    </button>
                </div>
            </div>
        </div>
    );
}