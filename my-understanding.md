# ความเข้าใจของฉัน — Generation Thailand React Assessment

> บันทึกฉบับร่าง โปรดนำจุดต่าง ๆ ไปเขียนใหม่ด้วยภาษาของตัวเองก่อนส่ง

## 1. เหตุผลที่แบ่ง UI ออกเป็นส่วนย่อย (components)

ฉันแยกแอปออกเป็น component เล็ก ๆ ที่ทำหน้าที่ชัดเจน แทนที่จะเขียนรวมเป็นไฟล์เดียว:

- **`App.jsx`** — ไฟล์ราก ใช้ตัดสินใจว่าจะแสดงหน้าไหนตามค่า `currentView`
- **`Header.jsx`** — แถบเมนูด้านบน (ลิงก์ `Home` / `Owner` มุมขวา) ตาม requirement
- **`RoleCards.jsx`** — การ์ด 2 ใบ (`User Home Section` / `Admin Home Section`) ใช้ซ้ำใน 3 หน้า เลยแยกเป็น component เดียวไม่ต้องเขียนซ้ำ
- **`HomeView.jsx`** — หน้าที่ 1 (หน้าเลือกบทบาท)
- **`UserView.jsx`** — หน้าที่ 2 (ตารางผู้ใช้ แบบอ่านอย่างเดียว)
- **`AdminView.jsx`** — หน้าที่ 3 (ฟอร์มสร้าง + ตารางพร้อมปุ่ม Delete)
- **`OwnerView.jsx`** — หน้าที่ 4 (โปรไฟล์มีรูป + ประวัติ)
- **`context/AppContext.jsx`** — เก็บ state ร่วม + ฮูก `useApp()`
- **`api.js`** — แยกการเรียก `fetch` ออกจาก UI (GET / POST / DELETE)

**แยกทำไม:** แต่ละหน้าทำหน้าที่ต่างกัน การแยกกันทำให้อ่านง่าย ทดสอบง่าย และแก้ไขง่าย ส่วนที่ใช้ซ้ำ (`RoleCards`, `Header`) ถูกดึงออกมาเป็น component เดียวกันไม่ต้องเขียน UI เดิมซ้ำ 3 รอบ การเก็บ `fetch` ไว้ใน `api.js` ทำให้ component ต่าง ๆ โฟกัสแค่การแสดงผล ไม่ต้องรู้ว่าดึงข้อมูลมาอย่างไร

## 2. state variables ที่สร้าง

- **`currentView`** (`'home' | 'user' | 'admin' | 'owner'`) — เก็บว่ากำลังอยู่หน้าไหน ไม่มีตัวนี้จะสลับหน้าไม่ได้
- **`members`** (array) — รายชื่อผู้ใช้ที่โหลดมาจาก API หน้า User และ Admin ต้องใช้รายชื่อเดียวกัน
- **`loading`** (boolean) — เป็น true ตอนกำลังรอคำตอบจาก API เพื่อแสดงข้อความ "กำลังโหลดรายชื่อ…"
- **`error`** (string | null) — เก็บข้อความผิดพลาดถ้าล้มเหลวให้ UI แสดงแทน
- **`form`** (`{ name, lastname, position }`) — อยู่แค่ใน `AdminView` เก็บค่าสามช่องตอนแอดมินพิมพ์ ก่อนกดบันทึก

**เหตุผล:** `currentView` นำทาง, `members/loading/error` แทนการดึงข้อมูล, `form` เป็น state ของ UI ที่มีแค่ฟอร์มแอดมินใช้เลยอยู่ใน component นั้น (ไม่ต้องเข้า Context)

## 3. จัดการ state อย่างไร

**props** จาก `App` ลงไปแต่ละหน้า ภายทีหลังจึง refactor มาใช้ **React Context** (`AppContext` + `useApp()`)

**ทำไมถึงใช้ Context:** state ที่แชร์กัน (`currentView`, `members`, `loading`, `error` และฟังก์ชันเพิ่ม/ลบ) เกือบทุกหน้าต้องใช้ ถ้าส่งเป็น Context ให้ component ใดก็ได้อ่าน state โดยตรงผ่าน `useApp()` โดยไม่ผ่าน props

