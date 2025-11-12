"use client";

import Image from "next/image";
import { Button, Checkbox, Input } from "@nextui-org/react";
import Link from "next/link";
import { Trash2, Minus, Plus } from "lucide-react";
import { useState } from "react";

export default function CartPage() {
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => setQuantity(quantity + 1);
  const handleDecrement = () => quantity > 1 && setQuantity(quantity - 1);

  const price = 6500;
  const discountPrice = 2500;
  const total = discountPrice * quantity;
  const discount = (price - discountPrice) * quantity;

  return (
    <div className="bg-[#F5F7FA] min-h-screen flex flex-col justify-between text-[#1E293B] mb-1 mt-18">
      {/* === ОСНОВНОЙ КОНТЕНТ === */}
      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-10 px-6 py-12">
        {/* === ЛЕВАЯ ЧАСТЬ === */}
        <div className="flex-1 bg-white p-8 rounded-2xl shadow-md">
          <h1 className="text-3xl font-bold mb-3 text-[#1565C0]">КОРЗИНА</h1>
          <p className="text-[#64748B] mb-8">Товары в наличии</p>

          <div className="flex items-center justify-between border-b border-gray-200 pb-6">
            {/* Обложка */}
            <Image
              src="/book.png"
              alt="Я назову тебя — лазурный свет"
              width={100}
              height={140}
              className="rounded-lg shadow-sm"
            />

            {/* Информация */}
            <div className="flex-1 ml-6">
              <p className="font-semibold text-lg mb-1">
                Я назову тебя — лазурный свет
              </p>
              <p className="text-[#64748B] text-sm mb-3">Гын О Ча</p>

              {/* Количество */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handleDecrement}
                  className="border border-gray-300 rounded-md w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition"
                >
                  <Minus className="w-4 h-4 text-[#1565C0]" />
                </button>
                <span className="text-lg font-medium">{quantity}</span>
                <button
                  onClick={handleIncrement}
                  className="border border-gray-300 rounded-md w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition"
                >
                  <Plus className="w-4 h-4 text-[#1565C0]" />
                </button>
              </div>
            </div>

            {/* Цена */}
            <div className="text-right">
              <p className="text-gray-400 line-through text-sm">{price}₸</p>
              <p className="text-[#E53935] font-bold text-lg">{discountPrice}₸</p>
            </div>

            {/* Удалить */}
            <button className="ml-6 text-gray-400 hover:text-[#E53935] transition">
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* === ПРАВАЯ ЧАСТЬ: ПРОМОКОД, ИТОГИ И ОПЦИИ === */}
          <div className="w-full lg:w-1/3 bg-white p-8 rounded-2xl shadow-md h-fit flex flex-col justify-between">
            {/* Промокод */}
            <div>
              <h2 className="font-semibold text-xl mb-4 text-[#1565C0] tracking-tight">
                Применить промокод
              </h2>

              <div className="flex gap-3 mb-8">
                <Input
                  placeholder="Введите промокод"
                  size="md"
                  radius="md"
                  className="flex-1"
                />
                <Button
                  className="bg-[#1565C0] hover:bg-[#0D47A1] text-white font-medium px-6 transition"
                >
                  Применить
                </Button>
              </div>
            </div>

            {/* Бонусная карта */}
            <div className="border-y border-gray-200 py-4 mb-5 text-center">
              <Link
                href="#"
                className="text-[#1565C0] hover:underline text-sm font-medium"
              >
                Получите бонусную карту →
              </Link>
            </div>

            {/* Подарочная опция */}
            <div className="mb-6">
              <Checkbox
                color="primary"
                classNames={{
                  label: "text-[#1565C0] font-medium",
                }}
              >
                Оформить в подарок другому человеку
              </Checkbox>
            </div>


            {/* Итоговая информация */}
            <div className="bg-[#F8FAFC] p-5 rounded-xl shadow-inner mb-8">
              <div className="text-sm text-[#334155] space-y-3">
                <div className="flex justify-between">
                  <span>{quantity} товар</span>
                  <span className="font-medium">{price}₸</span>
                </div>
                <div className="flex justify-between text-[#E53935]">
                  <span>Скидка</span>
                  <span>-{discount}₸</span>
                </div>
                <div className="flex justify-between font-bold text-lg text-[#1E293B] border-t pt-3 border-gray-200">
                  <span>Итого</span>
                  <span>{total}₸</span>
                </div>
              </div>
            </div>

            {/* Кнопка оформления */}
            <Button
              fullWidth
              size="lg"
              className="bg-[#1565C0] hover:bg-[#0D47A1] text-white font-semibold text-base py-6 rounded-xl shadow-sm transition"
            >
              Перейти к оформлению
            </Button>
          </div>
      </div>
    </div>
  );
}
