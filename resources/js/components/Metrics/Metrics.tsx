function Metrics() {
    const data = [
        { title: "Tổng đơn hôm nay", icon: "receipt_long", value: "142", sub: "+12%" },
        { title: "Doanh thu", icon: "payments", value: "2.840.000₫", sub: "+420.000₫" },
        { title: "Máy hoạt động", icon: "precision_manufacturing", value: "18/24", sub: "" },
    ];

    return (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.map((item, i) => (
                <div
                    key={i}
                    className="bg-[#ffffff] rounded-[0.75rem] p-8 transition-all hover:shadow-2xl hover:shadow-primary/5 group"
                >
                    <div className="flex justify-between items-start mb-4">
                        <span className="font-[Inter] text-[10px] font-bold uppercase tracking-[0.15em] text-[#54647a]">{item.title}</span>
                        <span className="material-symbols-outlined text-[#004ac6] group-hover:scale-110 transition-transform">{item.icon}</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <h3 class="text-4xl font-headline font-extrabold tracking-tighter text-on-surface">{item.value}</h3>
                        <span class="text-[#004ac6] text-xs font-bold">{item.sub}</span>
                    </div>
                </div>
            ))}
        </section>
    );
}

export default Metrics;