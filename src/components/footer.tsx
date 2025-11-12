"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#E3F2FD] py-2 mt-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm text-[#334155]">
          {/* === КОЛОНКА 1 === */}
          <div className="flex flex-col items-center ">
            <p className="font-bold mb-4 text-[#1565C0] text-base">
              Книжный интернет-магазин «K&K Reads»
            </p>
            <p className="text-[#475569] leading-relaxed">
              «K&K Reads» — сеть книжных магазинов, успешно работающих в Алматы и других регионах Казахстана.
            </p>
          </div>

         {/* === КОЛОНКА 2 === */}
        <div className="flex flex-col items-center ">
        <p className="font-bold mb-3 text-[#1565C0] text-base">
            В наших магазинах
        </p>
        <ul className="space-y-1.5">
            <li>
            <Link href="#" className="hover:text-[#2196F3] transition">
                Адреса магазинов
            </Link>
            </li>
            <li>
            <Link href="#" className="hover:text-[#2196F3] transition">
                Услуги
            </Link>
            </li>
            <li>
            <Link href="#" className="hover:text-[#2196F3] transition">
                Как это работает?
            </Link>
            </li>
        </ul>
        </div>


          {/* === КОЛОНКА 3 === */}
          <div className="flex flex-col items-center ">
            <p className="font-bold mb-4 text-[#1565C0] text-base">
              В интернет-магазине
            </p>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="hover:text-[#2196F3] transition">
                  Доставка и оплата
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#2196F3] transition">
                  Вопросы и ответы
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#2196F3] transition">
                  Обратная связь
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* === НИЖНЯЯ ЧАСТЬ === */}
        <div className="border-t border-[#BBDEFB] mt-10 pt-6 text-center text-gray-500 text-xs">
          © 2025, <span className="text-[#1565C0] font-semibold">K&K Reads</span> — Политика конфиденциальности | Правила и соглашения
        </div>
      </div>
    </footer>
  );
}
