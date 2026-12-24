// ===== สูตรคณิตศาสตร์ ม.ปลาย =====
// ตอนนี้มีบทตัวอย่าง 1 บท ไว้ดูรูปแบบ เพิ่มบทอื่นได้ด้วยการก๊อปบล็อก { ch: ..., } ไปวางต่อ
//
// แต่ละบทมี ch = เลขบท, title = ชื่อบท, items = รายการสูตร
// สูตรแต่ละตัว: name = ชื่อสูตร, formula = ตัวสูตร, vars = คำอธิบาย,
//               note = ข้อควรระวัง (ไม่ใส่ก็ได้), example = { q: โจทย์ตัวอย่าง, steps: วิธีทำทีละบรรทัด }
// สมการเขียนแบบ LaTeX ครอบด้วย $...$ และครอบข้อความด้วย String.raw`...`
// สูตรหลายตัวในกรอบเดียว คั่นด้วย <br> เพื่อขึ้นบรรทัดใหม่
window.FORMULAS = [
  {
    ch: 1, title: 'เลขยกกำลังและลอการิทึม (บทตัวอย่าง)',
    items: [
      {
        name: 'สมบัติของเลขยกกำลัง',
        formula: String.raw`$a^{m} \cdot a^{n} = a^{m+n}$<br>$\dfrac{a^{m}}{a^{n}} = a^{m-n}$<br>$(a^{m})^{n} = a^{mn}$`,
        vars: [String.raw`$a \neq 0$ และ $m, n$ เป็นจำนวนจริง`, String.raw`$a^{0} = 1$ และ $a^{-n} = \dfrac{1}{a^{n}}$`],
        example: {
          q: String.raw`จงหาค่าของ $\dfrac{2^{5} \cdot 2^{3}}{2^{6}}$`,
          steps: [String.raw`ตัวเศษ: $2^{5} \cdot 2^{3} = 2^{8}$`, String.raw`หาร: $\dfrac{2^{8}}{2^{6}} = 2^{2}$`, '<b>ตอบ 4</b>']
        }
      },
      {
        name: 'นิยามของลอการิทึม',
        formula: String.raw`$\log_{a} x = y \iff a^{y} = x$`,
        vars: [String.raw`$a > 0,\ a \neq 1$ และ $x > 0$`, String.raw`$\log x$ ที่ไม่เขียนฐาน หมายถึงฐาน 10`],
        example: {
          q: String.raw`จงหาค่าของ $\log_{3} 81$`,
          steps: [String.raw`ให้ $\log_{3} 81 = y$ จะได้ $3^{y} = 81 = 3^{4}$`, '<b>ตอบ 4</b>']
        }
      },
      {
        name: 'สมบัติของลอการิทึม',
        formula: String.raw`$\log_{a} xy = \log_{a} x + \log_{a} y$<br>$\log_{a} \dfrac{x}{y} = \log_{a} x - \log_{a} y$<br>$\log_{a} x^{n} = n\log_{a} x$`,
        vars: ['ใช้ได้เมื่อฐานเดียวกันเท่านั้น'],
        note: String.raw`$\log_{a}(x + y) \neq \log_{a} x + \log_{a} y$`,
        example: {
          q: String.raw`จงหาค่าของ $\log 4 + \log 25$`,
          steps: [String.raw`$\log 4 + \log 25 = \log (4 \times 25) = \log 100$`, String.raw`$\log 100 = \log 10^{2} = 2$`, '<b>ตอบ 2</b>']
        }
      }
    ]
  }
];
