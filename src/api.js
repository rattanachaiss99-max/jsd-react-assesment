const BASE = "https://67eca027aa794fb3222e43e2.mockapi.io/members";

// GET /members โหลดรายชื่อทั้งหมด
export async function getMembers() {
  const res = await fetch(BASE);
  if (!res.ok) throw new Error("โหลดรายชื่อไม่สำเร็จ");
  return res.json();
}

// POST /members สร้าง member
export async function createMember(member) {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(member),
  });
  if (!res.ok) throw new Error("สร้าง member ไม่สำเร็จ");
  return res.json();
}

// DELETE /members/:id ลบตาม id
export async function deleteMember(id) {
  const res = await fetch(`${BASE}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("ลบ member ไม่สำเร็จ");
  return res.json();
}
