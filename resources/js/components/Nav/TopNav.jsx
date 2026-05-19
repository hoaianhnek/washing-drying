import React, { useState, useRef, useEffect } from "react";

function TopNav({ setIsOpen }) {
    const [open, setOpen] = useState(false);
    const [path, setPath] = useState("/");
    const ref = useRef();

    // 👉 lấy URL hiện tại
    useEffect(() => {
        setPath(window.location.pathname);
    }, []);

    // click outside để đóng dropdown
    useEffect(() => {
        function handleClickOutside(e) {
            if (ref.current && !ref.current.contains(e.target)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // 👉 xác định trang
    const isDashboard = path === "/" || path === "/dashboard";

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-[#f7f9fb] flex justify-between items-center px-4 md:px-8 h-16 shadow-md">

            {/* LEFT */}
            <div className="flex items-center gap-4 md:gap-8">

                {/* Mobile menu */}
                <button
                    onClick={() => setIsOpen(true)}
                    className="lg:hidden"
                >
                    <span className="material-symbols-outlined">menu</span>
                </button>

                {/* Logo (active nếu là dashboard) */}
                <span
                    className={`text-lg md:text-xl font-black tracking-tighter cursor-pointer text-[#004ac6]`}
                    onClick={() => (window.location.href = "/")}
                >
                    Giặt Sấy Tiện Lợi
                </span>
            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-2 md:gap-4 relative">

                {/* Icons */}
                <span className="material-symbols-outlined cursor-pointer text-slate-600">
                    notifications
                </span>

                <span className="material-symbols-outlined cursor-pointer text-slate-600 hidden sm:block">
                    settings
                </span>

                {/* Button */}
                <button className="hidden sm:block bg-gradient-to-r from-primary to-primary-container text-white px-4 md:px-6 py-2 rounded-full text-sm">
                    Tạo đơn hàng
                </button>

                {/* Avatar */}
                <div className="relative" ref={ref}>
                    <img
                        onClick={() => setOpen(!open)}
                        src="https://i.pravatar.cc/40"
                        alt="avatar"
                        className="w-9 h-9 md:w-10 md:h-10 rounded-full cursor-pointer border-2 border-white shadow"
                    />

                    {open && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border py-2">

                            <div className="px-4 py-2 border-b">
                                <p className="text-sm font-semibold">Anh Truong</p>
                                <p className="text-xs text-gray-500">admin@gmail.com</p>
                            </div>

                            <button className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">
                                Hồ sơ
                            </button>

                            <button className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">
                                Cài đặt
                            </button>

                            <button className="w-full text-left px-4 py-2 hover:bg-red-100 text-red-500 text-sm">
                                Đăng xuất
                            </button>
                        </div>
                    )}
                </div>

            </div>
        </nav>
    );
}

export default TopNav;