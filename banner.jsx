const PROVINCES = [
  { src: "/Flag_of_Estuaire_Province,_Gabon.svg.png", name: "Estuaire" },
  { src: "/Flag_of_Haut-Ogooué_Province,_Gabon.svg.png", name: "Haut-Ogooué" },
  { src: "/Flag_of_Moyen-Ogooué_Province,_Gabon.svg.png", name: "Moyen-Ogooué" },
  { src: "/Flag_of_Ngounié_Province,_Gabon.svg.png", name: "Ngounié" },
  { src: "/Flag_of_Nyanga_Province,_Gabon.svg.png", name: "Nyanga" },
  { src: "/Flag_of_Ogooué-Ivindo_Province,_Gabon.svg.png", name: "Ogooué-Ivindo" },
  { src: "/Flag_of_Ogooué-Lolo_Province,_Gabon.svg.png", name: "Ogooué-Lolo" },
  { src: "/Flag_of_Ogooué-Maritime_Province,_Gabon.svg.png", name: "Ogooué-Maritime" },
  { src: "/Flag_of_Woleu-Ntem_Province,_Gabon.svg.png", name: "Woleu-Ntem" },
];


// PROVINCES MARQUEE BANNER

const ProvincesBanner = () => (
  <div className="w-full overflow-hidden relative bg-white border-y border-gray-100 py-6">
    {/* fade edges */}
    <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
    <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

    {/* label */}
    <div className="absolute left-0 top-0 bottom-0 flex items-center pl-6 z-20 pointer-events-none">
      <span className="text-[9px] font-black uppercase tracking-[0.25em] text-gray-300 whitespace-nowrap hidden lg:block">
        9 provinces
      </span>
    </div>

    <div className="animate-marquee flex items-center gap-10 px-8">
      {[...PROVINCES, ...PROVINCES].map((p, idx) => (
        <div
          key={idx}
          className="flex flex-col items-center gap-2 shrink-0 group cursor-default"
        >
          <div className="relative">
            <img
              src={p.src}
              alt={`Drapeau ${p.name}`}
              className="h-10 w-auto object-contain rounded shadow-sm grayscale group-hover:grayscale-0 opacity-50 group-hover:opacity-100 transition-all duration-300"
            />
          </div>
          <span className="text-[9px] font-black uppercase tracking-widest text-gray-300 group-hover:text-koloblue transition-colors whitespace-nowrap">
            {p.name}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export default ProvincesBanner;
