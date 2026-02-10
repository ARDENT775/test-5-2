import { Link } from "react-router-dom";
import aboutImg from "../assets/about.png";
import ValueCard from "../components/ValueCard";

export default function AboutPage() {
  return (
    <div className="font-['Inter']">
      <div className="pt-6 ">
        <div className=" flex justify-center gap-16 text-[20px] font-normal">
          <Link to="/" className="text-black">
            Task Manager
          </Link>

          <Link to="/about" className="relative text-black">
            О приложении
            <span className="absolute left-0 right-0 -bottom-2 mx-auto h-[2px] w-[120px] bg-blue-500 rounded-full" />
          </Link>
        </div>
      </div>

      <div className="mx-auto w-[1400px] pt-10">
        <div className="flex items-center justify-between">
          <div className="w-[587px]">
            <p className="text-[20px] text-center mb-[64px] font-normal leading-[1.5] text-[#000000]">
              Наше приложение помогает организовать задачи, следить за прогрессом
              и достигать целей каждый день — легко, удобно и без лишнего хаоса.
            </p>

            <Link to="/" className="flex items-center justify-center my-0 mx-auto w-[244px] h-[42px] rounded-full border border-2 border-blue-500 text-[16px] font-normal text-black ">
              Перейти к задачам
            </Link>
          </div>

          <div className="w-[560px] flex justify-end">
            <img src={aboutImg} alt="about" className="w-[560px] h-auto "/>
          </div>
        </div>

        <div className="mt-20 text-center">
          <h2 className="text-[40px] font-semibold text-[#0475FF]">
            Наши ценности
          </h2>

          <p className="mx-auto mt-3 w-[749px] text-[20px] text-[#000000]">
            Коротко и ясно о том, что делает наше приложение удобным, полезным и
            незаменимым для вашего ежедневного планирования.
          </p>
        </div>

        <div className="grid grid-cols-4 pb-16 mt-14 gap-x-16">
          <ValueCard number="01." title="Просто и эффективно"
          text="Наше приложение объединяет удобство и мощный функционал: создавайте задачи, отмечайте выполненные и управляйте своим временем."/>
          <ValueCard number="02." title="Умный трекинг"
          text="Система отслеживания помогает видеть прогресс, контролировать привычки и структурировать день в одном месте."/>
          <ValueCard number="03." title="Современный дизайн"
          text="Интерфейс, который идеально смотрится и работает на любом устройстве — понятно, аккуратно и приятно для глаз."/>
          <ValueCard number="04." title="Персональные настройки"
          text="Гибкие категории, напоминания и приоритеты — настройте приложение так, как удобно именно вам."/>
        </div>
      </div>
    </div>
  );
}