ส่วน state ที่มีแค่ component เดียวใช้ (`form` ใน `AdminView`) ยังคงเป็น `useState` ธรรมดา

## 4. `useEffect`

```jsx
useEffect(() => {
  let active = true;
  getMembers()
    .then((data) => {
      if (active) {
        setMembers(data);
        setLoading(false);
      }
    })
    .catch((err) => {
      if (active) {
        setError(err.message);
        setLoading(false);
      }
    });
  return () => {
    active = false;
  };
}, []);
```

**วิธีใช้:** `useEffect(() => {...}, [])` รันโค้ด **ครั้งเดียวหลัง component ถูกติดตั้งครั้งแรก** (อาร์เรย์ว่าง `[]` แปลว่า "ไม่มี dependency รันตอน mount อย่างเดียว") ด้านในเรียก `getMembers()` เพื่อดึงรายชื่อ ส่วน `return () => { active = false }` คือฟังก์ชันทำความสะอาด (cleanup)

**ทำไม:** ดึงข้อมูลตอน mount ทำให้ตารางถูกเติมทันทีที่เปิดแอป ธง `active` ป้องกันไม่ให้ `setMembers` ทำงานหลัง component ถูกถอดออก (ซึ่งจะเตือนหรือพัง) ฉันใช้ `useEffect` เพราะการโหลดข้อมูลคือ **side effect** (เรียก network) และกฎของ React บอกว่าห้ามรัน side effect ตอน render ต้องไว้ใน `useEffect`

## 5. จะใช้ `fetch()` โดยไม่มี `useEffect` ได้ไหม

**ได้ แต่ทำได้แค่บางกรณี**

- **ใน event handler** (เช่น ใน `onClick` ของปุ่ม) ใช้ `fetch()` ได้เลยโดยไม่ต้องมี `useEffect`:

  ```jsx
  const handleSave = async () => {
    await addMember(form);
  };
  ```

  นี่คือวิธีที่ปุ่ม "Save" และ "Delete" ทำ — ดึงข้อมูลเฉพาะตอนผู้ใช้คลิก ไม่ใช่ตอน render

สรุป: `fetch` ไม่ต้องใช้ `useEffect` / `fetch` ตอนโหลดหน้า = ห่อด้วย `useEffect`

## 6. `fetch()`

**ต้องเป็น asynchronous เท่านั้น**

`fetch()` คืนค่าเป็น **Promise** และใช้ `async/await` (หรือ `.then()`) คำขอ network ใช้เวลา (มิลลิวินาทีถึงวินาที) และเบราว์เซอร์ต้องยังตอบสนองได้ขณะรอ ถ้า `fetch` เป็น synchronous ทั้งหน้าจะแฟรีซจนกว่าจะได้คำตอบ — ประสบการณ์ผู้ใช้แย่

## 7. บันทึกอื่น ๆ และคำถามเกี่ยวกับ React / Frontend

**บันทึก**

- **rendering** (`currentView === 'home' && <HomeView />`) คือวิธี "เราต์ติ้ง" ระหว่างหน้าโดยไม่ใช้ React Router — เหมาะกับแอปเล็กนี้และโชว์ `useState` ชัดเจน
- **updates**: ไม่แก้ state โดยตรง ใช้ `[...prev, created]` และ `filter(...)` เพื่อให้ React เห็นการเปลี่ยนแปลงและ render ใหม่ ถ้า mutate (`members.push(x)`) UI จะไม่อัปเดต
- **Keys**: แต่ละแถวในลิสต์ใช้ `key={m.id}` React ต้องการ id เสถียรเพื่อติดตามแถว ฉันใช้ `id` จาก server (เป็น string)
- **API**: API คืน `lastname` (ตัวเล็ก) ไม่ใช่ `lastName` ฉันจับคู่ตาม API เลยเพื่อไม่ให้คอลัมน์ว่าง
- **Separation of concerns**: `api.js` รู้เรื่อง URL, component รู้เรื่องการแสดงผล ทำให้ชั้นข้อมูลเปลี่ยนหรือทดสอบง่าย
