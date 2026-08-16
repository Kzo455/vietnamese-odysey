"use client";

import { useState } from "react";
import Image from "next/image";
import VietnamMap, { MapStampItem } from "@/features/map/components/VietnamMap";

interface Member {
  id: string;
  name: string;
  initial: string;
  color: string;
  role: string;
}

interface StoryCard {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  date: string;
  stampNumber: number;
  image: string;
  members: string[];
  days: number;
  highlightQuote?: string;
  quoteAuthor?: string;
}

const MEMBERS: Member[] = [
  { id: "m1", name: "Nam Khánh", initial: "N", color: "#e67e22", role: "Trưởng đoàn & Thợ ảnh" },
  { id: "m2", name: "Linh Đan", initial: "L", color: "#27ae60", role: "Thủ quỹ & Food reviewer" },
  { id: "m3", name: "Minh Quân", initial: "Q", color: "#2980b9", role: "Lái xe cừ khôi" },
  { id: "m4", name: "Mai Anh", initial: "M", color: "#e84393", role: "Chuyên gia bản đồ" },
  { id: "m5", name: "Hoàng Hà", initial: "H", color: "#8e44ad", role: "Cây hài của nhóm" },
];

const STORIES: StoryCard[] = [
  {
    id: "trip-1",
    title: "Cafe Culture in Hanoi",
    subtitle: "Exploring the hidden gems and local brews in the heart of Old Quarter.",
    location: "Hà Nội",
    date: "14/01/2024",
    stampNumber: 1,
    image: "/images/hanoi-cafe.jpg",
    members: ["m1", "m2", "m3", "m4", "m5"],
    days: 3,
    highlightQuote: "Cà phê trứng ở đây ngon đến mức Quân quên cả việc vừa làm rơi chìa khóa xe!",
    quoteAuthor: "Mai Anh",
  },
  {
    id: "trip-2",
    title: "The Taste of Hội An",
    subtitle: "Savoring traditional herbal drinks by the lantern-lit street.",
    location: "Hội An",
    date: "28/04/2024",
    stampNumber: 2,
    image: "/images/hoi-an-mot.jpg",
    members: ["m1", "m2", "m3", "m4", "m5"],
    days: 4,
    highlightQuote: "Uống Mót xong cảm giác như đang ngửi thấy mùi bình yên của cả phố cổ.",
    quoteAuthor: "Linh Đan",
  },
  {
    id: "trip-3",
    title: "Sunset on the Coast",
    subtitle: "Chasing the golden hour across Vietnam's iconic coastline.",
    location: "Mũi Né / Bờ Biển",
    date: "19/08/2024",
    stampNumber: 3,
    image: "/images/hero-vietnam-sunset.jpg",
    members: ["m1", "m2", "m4", "m5"],
    days: 2,
    highlightQuote: "Đứng bên bãi biển lúc hoàng hôn, cả nhóm hứa năm nào cũng phải đi biển cùng nhau.",
    quoteAuthor: "Nam Khánh",
  },
];

