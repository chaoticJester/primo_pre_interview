# Merge Function (TypeScript)

ฟังก์ชัน `merge` รับ array ของตัวเลข 3 ชุด แล้วคืนค่าเป็น array เดียวที่เรียงจากน้อยไปมาก

## สิ่งที่ต้องมี

- [Node.js](https://nodejs.org/) เวอร์ชัน 18 ขึ้นไป (ตรวจสอบด้วย `node -v`)
- npm (ติดมากับ Node.js แล้ว ตรวจสอบด้วย `npm -v`)

## 1. ติดตั้ง Dependencies

```bash
git clone <repository-url>
cd primo_pre_interview
npm install
```

แพ็กเกจที่ใช้ (อยู่ใน `devDependencies`):

| แพ็กเกจ | หน้าที่ |
|---|---|
| `typescript` | คอมไพล์ TypeScript |
| `tsx` | รันไฟล์ `.ts` ได้โดยตรงโดยไม่ต้องคอมไพล์ก่อน |
| `vitest` | รัน unit test |
| `@types/node` | type definitions ของ Node.js |


ถ้าต้องการคอมไพล์เป็น JavaScript ให้รัน `npm run build` ไฟล์ที่ได้จะอยู่ในโฟลเดอร์ `dist/`

## 2. รัน Unit Test

```bash
npm test              # รันเทสต์ทั้งหมดครั้งเดียว
```

ตัวอย่างผลลัพธ์เมื่อเทสต์ผ่าน:

```
 ✓ src/merge.test.ts (2 tests)
   ✓ merge > รวมอาร์เรย์สามชุดและเรียงจากน้อยไปมาก
   ✓ merge > รองรับอาร์เรย์ว่าง

 Test Files  1 passed (1)
      Tests  2 passed (2)
```

## โครงสร้างโปรเจกต์

```
my-ts-project/
├── src/
│   ├── merge.ts        # ฟังก์ชัน merge
│   └── merge.test.ts   # unit test
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```