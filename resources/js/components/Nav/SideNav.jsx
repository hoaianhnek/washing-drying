import React, { useState, useEffect } from "react";

function SideNav({ isOpen, setIsOpen }) {
    const [path, setPath] = useState(window.location.pathname);

    useEffect(() => {
        const handlePop = () => setPath(window.location.pathname);
        window.addEventListener("popstate", handlePop);
        return () => window.removeEventListener("popstate", handlePop);
    }, []);

    const menus = [
        { key: "dashboard", icon: "dashboard", label: "Bảng điều khiển", path: "/" },
        { key: "orders", icon: "local_laundry_service", label: "Đơn đang xử lý", path: "/orders" },
        { key: "inventory", icon: "inventory_2", label: "Kho hàng", path: "/inventory" },
        { key: "customers", icon: "groups", label: "Khách hàng", path: "/customers" },
        { key: "report", icon: "analytics", label: "Báo cáo", path: "/report" },
        { key: "services", icon: "dry_cleaning", label: "Dịch vụ", path: "/services" },
    ];

    const navigate = (to) => {
        window.history.pushState({}, "", to);
        setPath(to);
        if (setIsOpen) setIsOpen(false);

        // 🔥 trigger re-render global (cho TopNav / Content)
        window.dispatchEvent(new Event("popstate"));
    };

    return (
        <>
            {/* DESKTOP */}
            <aside className="pt-16 hidden lg:flex flex-col h-screen w-64 fixed left-0 top-0 bg-[#f2f4f6] py-8 z-30 shadow-xl shadow-black/10">
                <nav className="flex-1 flex flex-col space-y-1">
                    {menus.map((item) => (
                        <button
                            key={item.key}
                            onClick={() => navigate(item.path)}
                            className={`flex items-center gap-3 px-6 py-3 text-sm uppercase transition-all
                            ${
                                path === item.path
                                    ? "text-[#004ac6] font-bold border-l-4 border-[#004ac6] bg-white shadow-md"
                                    : "text-slate-600 hover:text-[#004ac6] hover:bg-[#e6e8ea]"
                            }`}
                        >
                            <span className="material-symbols-outlined">
                                {item.icon}
                            </span>
                            {item.label}
                        </button>
                    ))}
                </nav>
            </aside>

            {/* MOBILE OVERLAY */}
            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                />
            )}

            {/* MOBILE */}
            <aside
                className={`fixed top-0 left-0 h-full w-64 bg-white z-50 shadow-xl transform transition-all duration-300 lg:hidden
                ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
                <div className="pt-16 py-6">
                    <nav className="flex flex-col space-y-1">
                        {menus.map((item) => (
                            <button
                                key={item.key}
                                onClick={() => navigate(item.path)}
                                className={`flex items-center gap-3 px-6 py-3 text-sm uppercase transition-all
                                ${
                                    path === item.path
                                        ? "text-[#004ac6] font-bold border-l-4 border-[#004ac6] bg-gray-100"
                                        : "text-slate-600 hover:bg-gray-100"
                                }`}
                            >
                                <span className="material-symbols-outlined">
                                    {item.icon}
                                </span>
                                {item.label}
                            </button>
                        ))}
                    </nav>
                </div>
            </aside>
        </>
    );
}

export default SideNav;