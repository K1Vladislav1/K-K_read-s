"use client";

import Image from "next/image";
import { Button } from "@nextui-org/react";
import { Bookmark } from "lucide-react";
import Link from "next/link";

export default function FavoritesPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen text-[#1E293B] py-12 mb-1 mt-18">
      {/* === ОСНОВНОЙ КОНТЕЙНЕР === */}
      <div className="max-w-7xl mx-auto w-full px-6 flex flex-col lg:flex-row gap-10">
        {/* === ЛЕВАЯ КОЛОНКА (КАТЕГОРИИ) === */}
        <aside className="w-full lg:w-1/4 bg-white rounded-2xl shadow-sm p-6 h-fit">
          <h1 className="text-2xl font-bold text-[#1565C0] mb-5">Закладки</h1>

          <div>
            <p className="text-sm font-semibold text-[#334155] mb-3">
              Категория
            </p>
            <ul className="space-y-2 text-[#475569] text-sm">
              <li className="hover:text-[#1565C0] cursor-pointer transition">
                Книги 3
              </li>
              <li className="hover:text-[#1565C0] cursor-pointer transition">
                Художественная литература 3
              </li>
            </ul>
          </div>
        </aside>

        {/* === ПРАВАЯ ЧАСТЬ (СПИСОК КНИГ) === */}
        <main className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {/* === КАРТОЧКА КНИГИ === */}
            <div className="flex flex-col items-center bg-white rounded-2xl shadow-sm p-5 hover:shadow-md transition border border-[#E3F2FD]">
              {/* Обложка */}
              <div className="w-44 h-64 relative">
                <Image
                  src="/book.png"
                  alt="Я назову тебя — Лазурный свет"
                  fill
                  className="object-cover rounded-lg"
                />
              </div>

              {/* Цена и скидка */}
              <div className="flex items-center justify-center gap-2 mt-3">
                <span className="text-gray-400 line-through text-sm">
                  6500₸
                </span>
                <span className="text-[#E91E63] font-bold text-lg">
                  2500₸
                </span>
                <span className="bg-[#FF0057] text-white text-xs px-2 py-1 rounded-md font-semibold">
                  -56%
                </span>
              </div>

              {/* Название */}
              <Link
                href="#"
                className="text-center text-[#1565C0] mt-2 text-sm leading-tight hover:underline cursor-pointer"
              >
                Я назову тебя — Лазурный свет
              </Link>

              {/* Автор */}
              <p className="text-center text-gray-600 text-sm mt-1">
                Гин Ё Чан
              </p>

              {/* Рейтинг */}
              <div className="flex justify-center mt-2">
                {Array(5)
                  .fill(0)
                  .map((_, idx) => (
                    <svg
                      key={idx}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="#FFCC00"
                      className="w-4 h-4"
                    >
                      <path d="M12 .587l3.668 7.568L24 9.748l-6 5.853 1.416 8.266L12 19.771l-7.416 4.096L6 15.601 0 9.748l8.332-1.593z" />
                    </svg>
                  ))}
              </div>

              {/* Кнопка и закладка */}
              <div className="flex items-center justify-center gap-2 mt-4 w-full">
                <Button className="flex-1 bg-[#1565C0] hover:bg-[#0D47A1] text-white font-medium text-sm py-2 rounded-md transition">
                  Купить
                </Button>
                <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-100 transition">
                  <Bookmark className="w-5 h-5 text-[#1565C0]" />
                </button>
              </div>
            </div>
            {/* === КАРТОЧКА КНИГИ === */}
            <div className="flex flex-col items-center bg-white rounded-2xl shadow-sm p-5 hover:shadow-md transition border border-[#E3F2FD]">
              {/* Обложка */}
              <div className="w-44 h-64 relative">
                <Image
                  src="/book.png"
                  alt="Я назову тебя — Лазурный свет"
                  fill
                  className="object-cover rounded-lg"
                />
              </div>

              {/* Цена и скидка */}
              <div className="flex items-center justify-center gap-2 mt-3">
                <span className="text-gray-400 line-through text-sm">
                  6500₸
                </span>
                <span className="text-[#E91E63] font-bold text-lg">
                  2500₸
                </span>
                <span className="bg-[#FF0057] text-white text-xs px-2 py-1 rounded-md font-semibold">
                  -56%
                </span>
              </div>

              {/* Название */}
              <Link
                href="#"
                className="text-center text-[#1565C0] mt-2 text-sm leading-tight hover:underline cursor-pointer"
              >
                Я назову тебя — Лазурный свет
              </Link>

              {/* Автор */}
              <p className="text-center text-gray-600 text-sm mt-1">
                Гин Ё Чан
              </p>

              {/* Рейтинг */}
              <div className="flex justify-center mt-2">
                {Array(5)
                  .fill(0)
                  .map((_, idx) => (
                    <svg
                      key={idx}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="#FFCC00"
                      className="w-4 h-4"
                    >
                      <path d="M12 .587l3.668 7.568L24 9.748l-6 5.853 1.416 8.266L12 19.771l-7.416 4.096L6 15.601 0 9.748l8.332-1.593z" />
                    </svg>
                  ))}
              </div>

              {/* Кнопка и закладка */}
              <div className="flex items-center justify-center gap-2 mt-4 w-full">
                <Button className="flex-1 bg-[#1565C0] hover:bg-[#0D47A1] text-white font-medium text-sm py-2 rounded-md transition">
                  Купить
                </Button>
                <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-100 transition">
                  <Bookmark className="w-5 h-5 text-[#1565C0]" />
                </button>
              </div>
            </div>
            {/* === КАРТОЧКА КНИГИ === */}
            <div className="flex flex-col items-center bg-white rounded-2xl shadow-sm p-5 hover:shadow-md transition border border-[#E3F2FD]">
              {/* Обложка */}
              <div className="w-44 h-64 relative">
                <Image
                  src="/book.png"
                  alt="Я назову тебя — Лазурный свет"
                  fill
                  className="object-cover rounded-lg"
                />
              </div>

              {/* Цена и скидка */}
              <div className="flex items-center justify-center gap-2 mt-3">
                <span className="text-gray-400 line-through text-sm">
                  6500₸
                </span>
                <span className="text-[#E91E63] font-bold text-lg">
                  2500₸
                </span>
                <span className="bg-[#FF0057] text-white text-xs px-2 py-1 rounded-md font-semibold">
                  -56%
                </span>
              </div>

              {/* Название */}
              <Link
                href="#"
                className="text-center text-[#1565C0] mt-2 text-sm leading-tight hover:underline cursor-pointer"
              >
                Я назову тебя — Лазурный свет
              </Link>

              {/* Автор */}
              <p className="text-center text-gray-600 text-sm mt-1">
                Гин Ё Чан
              </p>

              {/* Рейтинг */}
              <div className="flex justify-center mt-2">
                {Array(5)
                  .fill(0)
                  .map((_, idx) => (
                    <svg
                      key={idx}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="#FFCC00"
                      className="w-4 h-4"
                    >
                      <path d="M12 .587l3.668 7.568L24 9.748l-6 5.853 1.416 8.266L12 19.771l-7.416 4.096L6 15.601 0 9.748l8.332-1.593z" />
                    </svg>
                  ))}
              </div>

              {/* Кнопка и закладка */}
              <div className="flex items-center justify-center gap-2 mt-4 w-full">
                <Button className="flex-1 bg-[#1565C0] hover:bg-[#0D47A1] text-white font-medium text-sm py-2 rounded-md transition">
                  Купить
                </Button>
                <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-100 transition">
                  <Bookmark className="w-5 h-5 text-[#1565C0]" />
                </button>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
