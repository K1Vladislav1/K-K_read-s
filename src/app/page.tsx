import Image from "next/image";
import { Bookmark } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f5f7fa] dark:bg-[#ffffff] font-sans">
      <main className="flex flex-col items-center w-full max-w-7xl mx-auto px-6 py-12">
        {/* Заголовок */}
        <h1 className="text-3xl font-bold text-[#1976D2] mb-12 mt-8 text-center">
          Популярные книги
        </h1>

        {/* Сетка карточек */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="flex flex-col items-center bg-white rounded-xl shadow-md p-4 transition hover:shadow-lg border border-gray-100"
            >
              {/* Обложка */}
              <div className="w-44 h-64 relative">
                <Image
                  src="/book.png" // заменишь на свою
                  alt="Я назову тебя — Лазурный свет"
                  fill
                  className="object-cover rounded-md"
                />
              </div>

              {/* Цена и скидка */}
              <div className="flex items-center justify-center gap-2 mt-3">
                <span className="text-gray-400 line-through text-sm">6500₸</span>
                <span className="text-[#E91E63] font-bold text-lg">2500₸</span>
                <span className="bg-[#FF0057] text-white text-xs px-2 py-1 rounded-md font-semibold">
                  56%
                </span>
              </div>

              {/* Название */}
              <p className="text-center text-[#007AFF] mt-2 text-sm leading-tight hover:underline cursor-pointer">
                Я назову тебя — Лазурный свет
              </p>

              {/* Автор */}
              <p className="text-center text-gray-600 text-sm mt-1">Гин Ё Чан</p>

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
                <button className="flex-1 bg-[#007AFF] text-white font-medium text-sm px-4 py-2 rounded-md hover:bg-[#005FCC] transition">
                  КУПИТЬ
                </button>
                <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-100 transition">
                  <Bookmark className="w-5 h-5 text-[#007AFF]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
