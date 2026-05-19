import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import customerService from "../../../services/customerService";
import CustomerModal from "./components/CustomerModal"
import CustomerRow from "./components/CustomerRow";
import CustomerTable from "./components/CustomerTable";

export default function Customers() {
    const navigate = useNavigate();
    const [customers, setCustomers] = useState([]);
    const [openModal, setOpenModal] = useState(false);

    useEffect(() => {
        loadCustomers();
    }, []);

    const loadCustomers = async () => {
        try {
            const data = await customerService.getAll();
            setCustomers(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleCreate = async (form) => {
        try {
            await customerService.create(form);

            // reload list
            loadCustomers();

            // reset + đóng modal
            setForm({
                name: "",
                number_phone: "",
                classify: 1,
                note: ""
            });
            setOpenModal(false);

        } catch (err) {
            console.error(err);
        }
    };

    return (
        <>
            <div className="flex items-end justify-between">
                <div>
                    <nav className="flex space-x-2 text-xs font-label uppercase tracking-widest text-slate-400 mb-2">
                        <span>Thư mục</span>
                        <span>/</span>
                        <span className="text-[#004ac6] font-bold">Quản lý Khách hàng</span>
                    </nav>
                    <h1 className="text-4xl font-extrabold text-[#191c1e]">Khách hàng Toàn cầu</h1>
                    <p className="text-[#434655] max-w-md mt-2 font-body text-sm leading-relaxed">Quản lý sức khỏe mối quan hệ thông qua luồng dịch vụ lưu trú tinh khiết.</p>
                </div>
                <div className="flex space-x-3">
                    <button className="flex items-center px-4 py-2 bg-[#f2f4f6] text-[#191c1e] rounded-xl font-label text-xs font-bold uppercase tracking-wider hover:bg-[#e6e8ea] transition-all">
                        <span className="material-symbols-outlined text-lg mr-2" data-icon="filter_list">filter_list</span>
                        Bộ lọc
                    </button>
                    <button className="flex items-center px-4 py-2 bg-[#004ac6] text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-all"
                        onClick={() => setOpenModal(true)} >
                        <span className="material-symbols-outlined text-lg mr-2">
                            person_add
                        </span>
                        Thêm khách hàng
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-12 gap-8 items-start">
                <div className="col-span-12 bg-[#ffffff] rounded-[0.75rem] p-0 overflow-hidden">
                    <div className="overflow-x-auto">
                        <CustomerTable customers={customers} />
                    </div>
                </div>
                
            </div>
            <CustomerModal
                open={openModal}
                onClose={() => setOpenModal(false)}
                onSubmit={handleCreate}
            />
        </>
    )
}