const MAP_STAMPS: MapStampItem[] = [
  {
    id: "s1",
    number: 1,
    name: "Hà Nội",
    region: "Thủ Đô & Phố Cổ",
    lat: 21.0285,
    lng: 105.8542,
    date: "01/2024",
    note: "3 ngày lang thang cà phê trứng, ăn phở gánh và lạc ở 36 phố phường.",
    membersCount: 5,
  },
  {
    id: "s2",
    number: 2,
    name: "Vịnh Hạ Long",
    region: "Kỳ Quan Biển Đảo",
    lat: 20.9101,
    lng: 107.1839,
    date: "08/2024",
    note: "Đón hoàng hôn tráng lệ trên boong tàu giữa hàng nghìn đảo đá vôi.",
    membersCount: 4,
  },
  {
    id: "s3",
    number: 3,
    name: "Cố Đô Huế",
    region: "Bắc Trung Bộ",
    lat: 16.4637,
    lng: 107.5909,
    date: "03/2024",
    note: "Chiều mưa Đại Nội, chè hẻm và những bức tường rêu phong hoài niệm.",
    membersCount: 5,
  },
  {
    id: "s4",
    number: 4,
    name: "Phố Cổ Hội An",
    region: "Duyên Hải Miền Trung",
    lat: 15.8801,
    lng: 108.338,
    date: "04/2024",
    note: "Đêm thả đèn hoa đăng sông Hoài, uống trà Mót và ăn cao lầu.",
    membersCount: 5,
  },
  {
    id: "s5",
    number: 5,
    name: "Đà Lạt",
    region: "Thành Phố Sương Mù",
    lat: 11.9404,
    lng: 108.4583,
    date: "11/2024",
    note: "Săn mây đồi chè Cầu Đất, tối ăn lẩu bò ba toa giữa cái lạnh 14 độ.",
    membersCount: 5,
  },
  {
    id: "s6",
    number: 6,
    name: "Sài Gòn",
    region: "Đô Thị Phương Nam",
    lat: 10.8231,
    lng: 106.6297,
    date: "12/2024",
    note: "Cà phê bệt nhà thờ Đức Bà và ngắm pháo hoa đón năm mới cùng nhau.",
    membersCount: 5,
  },
  {
    id: "s7",
    number: 7,
    name: "Đảo Ngọc Phú Quốc",
    region: "Vịnh Thái Lan",
    lat: 10.2899,
    lng: 103.984,
    date: "02/2025",
    note: "Lặn ngắm san hô Hòn Móng Tay và tiệc BBQ hải sản bên bờ biển bãi Sao.",
    membersCount: 5,
  },
];

const QUOTES_LIST = [
  {
    id: "q1",
    text: "“Đi đâu không quan trọng, quan trọng là đi với ai mà không ai phải giành trả tiền một mình!”",
    author: "Linh Đan",
    trip: "Hội An · Stamp #2",
    date: "29/04/2024",
  },
  {
    id: "q2",
    text: "“Lạc đường ở Hà Nội không phải là lỗi, đó là tính năng để tìm ra quán phở ngon nhất.”",
    author: "Hoàng Hà",
    trip: "Hà Nội · Stamp #1",
    date: "15/01/2024",
  },
  {
    id: "q3",
    text: "“Mặt trời lặn ở vịnh đẹp đến mức cả nhóm im lặng suốt 10 phút — kỷ lục chưa từng có!”",
    author: "Nam Khánh",
    trip: "Hạ Long · Stamp #3",
    date: "20/08/2024",
  },
];

