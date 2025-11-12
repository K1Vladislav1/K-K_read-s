"use client";

import { useState } from "react";
import {Navbar, NavbarBrand, NavbarContent, NavbarItem, Link,
} from "@heroui/react";
import { Search, ShoppingCart, Bookmark, ClipboardList, User,Menu, X,
} from "lucide-react";
import Image from "next/image";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // === НАВИГАЦИЯ ===
  const navItems = [
    { href: "/cart", label: "Корзина", icon: <ShoppingCart className="w-6 h-6" /> },
    { href: "/orders", label: "Заказы", icon: <ClipboardList className="w-6 h-6" /> },
    { href: "/favorites", label: "Избранное", icon: <Bookmark className="w-6 h-6" /> },
    { href: "/profile", label: "Профиль", icon: <User className="w-6 h-6" /> },
  ];

  return (
    <Navbar maxWidth="xl" shouldHideOnScroll={false}
  className="fixed top-0 left-0 w-full z-50 bg-[#1976D2] text-white px-4 md:px-6 py-3 shadow-md"
>

      {/* === ЛОГОТИП И КАТАЛОГ === */}
      <NavbarContent justify="start" className="flex items-center gap-3 flex-1">
        <NavbarBrand className="flex items-center gap-3">
          <Image src="/iconk.png" alt="K&K Reads" width={45} height={45} />
          <p className="font-bold text-xl sm:text-2xl text-white">K&K Reads</p>
        </NavbarBrand>

        {/* === КАТАЛОГ (только на больших экранах) === */}
        <button className="hidden lg:flex bg-[#1565C0] hover:bg-[#0D47A1] transition text-white px-4 py-2 rounded-lg items-center gap-2 text-sm font-semibold">
          <Menu className="w-5 h-5" />
          Каталог
        </button>

        {/* === КНОПКА МЕНЮ (для мобильных) === */}
        <button
          className="lg:hidden ml-auto p-2 hover:bg-[#1565C0] rounded-lg transition"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </NavbarContent>

      {/* === ПОИСК (для средних и больших экранов) === */}
      <NavbarContent justify="center" className="hidden md:flex flex-1">
        <NavbarItem className="flex-1 max-w-3xl w-full">
          <div className="flex w-full bg-white rounded-lg overflow-hidden border-2 border-transparent focus-within:border-blue-300">
            <input
              type="text"
              placeholder="Я ищу..."
              className="flex-1 px-4 py-2 text-gray-800 outline-none text-base w-full"
            />
            <button className="bg-[#1565C0] px-5 hover:bg-[#0D47A1] transition">
              <Search className="w-5 h-5 text-white" />
            </button>
          </div>
        </NavbarItem>
      </NavbarContent>

      {/* === НАВИГАЦИЯ (для больших экранов) === */}
      <NavbarContent justify="end" className="hidden lg:flex items-center gap-6">
        {navItems.map((item) => (
          <NavbarItem key={item.href}>
            <Link
              href={item.href}
              className="flex flex-col items-center hover:opacity-80 transition text-white gap-1"
            >
              {item.icon}
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          </NavbarItem>
        ))}
      </NavbarContent>

      {/* === МОБИЛЬНОЕ МЕНЮ === */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#1976D2] flex flex-col items-center gap-5 py-6 shadow-lg z-50 lg:hidden animate-slideDown">
          {/* Поиск (мобильный) */}
          <div className="flex w-11/12 bg-white rounded-lg overflow-hidden">
            <input
              type="text"
              placeholder="Я ищу..."
              className="flex-1 px-4 py-2 text-gray-800 outline-none text-base"
            />
            <button className="bg-[#1565C0] px-5 hover:bg-[#0D47A1] transition">
              <Search className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Навигация (иконки и подписи) */}
          <div className="flex flex-col items-center gap-4 mt-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 text-white text-base font-medium hover:opacity-80 transition"
              >
                {item.icon}
                {item.label}
              </Link>
            ))}
          </div>

          {/* Кнопка Каталог (мобильная) */}
          <button className="bg-[#1565C0] hover:bg-[#0D47A1] transition text-white px-5 py-2 rounded-lg flex items-center gap-2 text-base font-semibold mt-4">
            <Menu className="w-5 h-5" />
            Каталог
          </button>
        </div>
      )}
    </Navbar>
  );
}