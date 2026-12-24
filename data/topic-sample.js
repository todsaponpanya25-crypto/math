// ===== ชุดตัวอย่าง: เลขยกกำลังและลอการิทึม =====
// ชุดนี้มีไว้ทดลองระบบ ลบทิ้งได้เมื่อมีข้อสอบจริง
//
// วิธีเขียนสมการคณิต: ครอบด้วย $...$ แล้วเขียนแบบ LaTeX
//   $x^{2}$          = x ยกกำลัง 2
//   $\frac{a}{b}$    = เศษส่วน a ส่วน b
//   $\sqrt{18}$      = รากที่สองของ 18
//   $\log_{2} 32$    = log ฐาน 2 ของ 32
//   $$...$$          = สมการบรรทัดใหญ่แยกออกมา
// ข้อความที่มีสมการให้ครอบด้วย String.raw`...` (เครื่องหมาย ` คือปุ่มซ้ายของเลข 1)
window.EXAM = {
  questions: [
    {
      text: String.raw`ค่าของ $2^{3} \cdot 2^{4}$ เท่ากับข้อใด`,
      choices: [String.raw`$2^{7}$`, String.raw`$2^{12}$`, String.raw`$4^{7}$`, String.raw`$4^{12}$`],
      answer: 1,
      explain: String.raw`ฐานเดียวกันคูณกัน เลขชี้กำลังบวกกัน: $a^{m} \cdot a^{n} = a^{m+n}$ จึงได้ $2^{3+4} = 2^{7}$`
    },
    {
      text: String.raw`ค่าของ $\log_{2} 32$ เท่ากับข้อใด`,
      choices: ['4', '5', '6', '16'],
      answer: 2,
      explain: String.raw`$\log_{2} 32 = x$ แปลว่า $2^{x} = 32 = 2^{5}$ จึงได้ $x = 5$`
    },
    {
      text: String.raw`ค่าของ $$\sqrt{18} + \sqrt{8}$$ เท่ากับข้อใด`,
      choices: [String.raw`$\sqrt{26}$`, String.raw`$5\sqrt{2}$`, String.raw`$6\sqrt{2}$`, String.raw`$7\sqrt{2}$`],
      answer: 2,
      explain: String.raw`$\sqrt{18} = \sqrt{9 \cdot 2} = 3\sqrt{2}$ และ $\sqrt{8} = \sqrt{4 \cdot 2} = 2\sqrt{2}$ รวมกันได้ $5\sqrt{2}$ (ระวัง: $\sqrt{a} + \sqrt{b} \neq \sqrt{a + b}$)`
    }
  ]
};
