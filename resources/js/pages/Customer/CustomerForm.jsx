import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import customerService from "../../../services/customerService";


export default function CustomerForm() {
    const { id } = useParams();
    const [form, setForm] = useState({
        name: "",
        number_phone: "",
        note: "",
        classify: 1,
        avatar: ""
    });

    useEffect(() => {
        if (id) {
            customerService.getById(id).then((data) => {
                setForm({
                    name: data.name || "",
                    number_phone: data.number_phone || "",
                    note: data.note || "",
                    classify: data.classify || 1,
                    avatar: data.avatar || ""
                });
            });
        }
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value
        });
    };

    const handleSubmit = async () => {
        try {
            if (id) {
                await customerService.update(id, form);
                alert("Cập nhật thành công");
            } else {
                await customerService.create(form);
                alert("Tạo mới thành công");
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <>
            <div className="grid grid-cols-12 gap-8 mb-8 items-stretch">
                <div className="col-span-12 lg:col-span-5 bg-[#ffffff] rounded-[0.75rem] p-8 flex flex-col items-center justify-center text-center shadow-sm relative overflow-hidden group">

                    <div className="absolute top-0 right-0 p-6">
                        <span className="px-3 py-1 bg-[#004ac6] text-white text-[10px] font-bold uppercase tracking-widest rounded-[0.75rem] shadow-lg">
                            Premium
                        </span>
                    </div>

                    <div className="w-32 h-32 rounded-[0.75rem] overflow-hidden mb-6 ring-4 ring-[#004ac6]/5 transition-transform duration-500 group-hover:scale-105">
                        <img alt="Julian Sterling" data-alt="Professional headshot of Julian Sterling, a stylish man in his late 30s with a kind smile, neutral grey background, high-end photography" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_ipHgr6WozrSz-3ewQC7QuJXf3ym6l1464GwStOwtdXILwvs3QhJ-tqKmogHdxjS-eghkzthOIxL3qM5aBP07k_ob4RBGms0LkERbx79lJryULedDpXlGL8z5h35hDEsdiiI1KVsNK7yU9fgYX8HRzDXitOy-LTZIcyPGrxiy9UuupT51BUGX33JrAsyh_jQD1ydiVn2GtCSn62XuEotsZ5bhNdZLRnI587Igg5NCS0gDwJgXSEEBc9ldREql4yicr2YM3YmCFRM"/>
                    </div>

                    <h1 className="text-3xl font-extrabold text-[#191c1e] mb-2">
                        Julian Sterling
                    </h1>

                    <div className="flex flex-col gap-1 mb-8">
                        <span className="text-[#434655] text-sm flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined text-[16px]">mail</span>
                            j.sterling@aqueous.com
                        </span>
                        <span className="text-[#434655] text-sm flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined text-[16px]">call</span>
                            +84 902 123 456
                        </span>
                    </div>

                    <div className="flex items-center gap-4 w-full">
                        <button className="flex-1 py-3 px-4 border border-[#c3c6d7]/30 rounded-xl text-[#191c1e] hover:bg-[#f2f4f6] flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined text-[18px]">edit</span>
                            Chỉnh sửa
                        </button>

                        <button className="flex-1 py-3 px-4 bg-gradient-to-r from-[#004ac6] to-[#2563eb] text-white rounded-xl shadow-lg flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined text-[18px]">shopping_basket</span>
                            Đơn mới
                        </button>
                    </div>
                </div>

                <div className="col-span-12 lg:col-span-7 grid grid-cols-2 gap-4">

                    <div className="bg-[#ffffff] p-8 rounded-[0.75rem] shadow-sm border border-[#c3c6d7]/10">
                        <div className="w-12 h-12 rounded-xl bg-[#004ac6]/5 flex items-center justify-center mb-4">
                            <span className="material-symbols-outlined text-[#004ac6]" data-icon="local_laundry_service">local_laundry_service</span>
                        </div>
                        <p className="text-[10px] font-bold uppercase text-[#737686] mb-1">Tổng đơn hàng</p>
                        <h3 className="text-3xl font-extrabold text-[#191c1e]">142</h3>
                    </div>

                    <div className="bg-[#ffffff] p-8 rounded-[0.75rem] shadow-sm border border-[#c3c6d7]/10">
                        <div className="w-12 h-12 rounded-xl bg-[#004ac6]/5 flex items-center justify-center mb-4">
                            <span className="material-symbols-outlined text-[#004ac6]" data-icon="payments">payments</span>
                        </div>
                        <p className="text-[10px] font-bold uppercase text-[#737686] mb-1">Tổng chi tiêu</p>
                        <h3 className="text-3xl font-extrabold text-[#191c1e]">32.5M</h3>
                    </div>

                    <div className="bg-[#ffffff] p-8 rounded-[0.75rem] shadow-sm border border-[#c3c6d7]/10">
                        <div className="w-12 h-12 rounded-xl bg-[#004ac6]/5 flex items-center justify-center mb-4">
                            <span className="material-symbols-outlined text-[#004ac6]" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        </div>
                        <p className="text-[10px] font-bold uppercase text-[#737686] mb-1">Điểm thưởng</p>
                        <h3 className="text-3xl font-extrabold text-[#191c1e]">4,850</h3>
                    </div>

                    <div className="bg-[#ffffff] p-8 rounded-[0.75rem] shadow-sm border border-[#c3c6d7]/10">
                        <div className="w-12 h-12 rounded-xl bg-[#004ac6]/5 flex items-center justify-center mb-4">
                            <span className="material-symbols-outlined text-[#004ac6]" data-icon="trending_up">trending_up</span>
                        </div>
                        <p className="text-[10px] font-bold uppercase text-[#737686] mb-1">Giá trị TB đơn</p>
                        <h3 className="text-3xl font-extrabold text-[#191c1e]">228K</h3>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-12 gap-8">

                <div className="col-span-12 xl:col-span-8 bg-[#ffffff] rounded-[0.75rem] p-8 shadow-sm">
                    <h2 className="text-xl font-bold text-[#191c1e] mb-6">
                        Lịch sử đơn hàng
                    </h2>
                </div>

                <div className="col-span-12 xl:col-span-4 flex flex-col gap-8">

                    <div className="bg-[#ffffff] rounded-[0.75rem] p-8 shadow-sm border border-[#c3c6d7]/10">
                        <h2 className="text-xl font-bold text-[#191c1e] mb-6">
                            Sở thích cá nhân
                        </h2>
                    </div>

                    <div className="bg-gradient-to-br from-[#1e293b] to-[#172554] rounded-[0.75rem] p-8 text-white shadow-xl">

                        <p className="text-[10px] uppercase text-[#94a3b8] mb-6">
                            Thăng hạng thành viên
                        </p>

                        <h3 className="text-2xl font-bold mb-2">
                            VIP Platinum
                        </h3>

                        <div className="w-full bg-white/10 h-2 rounded-[0.75rem] mb-6 overflow-hidden">
                            <div className="bg-[#004ac6] h-full rounded-[0.75rem]" style={{ width: "30%" }} />
                        </div>

                        <p className="text-xs text-[#94a3b8] italic">
                            Sắp đạt mức ưu đãi giảm 15%
                        </p>

                    </div>
                </div>
            </div>
        </>
    );
}