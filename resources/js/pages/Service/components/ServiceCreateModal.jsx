import { useState, useEffect } from "react";
import serviceService from "../../../../services/serviceService";

export default function ServiceCreateModal({ 
    open, 
    onClose, 
    onSuccess, 
    initialData,
    categories = []
}) {

    const defaultForm = {
        name: "",
        category_id: "",
        base_price: "",
        duration_hours: "",
        min_weight: "",
        fixed_price: "",
        special_items: []
    };

    const [form, setForm] = useState(defaultForm);
    const [loading, setLoading] = useState(false);

    // 🔹 set default category khi mở create
    useEffect(() => {
        if (initialData) {
            setForm({
                name: initialData.name || "",
                category_id: initialData.category_id || "",
                base_price: initialData.base_price || "",
                duration_hours: initialData.duration_hours || "",
                min_weight: initialData.min_weight || "",
                fixed_price: initialData.fixed_price || "",
                special_items: initialData.special_items || []
            });
        } else if (!initialData && categories.length > 0) {
            setForm(prev => ({
                ...prev,
                category_id: categories[0].id
            }));
        } else {
            setForm(defaultForm);
        }
    }, [categories, initialData, open]);
    
    const handleChange = (e) => {
        console.log(form)
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAddItem = () => {
        setForm(prev => ({
            ...prev,
            special_items: [...prev.special_items, { name: "", price: "" }]
        }));
    };

    const handleChangeItem = (index, field, value) => {
        const items = [...form.special_items];
        items[index][field] = value;
        setForm(prev => ({ ...prev, special_items: items }));
    };

    const handleRemoveItem = (index) => {
        const items = form.special_items.filter((_, i) => i !== index);
        setForm(prev => ({ ...prev, special_items: items }));
    };

    const handleSubmit = async () => {
        try {
            setLoading(true);

            if (initialData) {
                await serviceService.update(initialData.id, {
                    ...form,
                    base_price: form.base_price || 0,
                });
            } else {
                await serviceService.create({
                    ...form,
                    base_price: form.base_price || 0,
                });
            }

            onSuccess();
            handleClose();

        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        setForm(defaultForm);   // 🔥 reset form
        onClose();
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50"
            onClick={handleClose}>
            
            <div className="bg-[#ffffff] max-w-[95%] w-[900px] rounded-[2rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300"
                onClick={(e) => e.stopPropagation()}>

                {/* Header */}
                <div className="px-8 py-6 border-b border-[#c3c6d7]/10 flex justify-between items-center bg-white">
                    <h3 className="text-xl font-headline font-bold text-[#191c1e]">
                        {initialData ? "Cập nhật dịch vụ" : "Thêm dịch vụ"}
                    </h3>
                    <button className=" hover:bg-slate-100 transition-colors text-slate-400"
                        onClick={handleClose}>
                        <span className="material-symbols-outlined" data-icon="close">close</span>
                    </button>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto px-8 pb-10 space-y-10 no-scrollbar max-h-[calc(95vh_-_70px_-_97px)] overflow-auto">

                    {/* Section 1: Basic Information */}
                    <section>
                        <div className="flex items-center gap-2 mb-6">
                            <span className="text-xs font-bold tracking-[0.1em] text-[#004ac6] uppercase">01. Thông tin cơ bản</span>
                            <div className="h-[1px] flex-1 bg-[#e0e3e5]"></div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-xs font-bold tracking-wider text-[#434655] uppercase ml-1">Tên dịch vụ</label>
                                <input className="w-full bg-[#e6e8ea] border-none rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-[#004ac6]/20 focus:bg-[#ffffff] transition-all text-[#191c1e] font-medium outline-none" 
                                placeholder="VD: Sấy nhanh, Giặt hấp cao cấp..." 
                                type="text" 
                                name="name"
                                value={form.name}
                                onChange={handleChange} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold tracking-wider text-[#434655] uppercase ml-1">Phân loại</label>
                                <div className="relative">
                                    <select className="w-full bg-[#e6e8ea] border-none rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-[#004ac6]/20 focus:bg-[#ffffff] transition-all text-[#191c1e] font-medium appearance-none outline-none"
                                    name="category_id"
                                    value={form.category_id}
                                    onChange={handleChange}>
                                        {categories.map((item) => (
                                            <option key={item.id} value={item.id}>
                                                {item.name}
                                            </option>
                                        ))}
                                    </select>
                                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#434655]">expand_more</span>
                                </div>
                            </div>
                        </div>
                    </section>
                    
                    {/* Section 2: Tiered Pricing */}
                    <section>
                        <div className="flex items-center gap-2 mb-6">
                            <span className="text-xs font-bold tracking-[0.1em] text-[#004ac6] uppercase">02. Cấu hình giá theo khối lượng</span>
                            <div className="h-[1px] flex-1 bg-[#e0e3e5]"></div>
                        </div>
                        <div className="bg-[#f2f4f6] rounded-[0.75rem] p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="space-y-2">
                                <label className="text-xs font-bold tracking-wider text-[#434655] uppercase ml-1">Giá cơ bản (VND/kg)</label>
                                <div className="relative">
                                    <input className="w-full bg-[#ffffff] border-none rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-[#004ac6]/20 transition-all text-[#191c1e] font-bold text-lg outline-none" type="text" 
                                    name="base_price"
                                    value={form.base_price}
                                    onChange={handleChange}
                                    placeholder="Giá/kg" />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#434655] text-sm font-semibold">đ/kg</span>
                                </div>
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-xs font-bold tracking-wider text-[#434655] uppercase ml-1">Quy tắc tối thiểu</label>
                                <div className="flex items-center gap-4 bg-[#ffffff] rounded-xl px-4 py-3 border border-[#c3c6d7]/10">
                                    <span className="text-[#434655] text-sm font-medium">Nếu khối lượng dưới</span>
                                    <input className="w-16 text-center bg-[#e6e8ea] border-none rounded-lg py-1.5 focus:ring-2 focus:ring-[#004ac6]/20 font-bold outline-none" type="text" 
                                    name="min_weight"
                                    value={form.min_weight}
                                    onChange={handleChange}
                                    placeholder="kg tối thiểu" />
                                    <span className="text-[#434655] text-sm font-medium">kg, tính giá cố định</span>
                                    <input className="flex-1 bg-[#e6e8ea] border-none rounded-lg py-1.5 px-3 focus:ring-2 focus:ring-[#004ac6]/20 font-bold text-[#004ac6] outline-none" type="text" 
                                    name="fixed_price"
                                    value={form.fixed_price}
                                    onChange={handleChange} />
                                    <span className="text-[#434655] text-sm font-semibold">đ</span>
                                </div>
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-xs font-bold tracking-wider text-[#434655] uppercase ml-1">Thời gian dự kiến hoàn thành</label>
                                <div className="flex items-center gap-4 bg-[#ffffff] rounded-xl px-4 py-3 border border-[#c3c6d7]/10">
                                    <span className="text-[#434655] text-sm font-medium">Số giờ</span>
                                    <input className="flex-1 bg-[#e6e8ea] border-none rounded-lg py-1.5 px-3 focus:ring-2 focus:ring-[#004ac6]/20 font-bold text-[#004ac6] outline-none" type="text" 
                                    name="duration_hours"
                                    value={form.duration_hours}
                                    onChange={handleChange}
                                    placeholder="Số giờ tối thiểu để hoàn thành" />
                                    <span className="text-[#434655] text-sm font-semibold">h</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 3: Special Items */}
                    <section>
                        <div className="flex justify-between items-center mb-6">
                            <div className="flex items-center gap-2 flex-1">
                                <span className="text-xs font-bold tracking-[0.1em] text-[#004ac6] uppercase">03. Đồ đặc biệt (Giá cố định)</span>
                                <div className="h-[1px] flex-1 bg-[#e0e3e5]"></div>
                            </div>
                            <button className="ml-4 flex items-center gap-2 px-4 py-2 bg-[#d0e1fb] text-[#54647a] rounded-[0.75rem] hover:bg-[#38485d]/10 transition-all group"
                            onClick={handleAddItem}>
                                <span className="material-symbols-outlined text-[20px]">add</span>
                                <span className="text-sm font-bold">Thêm mặt hàng</span>
                            </button>
                        </div>
                        <div className="space-y-4">
                            {/* Item Header */}
                            <div className="grid grid-cols-12 gap-4 px-6 text-xs font-bold tracking-widest text-[#434655]/60 uppercase">
                                <div className="col-span-6">Tên mặt hàng đặc biệt</div>
                                <div className="col-span-3 text-right">Đơn giá (đ/cái)</div>
                                <div className="col-span-3"></div>
                            </div>
                            {form.special_items.length === 0 && (
                                <div className="text-slate-400 text-sm">
                                    Chưa có mặt hàng
                                </div>
                            )}
                            {/* Item Row 1  */}
                            {form.special_items.map((item, index) => (
                                <div key={index} className="grid grid-cols-12 gap-4 px-6 py-4 bg-[#ffffff] rounded-xl items-center hover:bg-[#e6e8ea] transition-colors group">
                                    <div className="col-span-6 flex items-center gap-3">
                                        <span className="material-symbols-outlined text-[#2563eb]">apparel</span>
                                        <input className="bg-transparent border-none p-0 focus:ring-0 font-semibold text-[#191c1e] w-full" 
                                        type="text" value={item.name}
                                        onChange={(e) => handleChangeItem(index, "name", e.target.value)} />
                                    </div>
                                    <div className="col-span-3">
                                        <div className="flex items-center justify-end">
                                            <input className="bg-[#f2f4f6] border-none rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-[#004ac6]/20 text-right font-bold text-[#191c1e] w-24" type="text" 
                                            value={item.price}
                                            onChange={(e) => handleChangeItem(index, "price", e.target.value)} />
                                        </div>
                                    </div>
                                    <div className="col-span-3 flex justify-end">
                                        <button className="p-2 text-[#434655]/40 hover:text-[#ba1a1a] transition-colors"
                                        onClick={() => handleRemoveItem(index)}>
                                            <span className="material-symbols-outlined">delete_outline</span>
                                        </button>
                                    </div>
                                </div>
                            ))}
                            
                            {/* Empty State Indicator / Prompt */}
                            <div className="py-6 border-2 border-dashed border-[#c3c6d7]/30 rounded-xl flex flex-col items-center justify-center text-[#434655]/40 gap-2">
                                <span className="material-symbols-outlined text-3xl">info</span>
                                <p className="text-xs font-medium tracking-tight">Các mặt hàng này sẽ được tính phí cố định và không cộng vào cân nặng tổng.</p>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Modal Footer Actions */}
                <div className="px-8 py-6 bg-[#eceef0] border-t border-[#c3c6d7]/10 flex items-center justify-center">
                    <button className="px-8 py-3 rounded-[0.75rem] font-bold text-[#434655] hover:bg-[#e6e8ea] transition-all"
                    onClick={onClose}>
                        Hủy bỏ
                    </button>
                    <button className="px-10 py-3 rounded-[0.75rem] font-bold text-[#ffffff] bg-gradient-to-r from-[#004ac6] to-[#2563eb] shadow-lg shadow-[#004ac6]/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    onClick={handleSubmit}
                    disabled={loading}>
                        {loading ? "Đang lưu..." : "Lưu cấu hình"}
                    </button>
                </div>
            </div>
        </div>
    );
}