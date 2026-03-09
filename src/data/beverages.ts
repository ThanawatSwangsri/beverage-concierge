export type Taste = "หวาน" | "หวานน้อย" | "เข้ม" | "สดชื่น" | "เปรี้ยว";
export type Caffeine = "ได้" | "ไม่เอา" | "น้อย";
export type DrinkType = "กาแฟ" | "ชา" | "นม" | "โซดา" | "สมูทตี้" | "น้ำผลไม้";
export type Mood = "ง่วง" | "ร้อน" | "ผ่อนคลาย" | "อยากสดชื่น";

export interface Beverage {
  id: string;
  name: string;
  type: DrinkType;
  taste: Taste[];
  caffeine: "high" | "low" | "none";
  containsMilk: boolean;
  tags: string[];
  imageUrl?: string;
}

export const beverages: Beverage[] = [
  // กาแฟ (Coffee)
  {
    id: "1",
    name: "อเมริกาโน่เย็น",
    type: "กาแฟ",
    taste: ["เข้ม", "สดชื่น"],
    caffeine: "high",
    containsMilk: false,
    tags: ["กาแฟ", "ไม่มีนม", "ตื่นแน่นอน"],
  },
  {
    id: "2",
    name: "ลาเต้เย็น",
    type: "กาแฟ",
    taste: ["หวานน้อย", "เข้ม"],
    caffeine: "high",
    containsMilk: true,
    tags: ["กาแฟ", "นม", "นุ่มนวล"],
  },
  {
    id: "3",
    name: "มอคค่าเย็น",
    type: "กาแฟ",
    taste: ["หวาน", "เข้ม"],
    caffeine: "high",
    containsMilk: true,
    tags: ["กาแฟ", "ช็อกโกแลต", "นม"],
  },
  // ชา (Tea)
  {
    id: "4",
    name: "ชามะนาว",
    type: "ชา",
    taste: ["เปรี้ยว", "สดชื่น"],
    caffeine: "low",
    containsMilk: false,
    tags: ["ชา", "ไลต์", "ไม่มีนม"],
  },
  {
    id: "5",
    name: "ชานมเย็น",
    type: "ชา",
    taste: ["หวาน", "หวานน้อย"],
    caffeine: "low",
    containsMilk: true,
    tags: ["ชา", "นม", "ยอดฮิต"],
  },
  {
    id: "6",
    name: "ชาเขียวมัทฉะลาเต้",
    type: "ชา",
    taste: ["หวานน้อย", "เข้ม"],
    caffeine: "low",
    containsMilk: true,
    tags: ["ชา", "มัทฉะ", "นม", "ผ่อนคลาย"],
  },
  // นม (Milk)
  {
    id: "7",
    name: "นมสดชมพู",
    type: "นม",
    taste: ["หวาน"],
    caffeine: "none",
    containsMilk: true,
    tags: ["นม", "ไม่มีคาเฟอีน", "เด็กดื่มได้"],
  },
  {
    id: "8",
    name: "โกโก้เย็น",
    type: "นม",
    taste: ["หวาน", "เข้ม"],
    caffeine: "low",
    containsMilk: true,
    tags: ["โกโก้", "นม", "เข้มข้น"],
  },
  // โซดา (Soda)
  {
    id: "9",
    name: "สตรอว์เบอร์รีโซดา",
    type: "โซดา",
    taste: ["หวาน", "เปรี้ยว", "สดชื่น"],
    caffeine: "none",
    containsMilk: false,
    tags: ["โซดา", "ไม่มีคาเฟอีน", "ซ่า"],
  },
  {
    id: "10",
    name: "ยูซุโซดา",
    type: "โซดา",
    taste: ["เปรี้ยว", "สดชื่น"],
    caffeine: "none",
    containsMilk: false,
    tags: ["โซดา", "ไม่มีคาเฟอีน", "ส้มยูซุ"],
  },
  {
    id: "11",
    name: "อิตาเลียนบลูโซดา",
    type: "โซดา",
    taste: ["หวานน้อย", "สดชื่น"],
    caffeine: "none",
    containsMilk: false,
    tags: ["โซดา", "ไม่มีคาเฟอีน", "คลายร้อน"],
  },
  // สมูทตี้ (Smoothie)
  {
    id: "12",
    name: "มิกซ์เบอร์รี่สมูทตี้",
    type: "สมูทตี้",
    taste: ["เปรี้ยว", "หวานน้อย", "สดชื่น"],
    caffeine: "none",
    containsMilk: false, // assuming sorbet/water base blend
    tags: ["สมูทตี้", "เฮลตี้", "ผลไม้", "ไม่มีนม"],
  },
  {
    id: "13",
    name: "สตรอว์เบอร์รีโยเกิร์ตสมูทตี้",
    type: "สมูทตี้",
    taste: ["หวาน", "เปรี้ยว"],
    caffeine: "none",
    containsMilk: true,
    tags: ["สมูทตี้", "โยเกิร์ต", "นม"],
  },
  // น้ำผลไม้ (Juice)
  {
    id: "14",
    name: "น้ำส้มคั้นสด",
    type: "น้ำผลไม้",
    taste: ["เปรี้ยว", "สดชื่น"],
    caffeine: "none",
    containsMilk: false,
    tags: ["น้ำผลไม้", "วิตามินซี", "ไม่มีคาเฟอีน"],
  },
  {
    id: "15",
    name: "น้ำมะพร้าวอ่อน",
    type: "น้ำผลไม้",
    taste: ["หวานน้อย", "สดชื่น"],
    caffeine: "none",
    containsMilk: false,
    tags: ["น้ำผลไม้", "ธรรมชาติ", "ไม่มีคาเฟอีน"],
  }
];
