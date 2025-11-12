"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState("internet");

  return (
    <div className="bg-[#F5F7FA] min-h-screen flex text-[#1E293B] mb-1 mt-18">
      {/* === ЛЕВОЕ МЕНЮ === */}
      <aside className="w-64 bg-white shadow-sm p-6 space-y-5">
        <h2 className="text-xl font-bold mb-8">Профиль</h2>

        <nav className="space-y-3 text-[#334155]">
          <Link href="#" className="flex items-center gap-3 hover:text-[#1565C0]">
            Личные данные
          </Link>

          <Link href="#" className="flex items-center gap-3 bg-[#E3F2FD] p-2 rounded-lg text-[#1565C0] font-medium">
            <i className="fi fi-rr-box"></i> Заказы
          </Link>

          <Link href="#" className="flex items-center gap-3 hover:text-[#1565C0]">
            Закладки <span className="bg-[#EF4444] text-white text-xs px-2 rounded-full ml-auto">2</span>
          </Link>

          <Link href="#" className="flex items-center gap-3 hover:text-[#1565C0]">
            Купленные товары
          </Link>
        </nav>

        <button className="text-[#E53935] font-medium mt-8">↩ Выйти</button>
      </aside>

      {/* === ПРАВАЯ ЧАСТЬ (основная) === */}
      <main className="flex-1 px-12 py-10">
        <h1 className="text-3xl font-bold mb-3 text-[#1565C0]">ЗАКАЗЫ</h1>

        {/* === Вкладки === */}
        <div className="flex mb-8">
          <button
            onClick={() => setActiveTab("internet")}
            className={`px-6 py-3 rounded-t-lg font-medium ${
              activeTab === "internet"
                ? "bg-[#1565C0] text-white"
                : "bg-[#E3F2FD] text-[#1565C0]"
            }`}
          >
            Интернет-заказы
          </button>
          <button
            onClick={() => setActiveTab("booking")}
            className={`px-6 py-3 rounded-t-lg font-medium ml-2 ${
              activeTab === "booking"
                ? "bg-[#1565C0] text-white"
                : "bg-[#E3F2FD] text-[#1565C0]"
            }`}
          >
            Бронирования
          </button>
          <button
            onClick={() => setActiveTab("express")}
            className={`px-6 py-3 rounded-t-lg font-medium ml-2 ${
              activeTab === "express"
                ? "bg-[#1565C0] text-white"
                : "bg-[#E3F2FD] text-[#1565C0]"
            }`}
          >
            Экспресс-доставка
          </button>
        </div>

        {/* === Заказ === */}
        <div className="bg-white rounded-2xl shadow-md p-8 flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-[#0284C7]">
              Заказ №101208503 от 23.03.2025
            </h2>
            <span className="bg-gray-100 text-gray-600 text-sm px-4 py-1 rounded-md">
              Отменён
            </span>
          </div>

          <div className="text-[#475569] text-sm space-y-1">
            <p>Оплата при получении · Самовывоз</p>
            <p>пр. Мира, д. 24</p>
          </div>

          {/* Книги */}
          <div className="flex gap-5 mt-4">
            <Image
              src="/book.png"
              alt="book1"
              width={140}
              height={200}
              className="rounded-lg border shadow-sm"
            />
            <Image
              src="/book.png"
              alt="book2"
              width={140}
              height={200}
              className="rounded-lg border shadow-sm"
            />
          </div>

          {/* Сумма */}
          <div className="flex justify-end mt-4">
            <p className="text-2xl font-bold text-[#0F172A]">5 000 ₸</p>
          </div>
        </div>
      </main>
    </div>
  );
}
