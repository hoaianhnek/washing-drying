
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import serviceService from "../../../services/serviceService";
import ServiceCreateModal from "./components/ServiceCreateModal";
import ServiceCategoryTabs from "./components/ServiceCategoryTabs";
import ServiceTable from "./components/ServiceTable";
import useServices from "./hooks/useServices";

export default function Services() {
    const {
        services,
        categories,
        categoryId,
        setCategoryId,
        deleteService,
        loadServices
    } = useServices();
    const navigate = useNavigate();
    const [openModal, setOpenModal] = useState(false);
    const [editingService, setEditingService] = useState(null);
    const [form, setForm] = useState({
        name: "",
        number_phone: "",
        classify: 1,
        note: ""
    });

    const activeCategory = categories.find(c => c.id === categoryId);

    const categoryDesc = {
        "Giặt + Sấy": "Các quy trình giặt nước và giặt máy tiêu chuẩn",
        "Sấy": "Dịch vụ sấy khô nhanh chóng",
        "Hấp": "Giữ form và làm mới quần áo",
        "Tẩy": "Xử lý vết bẩn chuyên sâu",
        "Ủi": "Là phẳng và định hình trang phục"
    };

    const handleEdit = (service) => {
        setEditingService(service);
        setOpenModal(true);
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Bạn có chắc muốn xóa?");
        if (!confirmDelete) return;

        await deleteService(id);
    };

    return (
        <>
            <div className="flex items-end justify-between">
                <div>
                    <nav className="flex space-x-2 text-xs font-label uppercase tracking-widest text-slate-400 mb-2">
                        <span>Thư mục</span>
                        <span>/</span>
                        <span className="text-[#004ac6] font-bold">Quản lý Dịch Vụ</span>
                    </nav>
                    <h1 className="text-4xl font-extrabold text-[#191c1e]">Quản lý Danh mục Dịch vụ</h1>
                </div>
                <div className="flex space-x-3">
                    <button className="flex items-center px-4 py-2 bg-[#004ac6] text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-all"
                        onClick={() => setOpenModal(true)} >
                        <span className="material-symbols-outlined text-lg">
                            add
                        </span>
                        Thêm dịch vụ mới
                    </button>
                </div>
            </div>
            {/* Tabs Navigation */}
            <ServiceCategoryTabs 
                categories={categories}
                activeId={categoryId}
                onChange={setCategoryId}
            />
            {/* Bento Layout for Services */}
            <div className="grid grid-cols-12 gap-8">
                {/* Main Services Table Card */}
                <div className="col-span-12 bg-[#ffffff] rounded-[2rem] p-8 shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-bold font-headline">Nhóm dịch vụ: {activeCategory?.name || "--"}</h3>
                            <p className="text-sm text-slate-500">{categoryDesc[activeCategory?.name] || ""}</p>
                        </div>
                        <span className="px-4 py-1.5 rounded-[0.75rem] bg-[#e6e8ea] text-[11px] font-bold uppercase tracking-wider text-slate-600">{String(services.length).padStart(2, "0")} Dịch vụ</span>
                    </div>
                    <div className="overflow-x-auto">
                        <ServiceTable 
                            services={services}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    </div>
                </div>
            </div>
            {/* Operational Insights */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12">
                <div className="bg-[#ffffff] p-6 rounded-[2rem] flex flex-col items-center text-center space-y-2 border border-slate-100 shadow-sm">
                    <span className="w-12 h-12 rounded-[0.75rem] bg-blue-50 text-blue-600 flex items-center justify-center mb-2">
                        <span className="material-symbols-outlined">waves</span>
                    </span>
                    <p className="text-2xl font-extrabold font-headline text-[#191c1e]">65%</p>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Tỉ trọng Giặt</p>
                </div>
                <div className="bg-[#ffffff] p-6 rounded-[2rem] flex flex-col items-center text-center space-y-2 border border-slate-100 shadow-sm">
                    <span className="w-12 h-12 rounded-[0.75rem] bg-purple-50 text-purple-600 flex items-center justify-center mb-2">
                        <span className="material-symbols-outlined">air</span>
                    </span>
                    <p className="text-2xl font-extrabold font-headline text-[#191c1e]">18%</p>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Tỉ trọng Hấp</p>
                </div>
                <div className="bg-[#ffffff] p-6 rounded-[2rem] flex flex-col items-center text-center space-y-2 border border-slate-100 shadow-sm">
                    <span className="w-12 h-12 rounded-[0.75rem] bg-red-50 text-red-600 flex items-center justify-center mb-2">
                        <span className="material-symbols-outlined">shutter_speed</span>
                    </span>
                    <p className="text-2xl font-extrabold font-headline text-[#191c1e]">12%</p>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Tỉ trọng Tẩy</p>
                </div>
                <div className="bg-[#ffffff] p-6 rounded-[2rem] flex flex-col items-center text-center space-y-2 border border-slate-100 shadow-sm">
                    <span className="w-12 h-12 rounded-[0.75rem] bg-amber-50 text-amber-600 flex items-center justify-center mb-2">
                        <span className="material-symbols-outlined">iron</span>
                    </span>
                    <p className="text-2xl font-extrabold font-headline text-[#191c1e]">5%</p>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Tỉ trọng Ủi</p>
                </div>
            </div>
            <ServiceCreateModal
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setEditingService(null);
                }}
                onSuccess={() => loadServices(categoryId)}
                initialData={editingService}
                categories={categories}
            />
        </>
    )
}