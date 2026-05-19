import { useEffect, useState } from "react";
import serviceService from "../../../../services/serviceService";

export default function ServiceCategoryTabs({ 
    categories = [],
    activeId,
    onChange
}) {
    return (
        <div className="flex items-center gap-1 bg-[#eceef0] rounded-[0.75rem] p-1.5 w-max">
            {categories.map((item) => (
                <button
                    key={item.id}
                    onClick={() => onChange && onChange(item.id)}
                    className={`px-8 py-2.5 rounded-[0.75rem] text-sm font-bold transition-all
                        ${activeId === item.id
                            ? "bg-white text-[#004ac6] shadow-sm"
                            : "text-slate-500 hover:bg-[#f2f4f6]"
                        }`}
                >
                    {item.name}
                </button>
            ))}
        </div>
    );
}