export default function HomePage() {
  const [selectedMember, setSelectedMember] = useState<string | null>(null);
  const [activeStory, setActiveStory] = useState<StoryCard | null>(null);
  const [activeStamp, setActiveStamp] = useState<MapStampItem | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isMapAddMode, setIsMapAddMode] = useState(false);
  const [pickedCoords, setPickedCoords] = useState<{ lat: number; lng: number } | null>(null);

  const filteredStories = selectedMember
    ? STORIES.filter((s) => s.members.includes(selectedMember))
    : STORIES;

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Background Ambient Glows */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -left-40 top-0 h-[650px] w-[650px] rounded-full bg-[#bf571d]/20 blur-[130px]" />
        <div className="absolute right-0 top-40 h-[700px] w-[700px] rounded-full bg-[#274b1e]/20 blur-[150px]" />
        <div className="absolute bottom-20 left-1/3 h-[800px] w-[800px] rounded-full bg-[#a35324]/15 blur-[160px]" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        
        {/* Navigation Bar */}
        <header className="flex items-center justify-between py-8">
          <a href="#" className="group flex flex-col">
            <span className="font-serif-vintage text-2xl font-bold tracking-[0.18em] text-[#f8ede0] transition-colors group-hover:text-[#f3a869] sm:text-3xl">
              VIETNAMESE ODYSSEY
            </span>
            <span className="font-mono-vintage text-[11px] uppercase tracking-[0.25em] text-[#d4a373]">
              Sổ Tay Du Hành · Nhóm 5 Người Bạn
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            <a
              href="#stories"
              className="font-mono-vintage text-sm uppercase tracking-widest text-[#d8c3ad] transition-colors hover:text-[#f8ede0]"
            >
              STORIES
            </a>
            <a
              href="#map-section"
              className="font-mono-vintage text-sm uppercase tracking-widest text-[#d8c3ad] transition-colors hover:text-[#f8ede0]"
            >
              MAP & STAMPS
            </a>
            <a
              href="#gallery"
              className="font-mono-vintage text-sm uppercase tracking-widest text-[#d8c3ad] transition-colors hover:text-[#f8ede0]"
            >
              GALLERY
            </a>
            <a
              href="#quotes"
              className="font-mono-vintage text-sm uppercase tracking-widest text-[#d8c3ad] transition-colors hover:text-[#f8ede0]"
            >
              QUOTES
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="group flex items-center gap-2 rounded-full border border-[#d4a373]/40 bg-[#352012]/80 px-4 py-2 text-xs font-semibold tracking-wider text-[#faeada] shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-[#f3a869] hover:bg-[#482b18]"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#c86835] text-[10px] text-white">
                +
              </span>
              <span className="font-mono-vintage uppercase">Đóng Dấu Mới</span>
            </button>
          </div>
        </header>

        {/* HERO SECTION */}
        <section className="pt-4 pb-16 lg:pt-8 lg:pb-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            
            {/* Left Column: Headline & Intro */}
            <div className="flex flex-col gap-6 lg:col-span-6 xl:col-span-5">
              <div className="inline-flex w-fit items-center gap-2 rounded-md border border-[#d4a373]/30 bg-[#2d1b10]/60 px-3 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#e67e22] animate-pulse" />
                <span className="font-mono-vintage text-xs tracking-wider text-[#e6af82]">
                  ANALOG TRAVEL JOURNAL · 2024
                </span>
              </div>

              <h1 className="font-serif-vintage text-5xl font-bold leading-[1.08] tracking-tight text-[#f2a664] sm:text-6xl lg:text-[68px]">
                CAPTURING <br />
                THE SOUL OF <br />
                VIETNAM
              </h1>

              <p className="max-w-xl text-lg font-light leading-relaxed text-[#dfd0c0] sm:text-xl">
                A photographic journey through landscapes, culture, and moments. 
                Góc nhỏ lưu giữ từng con dấu hành trình, bóng hoàng hôn và kỷ niệm không thể quên của 5 người bạn.
              </p>

              {/* 5 Friends Interactive Avatar Chips */}
              <div className="flex flex-col gap-2 pt-2">
                <span className="font-mono-vintage text-xs uppercase tracking-widest text-[#ad9784]">
                  Thành viên tham gia ({MEMBERS.length} người)
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setSelectedMember(null)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                      selectedMember === null
                        ? "bg-[#e68b44] text-[#221004] font-semibold shadow-md"
                        : "bg-[#2c1e13] text-[#c9b4a1] hover:bg-[#3d2c1e]"
                    }`}
                  >
                    Tất cả (5)
                  </button>
                  {MEMBERS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setSelectedMember(selectedMember === m.id ? null : m.id)}
                      className={`group flex items-center gap-1.5 rounded-full px-3 py-1 text-xs transition-all ${
                        selectedMember === m.id
                          ? "bg-[#fae6cf] text-[#2a1708] font-bold ring-2 ring-[#e68b44]"
                          : "bg-[#291b11] text-[#d6c4b2] hover:bg-[#3d2b1d]"
                      }`}
                    >
                      <span
                        className="flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold text-white shadow-xs"
                        style={{ backgroundColor: m.color }}
                      >
                        {m.initial}
                      </span>
                      <span>{m.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Stats Banner */}
              <div className="mt-4 grid grid-cols-4 divide-x divide-[#543b27]/60 rounded-2xl border border-[#d4a373]/25 bg-[#25180f]/80 p-4 shadow-xl backdrop-blur-md">
                <div className="px-2 text-center">
                  <div className="font-serif-vintage text-2xl font-bold text-[#f7c293]">12</div>
                  <div className="font-mono-vintage text-[10px] uppercase text-[#a68e7b]">Chuyến đi</div>
                </div>
                <div className="px-2 text-center">
                  <div className="font-serif-vintage text-2xl font-bold text-[#f7c293]">18</div>
                  <div className="font-mono-vintage text-[10px] uppercase text-[#a68e7b]">Địa danh</div>
                </div>
                <div className="px-2 text-center">
                  <div className="font-serif-vintage text-2xl font-bold text-[#f7c293]">42</div>
                  <div className="font-mono-vintage text-[10px] uppercase text-[#a68e7b]">Ngày bên nhau</div>
                </div>
                <div className="px-2 text-center">
                  <div className="font-serif-vintage text-2xl font-bold text-[#f7c293]">85</div>
                  <div className="font-mono-vintage text-[10px] uppercase text-[#a68e7b]">Câu nói</div>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual Card (Matching screenshot) */}
            <div className="lg:col-span-6 lg:col-start-7 xl:col-span-7">
              <div className="group relative">
                {/* Decorative border backdrop */}
                <div className="absolute -inset-1.5 rounded-[2.5rem] bg-gradient-to-tr from-[#9e4e20]/60 via-[#445e2a]/40 to-[#c87635]/50 opacity-70 blur-lg transition duration-700 group-hover:opacity-100" />
                
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-[#d4a373]/30 bg-[#2b1b11] shadow-2xl">
                  <Image
                    src="/images/hero-vietnam-sunset.jpg"
                    alt="Vietnamese sunset beach with basket boats"
                    fill
                    priority
                    loading="eager"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                  />

                  {/* Gradient Overlay for Mood */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1b1007]/80 via-transparent to-transparent" />

                  {/* Floating Stamp Sticker */}
                  <div className="absolute top-6 right-6 rotate-3 rounded-lg border border-[#e6b185]/60 bg-[#28180e]/85 p-3 shadow-xl backdrop-blur-md transition-transform group-hover:rotate-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-vintage text-[11px] font-bold uppercase tracking-wider text-[#e68b44]">
                        ★ STAMP #12 · MŨI NÉ
                      </span>
                    </div>
                    <div className="font-mono-vintage text-[10px] text-[#cfb7a3]">
                      Golden Hour on Sand Dunes
                    </div>
                  </div>

                  {/* Caption Overlay */}
                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                    <div>
                      <span className="font-mono-vintage text-xs uppercase tracking-widest text-[#f5c79e]">
                        KỶ NIỆM GẦN NHẤT
                      </span>
                      <h3 className="font-serif-vintage text-xl font-medium text-[#fff3e4] sm:text-2xl">
                        Hoàng hôn bãi thuyền thúng Mũi Né
                      </h3>
                    </div>
                    <div className="hidden rounded-full border border-white/20 bg-black/40 px-3 py-1 font-mono-vintage text-xs text-[#fae6cf] backdrop-blur-sm sm:block">
                      12/2024 · 5/5 Bạn
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* LATEST STORIES SECTION (Matching the 3 cards in the screenshot) */}
        <section id="stories" className="py-12 border-t border-[#462d1b]/60">
          <div className="flex flex-col gap-2 mb-10">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-vintage text-3xl font-bold tracking-wider text-[#f8ede0] uppercase sm:text-4xl">
                LATEST STORIES
              </h2>
              <span className="font-mono-vintage text-xs uppercase tracking-widest text-[#c2966c]">
                {filteredStories.length} Chuyến đi ghi nhận
              </span>
            </div>
            <p className="font-sans text-sm text-[#baa38e]">
              Những hành trình mới nhất được các thành viên gắn thẻ và ghi nhật ký từng ngày.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredStories.map((story) => (
              <article
                key={story.id}
                className="group flex flex-col overflow-hidden rounded-[2rem] border border-[#a86536]/30 bg-[#8c532d]/90 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#f3a869]/70 hover:shadow-2xl hover:bg-[#995c33]"
              >
                {/* Card Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden p-4">
                  <div className="relative h-full w-full overflow-hidden rounded-2xl">
                    <Image
                      src={story.image}
                      alt={story.title}
                      fill
                      loading="eager"
                      className="object-cover transition-transform duration-500 group-hover:scale-108"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    {/* Stamp Badge */}
                    <div className="absolute top-3 left-3 rounded-md bg-[#241307]/80 px-2.5 py-1 font-mono-vintage text-[10px] font-bold text-[#f5b882] backdrop-blur-md">
                      STAMP #{story.stampNumber}
                    </div>
                  </div>
                </div>

                {/* Card Content (Matching screenshot typography & layout) */}
                <div className="flex flex-1 flex-col justify-between px-6 pb-6 pt-2">
                  <div className="space-y-2">
                    <h3 className="font-serif-vintage text-2xl font-bold leading-tight text-[#fdf4e8]">
                      {story.title}
                    </h3>
                    <p className="text-sm font-light leading-relaxed text-[#fae1cc]">
                      {story.subtitle}
                    </p>
                  </div>

                  {/* Members in Trip */}
                  <div className="my-4 flex items-center justify-between border-t border-[#ab6e44]/50 pt-3">
                    <div className="flex -space-x-1.5">
                      {story.members.map((mid) => {
                        const m = MEMBERS.find((x) => x.id === mid);
                        if (!m) return null;
                        return (
                          <div
                            key={mid}
                            title={m.name}
                            className="flex h-6 w-6 items-center justify-center rounded-full border border-[#8c532d] text-[10px] font-bold text-white shadow-xs"
                            style={{ backgroundColor: m.color }}
                          >
                            {m.initial}
                          </div>
                        );
                      })}
                    </div>
                    <span className="font-mono-vintage text-[11px] text-[#f2ceaf]">
                      {story.location} · {story.days} ngày
                    </span>
                  </div>

                  {/* Read More Button (Matches screenshot pill) */}
                  <button
                    onClick={() => setActiveStory(story)}
                    className="w-fit rounded-full bg-[#fae5ce] px-5 py-2 font-serif-vintage text-sm font-semibold text-[#482811] shadow-md transition-all duration-200 hover:scale-105 hover:bg-[#ffffff] hover:text-[#2d1706]"
                  >
                    Read More
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* INTERACTIVE REAL VIETNAM MAP SECTION */}
        <section id="map-section" className="py-16 border-t border-[#462d1b]/60">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            
            {/* Left: Map Description & Stamp Selector */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono-vintage text-xs uppercase tracking-widest text-[#e69854]">
                    BẢN ĐỒ CON DẤU HÀNH TRÌNH
                  </span>
                  <span className="rounded-full bg-[#27ae60]/20 text-[#2ecc71] px-2 py-0.5 font-mono-vintage text-[10px] font-semibold border border-[#27ae60]/30">
                    REAL LEAFLET MAP
                  </span>
                </div>
                <h2 className="font-serif-vintage text-4xl font-bold text-[#f8ede0]">
                  Dấu Chân Qua Dải Đất Hình Chữ S
                </h2>
                <p className="text-sm font-light leading-relaxed text-[#c7b29e]">
                  Bản đồ vệ tinh tương tác thực tế kết nối các con dấu theo thứ tự thời gian.
                  Bấm vào từng con dấu để bản đồ tự động bay (*fly-to*) tới địa danh đó.
                </p>
              </div>

              {/* Section Header & Action */}
              <div className="flex items-center justify-between gap-4 border-b border-[#462d1b]/60 pb-4">
                <div className="font-mono-vintage text-xs text-[#c2ab96]">
                  {MAP_STAMPS.length} địa danh đã ghi dấu
                </div>
                <button
                  onClick={() => setIsMapAddMode(!isMapAddMode)}
                  className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    isMapAddMode
                      ? "bg-[#e74c3c] text-white animate-pulse shadow-md"
                      : "border border-[#d4a373]/40 bg-[#352012]/80 text-[#f2be94] hover:bg-[#4d2d18] hover:border-[#f3a869]"
                  }`}
                >
                  <span>{isMapAddMode ? "✕ Hủy chọn điểm" : "📍 Chấm điểm mới"}</span>
                </button>
              </div>

              {/* Stamps List with Click-to-Focus */}
              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                {MAP_STAMPS.map((stamp) => (
                  <button
                    key={stamp.id}
                    onClick={() => setActiveStamp(stamp)}
                    className={`w-full flex items-center justify-between rounded-xl border p-3 transition-all text-left ${
                      activeStamp?.id === stamp.id
                        ? "border-[#e68b44] bg-[#422716] shadow-lg ring-1 ring-[#e68b44]"
                        : "border-[#523722]/60 bg-[#25170d]/60 hover:bg-[#342013]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c86835] font-serif-vintage text-base font-bold text-white shadow-md">
                        #{stamp.number}
                      </div>
                      <div>
                        <div className="font-serif-vintage text-base font-bold text-[#faeada]">
                          {stamp.name}
                        </div>
                        <div className="font-mono-vintage text-[11px] text-[#b39983]">
                          {stamp.region}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono-vintage text-xs text-[#e6aa77]">{stamp.date}</div>
                      <div className="font-mono-vintage text-[10px] text-[#8c7462]">
                        {stamp.lat.toFixed(2)}°, {stamp.lng.toFixed(2)}°
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Real Interactive Leaflet Map Component */}
            <div className="lg:col-span-7 h-[580px] sm:h-[640px] w-full">
              <VietnamMap
                stamps={MAP_STAMPS}
                activeStampId={activeStamp?.id}
                onSelectStamp={(stamp) => setActiveStamp(stamp)}
                isAddMode={isMapAddMode}
                onLocationPicked={(coords) => {
                  setPickedCoords(coords);
                  setIsAddModalOpen(true);
                  setIsMapAddMode(false);
                }}
              />
            </div>

          </div>
        </section>

        {/* MOSAIC GALLERY WALL */}
        <section id="gallery" className="py-16 border-t border-[#462d1b]/60">
          <div className="flex flex-col gap-2 mb-10">
            <span className="font-mono-vintage text-xs uppercase tracking-widest text-[#e69854]">
              BỨC TRANH CHẮP GHÉP
            </span>
            <h2 className="font-serif-vintage text-3xl font-bold tracking-wider text-[#f8ede0] uppercase sm:text-4xl">
              Mosaic Memories
            </h2>
            <p className="font-sans text-sm text-[#baa38e]">
              Toàn bộ ảnh từ các chuyến đi được tự động ghép mảnh với kích thước bất đối xứng, tạo cảm giác thủ công như dán ảnh vào sổ tay.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px] sm:auto-rows-[240px]">
            {/* Tile 1: Large (Sunset beach) */}
            <div className="relative md:col-span-2 md:row-span-2 overflow-hidden rounded-3xl border border-[#d4a373]/30 group min-h-[260px] md:min-h-0">
              <Image
                src="/images/hero-vietnam-sunset.jpg"
                alt="Hoàng hôn bãi biển"
                fill
                loading="eager"
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                <span className="font-mono-vintage text-xs text-[#e68b44]">STAMP #3 · BIỂN CHIỀU TÀ</span>
                <span className="font-serif-vintage text-lg font-bold text-white">Bãi thuyền thúng lúc hoàng hôn</span>
              </div>
            </div>

            {/* Tile 2 (Hanoi cafe friend) */}
            <div className="relative col-span-1 row-span-1 overflow-hidden rounded-3xl border border-[#d4a373]/30 group min-h-[200px] md:min-h-0">
              <Image
                src="/images/hanoi-cafe.jpg"
                alt="Quán cà phê và máy ảnh film"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                <span className="font-mono-vintage text-[10px] text-[#e68b44]">STAMP #1 · HÀ NỘI</span>
                <span className="font-serif-vintage text-sm font-bold text-white">Góc cà phê & Máy ảnh film</span>
              </div>
            </div>

            {/* Tile 3 (Hoi An Mot herbal drink) */}
            <div className="relative col-span-1 row-span-1 overflow-hidden rounded-3xl border border-[#d4a373]/30 group min-h-[200px] md:min-h-0">
              <Image
                src="/images/hoi-an-mot.jpg"
                alt="Trà thảo mộc Mót Hội An"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                <span className="font-mono-vintage text-[10px] text-[#e68b44]">STAMP #2 · HỘI AN</span>
                <span className="font-serif-vintage text-sm font-bold text-white">Nước Mót sả chanh cánh sen</span>
              </div>
            </div>
          </div>
        </section>

        {/* QUOTES SECTION ("Câu Nói Để Đời") */}
        <section id="quotes" className="py-16 border-t border-[#462d1b]/60">
          <div className="flex flex-col gap-2 mb-10 text-center items-center">
            <span className="font-mono-vintage text-xs uppercase tracking-widest text-[#e69854]">
              KỶ NIỆM BẰNG LỜI NÓI
            </span>
            <h2 className="font-serif-vintage text-3xl font-bold tracking-wider text-[#f8ede0] uppercase sm:text-4xl">
              Câu Nói Để Đời
            </h2>
            <p className="font-sans text-sm text-[#baa38e] max-w-lg">
              Những phát ngôn khó đỡ, hài hước hoặc xúc động được ghi lại nguyên văn giữa các chặng hành trình.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {QUOTES_LIST.map((q) => (
              <div
                key={q.id}
                className="paper-stack relative flex flex-col justify-between rounded-2xl border border-[#d4a373]/35 bg-[#2d1b10]/80 p-6 shadow-xl backdrop-blur-sm"
              >
                <div className="space-y-4">
                  <span className="font-serif-vintage text-4xl text-[#e68b44]">“</span>
                  <p className="font-serif-vintage text-lg italic leading-relaxed text-[#faeada]">
                    {q.text.replace(/[“”]/g, "")}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#543b27] pt-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#c86835] text-xs font-bold text-white shadow-xs">
                      {q.author.slice(0, 1)}
                    </span>
                    <div>
                      <div className="font-sans text-xs font-bold text-[#f7ede1]">{q.author}</div>
                      <div className="font-mono-vintage text-[10px] text-[#b09681]">{q.trip}</div>
                    </div>
                  </div>
                  <span className="font-mono-vintage text-[10px] text-[#8c7462]">{q.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER (Matching screenshot footer layout) */}
        <footer className="border-t border-[#462d1b]/80 py-12">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-6 font-mono-vintage text-xs uppercase tracking-widest text-[#caa789]">
              <a href="#stories" className="hover:text-white transition-colors">Stories</a>
              <a href="#gallery" className="hover:text-white transition-colors">Gallery</a>
              <a href="#map-section" className="hover:text-white transition-colors">About</a>
              <a href="#quotes" className="hover:text-white transition-colors">Contact</a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 text-[#caa789]">
              <a href="#" className="hover:text-white transition-colors" title="Facebook">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a href="#" className="hover:text-white transition-colors" title="X">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" className="hover:text-white transition-colors" title="YouTube">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a href="#" className="hover:text-white transition-colors" title="Instagram">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="mt-8 text-center font-mono-vintage text-[11px] text-[#785e49]">
            © 2024 Vietnamese Odyssey · Thiết kế theo phong cách Sổ Tay Du Hành (Analog Scrapbook)
          </div>
        </footer>

      </div>

      {/* STORY DETAIL MODAL */}
      {activeStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative max-w-2xl w-full rounded-3xl border border-[#d4a373]/40 bg-[#24150b] p-6 sm:p-8 shadow-2xl overflow-hidden">
            <button
              onClick={() => setActiveStory(null)}
              className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full bg-[#3d2414] text-[#fae1ca] hover:bg-[#57351f]"
            >
              ✕
            </button>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-[#c86835] px-2.5 py-1 font-mono-vintage text-xs font-bold text-white">
                  STAMP #{activeStory.stampNumber}
                </span>
                <span className="font-mono-vintage text-xs text-[#d49e72]">{activeStory.location} · {activeStory.date}</span>
              </div>

              <h3 className="font-serif-vintage text-3xl font-bold text-[#fae8d4]">
                {activeStory.title}
              </h3>

              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-[#593b26]">
                <Image
                  src={activeStory.image}
                  alt={activeStory.title}
                  fill
                  className="object-cover"
                />
              </div>

              <p className="text-sm font-light leading-relaxed text-[#dfcfbe]">
                {activeStory.subtitle} Đây là hành trình kéo dài {activeStory.days} ngày với đầy ắp những câu chuyện dở khóc dở cười và những tấm ảnh đẹp lưu giữ tuổi trẻ của cả nhóm.
              </p>

              {activeStory.highlightQuote && (
                <div className="rounded-xl border border-[#e69854]/40 bg-[#351e10] p-4">
                  <div className="font-mono-vintage text-[10px] uppercase text-[#e68b44]">
                    CÂU NÓI ĐÁNG NHỚ · {activeStory.quoteAuthor}
                  </div>
                  <div className="font-serif-vintage text-base italic text-[#fae6cf] mt-1">
                    “{activeStory.highlightQuote}”
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-[#462d1c] pt-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono-vintage text-xs text-[#baa08b]">Thành viên:</span>
                  <div className="flex -space-x-1">
                    {activeStory.members.map((mid) => {
                      const m = MEMBERS.find((x) => x.id === mid);
                      return m ? (
                        <div
                          key={mid}
                          title={m.name}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold text-white shadow-xs"
                          style={{ backgroundColor: m.color }}
                        >
                          {m.initial}
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>
                <button
                  onClick={() => setActiveStory(null)}
                  className="rounded-full bg-[#fae5ce] px-5 py-1.5 font-serif-vintage text-xs font-bold text-[#3d200e] hover:bg-white"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* QUICK ADD TRIP MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative max-w-lg w-full rounded-3xl border border-[#d4a373]/40 bg-[#24150b] p-6 sm:p-8 shadow-2xl">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full bg-[#3d2414] text-[#fae1ca] hover:bg-[#57351f]"
            >
              ✕
            </button>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="font-mono-vintage text-xs uppercase tracking-widest text-[#e69854]">
                  ĐÓNG DẤU CHUYẾN ĐI MỚI
                </span>
              </div>
              <h3 className="font-serif-vintage text-2xl font-bold text-[#fae8d4]">
                Thêm Chuyến Đi Vào Sổ Tay
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="font-mono-vintage text-xs text-[#c2a995]">Tên chuyến đi</label>
                  <input
                    type="text"
                    placeholder="VD: Mùa Thu Hà Nội..."
                    className="w-full mt-1 rounded-xl border border-[#593b26] bg-[#1a0f07] px-3.5 py-2 text-sm text-[#fae5ce] placeholder-[#7d6756] focus:border-[#e68b44] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-mono-vintage text-xs text-[#c2a995]">Địa danh</label>
                    <input
                      type="text"
                      placeholder="VD: Đà Lạt"
                      className="w-full mt-1 rounded-xl border border-[#593b26] bg-[#1a0f07] px-3.5 py-2 text-sm text-[#fae5ce] placeholder-[#7d6756] focus:border-[#e68b44] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-mono-vintage text-xs text-[#c2a995]">Thời gian</label>
                    <input
                      type="date"
                      className="w-full mt-1 rounded-xl border border-[#593b26] bg-[#1a0f07] px-3.5 py-2 text-sm text-[#fae5ce] focus:border-[#e68b44] focus:outline-none"
                    />
                  </div>
                </div>

                {pickedCoords && (
                  <div className="rounded-xl border border-[#e69854]/40 bg-[#351e10] p-3 flex items-center justify-between">
                    <div>
                      <span className="font-mono-vintage text-[10px] uppercase text-[#e68b44] block font-bold">
                        📍 TỌA ĐỘ ĐÃ CHỌN TỪ BẢN ĐỒ
                      </span>
                      <span className="font-mono-vintage text-xs text-[#fae6cf]">
                        {pickedCoords.lat.toFixed(4)}° N, {pickedCoords.lng.toFixed(4)}° E
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPickedCoords(null)}
                      className="text-xs text-[#c2966c] hover:text-white"
                    >
                      Bỏ chọn
                    </button>
                  </div>
                )}

                <div>
                  <label className="font-mono-vintage text-xs text-[#c2a995]">Ai đã tham gia?</label>
                  <div className="flex flex-wrap gap-2 mt-1.5">
                    {MEMBERS.map((m) => (
                      <span
                        key={m.id}
                        className="flex items-center gap-1.5 rounded-full border border-[#d4a373]/30 bg-[#351e10] px-3 py-1 text-xs text-[#fae5ce]"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: m.color }}
                        />
                        {m.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-[#462d1c] pt-4 mt-6">
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 font-mono-vintage text-xs text-[#baa08b] hover:text-white"
                >
                  Hủy
                </button>
                <button
                  onClick={() => {
                    alert("Đã lưu dấu ấn mới vào hành trình!");
                    setIsAddModalOpen(false);
                  }}
                  className="rounded-full bg-[#e68b44] px-6 py-2 font-serif-vintage text-sm font-bold text-[#200f04] shadow-lg hover:bg-[#fa9c52]"
                >
                  Đóng Dấu Ngay
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
