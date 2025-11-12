"use client";

import Link from "next/link";

export default function ProfilePage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen flex text-[#1E293B] mb-1 mt-18">
      {/* === ЛЕВОЕ МЕНЮ === */}
      <aside className="w-64 bg-white shadow-sm p-6 space-y-5">
        <h2 className="text-xl font-bold mb-8">Профиль</h2>

        <nav className="space-y-3 text-[#334155]">
          <Link
            href="#"
            className="flex items-center gap-3 bg-[#E3F2FD] p-2 rounded-lg text-[#1565C0] font-medium"
          >
            <i className="fi fi-rr-user"></i> Личные данные
          </Link>

          <Link href="#" className="flex items-center gap-3 hover:text-[#1565C0]">
            Заказы
          </Link>


          <Link href="#" className="flex items-center gap-3 hover:text-[#1565C0]">
            Закладки{" "}
            <span className="bg-[#EF4444] text-white text-xs px-2 rounded-full ml-auto">
              2
            </span>
          </Link>

          <Link href="#" className="flex items-center gap-3 hover:text-[#1565C0]">
            Купленные товары
          </Link>
        </nav>

        <button className="text-[#E53935] font-medium mt-8">↩ Выйти</button>
      </aside>

      {/* === ПРАВАЯ ЧАСТЬ (ОСНОВНАЯ) === */}
      <main className="flex-1 px-12 py-10">
        <h1 className="text-3xl font-bold mb-3 text-[#1565C0]">ПРОФИЛЬ</h1>

        {/* === ЛИЧНЫЕ ДАННЫЕ === */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4">ЛИЧНЫЕ ДАННЫЕ</h2>
          <p className="text-lg font-semibold mb-1">Кислинский Владислав</p>
          <p className="text-[#475569]">
            +7 (929) 220-56-82 · weddoteuppoje-3847@yopmail.com
          </p>
        </section>

        {/* === АКТИВНЫЕ ЗАКАЗЫ === */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-2">АКТИВНЫЕ ЗАКАЗЫ</h2>
          <p className="text-[#94A3B8]">У вас пока нет активных заказов</p>
        </section>

        {/* === АКТИВНЫЕ БРОНИРОВАНИЯ === */}
        <section>
          <h2 className="text-xl font-bold mb-2">АКТИВНЫЕ БРОНИРОВАНИЯ</h2>
          <p className="text-[#94A3B8]">
            У вас пока нет активных бронирований
          </p>
        </section>
      </main>
    </div>
  );
}
