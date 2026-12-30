/* ============ PLAN ============ */
const PLAN = [
  {
    id: "d1", badge: "DAY 01", time: "~2.5 ساعة",
    title: "تنظيم البيانات + الرسومات",
    focus: "الفصل التاني كله: مفاهيم البيانات والجداول والرسومات — أسئلة اختيارات مضمونة.",
    tasks: [
      { id: "t1", text: "درس أساسيات البيانات والجداول التكرارية (f, rf, cf, midpoint)" },
      { id: "t2", text: "درس الرسومات: Histogram, Polygon, Ogive, Pareto, Scatter, Cross-tab" },
      { id: "t3", text: "بطاقات الفصل 2 — اعرف الفرق بين كل رسمة" },
      { id: "t4", text: "حل امتحان سريع على الفصل 2 (أول 5 أسئلة في الامتحان التجريبي)" }
    ]
  },
  {
    id: "d2", badge: "DAY 02", time: "~3 ساعات",
    title: "النزعة المركزية + البيانات المبوبة",
    focus: "أهم يوم: Mean / Median / Mode وحسابهم من الجداول التكرارية.",
    tasks: [
      { id: "t5", text: "درس النزعة المركزية (غير مبوبة) + Weighted Mean و GPA" },
      { id: "t6", text: "درس البيانات المبوبة: صيغة Median وما معنى c.f و L و w" },
      { id: "t7", text: "أعد حل مثال الـ 60 مشاهدة بإيدك من غير ما تبص على الحل" },
      { id: "t8", text: "بطاقات النزعة المركزية + أسئلة الامتحان من 6 إلى 21" }
    ]
  },
  {
    id: "d3", badge: "DAY 03", time: "~3 ساعات",
    title: "التشتت + Box Plot + المراجعة",
    focus: "Variance و SD و CV و SK والـ Box plot، وبعدين Class Work كامل.",
    tasks: [
      { id: "t9", text: "درس التشتت: Range, IQR, Population/Sample Variance, CV" },
      { id: "t10", text: "درس شكل التوزيع و Box Plot: الـ fences وقاعدة تحديد shape" },
      { id: "t11", text: "درس المراجعة النهائية: حل Class Work كامل لوحدك" },
      { id: "t12", text: "الامتحان التجريبي كامل + راجع الغلط فقط" }
    ]
  }
];

/* ============ FORMULA SHEET ============ */
const FRAC = (num, den) => `<span class="frac"><span class="num">${num}</span><span class="den">${den}</span></span>`;

const FORMULAS = [
  {
    tag: "MEAN", title: "المتوسط الحسابي (Population / Sample)",
    desc: "المتوسط = مجموع القيم ÷ عددها. Population رمزه μ والمقام N، Sample رمزه x̄ والمقام n.",
    formula: `μ = ${FRAC("ΣX", "N")} &nbsp;&nbsp; (parameter)<br>x̄ = ${FRAC("Σx", "n")} &nbsp;&nbsp; (statistic)`,
    note: "μ = Σx / N أو x̄ = Σx / n. بيتأثر بالقيم الشاذة (outliers)، ودائمًا Σ(x − mean) = 0."
  },
  {
    tag: "WEIGHTED", title: "المتوسط الموزون (Weighted Mean)",
    desc: "يُستخدم لما القيم مش كلها ليها نفس الوزن (GPA، درجات بأوزان، عدد الجالونات).",
    formula: `x̄_w = ${FRAC("Σ(wx)", "Σw")} = ${FRAC("w₁x₁ + w₂x₂ + ⋯", "w₁ + w₂ + ⋯")}`,
    note: "GPA: Σ(الساعات × النقاط) ÷ Σالساعات. مثال: 32 / 12 = 2.7."
  },
  {
    tag: "MEDIAN", title: "الوسيط (Median) — ترتيب أولًا",
    desc: "القيمة اللي في النص بعد ترتيب البيانات تصاعديًا أو تنازليًا.",
    formula: `Odd:  rank = ${FRAC("n + 1", "2")}<br>Even: average of ranks ${FRAC("n", "2")} and ${FRAC("n", "2")} + 1`,
    note: "لا يتأثر بالـ outliers. للترتيبي (ordinal) فقط في البيانات النوعية؛ لو القيمتين الأوسطين مختلفتين ما نعرفش نحسب median نوعي."
  },
  {
    tag: "MODE", title: "المنوال (Mode)",
    desc: "القيمة الأكثر تكرارًا في البيانات.",
    formula: `Mode = most frequent value`,
    note: "Unimodal = منوال واحد، Bimodal = منوالين، Multimodal = أكثر من اثنين، No mode = مفيش قيمة مكررة. يصلح للاسمي والترتيبي."
  },
  {
    tag: "GROUPED", title: "Mean و Mode للبيانات المبوبة",
    desc: "نستخدم منتصف الفئة M = (الحد الأدنى + الحد الأعلى) / 2.",
    formula: `Mean = ${FRAC("ΣfM", "Σf")} = ${FRAC("ΣfM", "n")}<br>Mode = midpoint of class with greatest f`,
    note: "Mode المبوبة = منتصف الفئة ذات أعلى تكرار. مثال الـ 60: Mean = 416/60 = 6.93، Mode = 8."
  },
  {
    tag: "GROUPED MEDIAN", title: "Median للبيانات المبوبة",
    desc: "أوّلًا نحدد فئة الوسيط: الفئة اللي عندها n/2 (أو Σf/2) عن طريق التكرار المتجمع c.f.",
    formula: `Median = L + [ ${FRAC("n/2 − c.f", "f_median")} ] × w`,
    note: "L = الحد الأدنى لفئة الوسيط · c.f = التكرار المتجمع قبل فئة الوسيط (بدون تكرارها) · f_median = تكرار فئة الوسيط · w = عرض الفئة. مثال: 7 + [(30−29)/19]×2 = 7.11."
  },
  {
    tag: "RANGE / IQR", title: "المدى والمدى الربيعي",
    desc: "Range أسهل مقياس تشتت لكنه يتأثر بالـ outliers لأنه يستخدم أكبر وأصغر قيمة فقط.",
    formula: `Range = largest − smallest<br>IQR = Q3 − Q1<br>Location of Pₚ = (n + 1) × ${FRAC("p", "100")}`,
    note: "Q1 = P25، Q2 = P50 = Median، Q3 = P75. لو location عشري خُد متوسط الرتبتين المحيطتين (4.25 → متوسط 4 و5). IQR يمثل تشتت النصف الأوسط (50%) من البيانات ولا يتأثر بالـ outliers."
  },
  {
    tag: "VARIANCE / SD", title: "التباين والانحراف المعياري (Population)",
    desc: "التباين = متوسط مربعات الابتعاد عن الـ mean. الانحراف المعياري = الجذر التربيعي للتباين.",
    formula: `σ² = ${FRAC("Σ(X − μ)²", "N")}<br>σ = √σ²`,
    note: "نفس الوحدة كالبيانات للـ SD. مثال 35,45,30,35,40,25: μ=35، σ²=250/6=41.7، σ=6.5."
  },
  {
    tag: "SAMPLE VARIANCE", title: "تباين وانحراف العينة (Sample)",
    desc: "لبيانات العينة نقسم على n − 1 (درجات الحرية) مش n.",
    formula: `s² = ${FRAC("Σ(X − x̄)²", "n − 1")}<br>s = √s²`,
    note: "لاحظ: Population ÷ N، Sample ÷ (n − 1)."
  },
  {
    tag: "GROUPED VARIANCE", title: "Variance و SD للبيانات المبوبة",
    desc: "نستخدم الميدبوينت M والتكرار f. طريقتان: صيغة التعريف أو الصيغة الحسابية.",
    formula: `σ² = ${FRAC("ΣfM² − (ΣfM)² / N", "N")}<br>s² = ${FRAC("ΣfM² − (ΣfM)² / n", "n − 1")}`,
    note: "Standard deviation = √variance. مثال الـ 60: σ² = 7.13، σ = 2.67. مثال الـ 122: s² = 57.11، s = 7.56."
  },
  {
    tag: "CV", title: "معامل الاختلاف (Coefficient of Variation)",
    desc: "نسبة الانحراف المعياري للمتوسط × 100 — للمقارنة بين مجموعتين مختلفتي الوحدات أو المتوسطات.",
    formula: `CV = ${FRAC("σ", "μ")} × 100 &nbsp;(population)<br>CV = ${FRAC("s", "x̄")} × 100 &nbsp;(sample)`,
    note: "كلما زاد CV زاد التشتت (variability). مثال: Math 13.48% vs Language 14.7% → اللغة أكثر تشتتًا."
  },
  {
    tag: "SKEWNESS", title: "معامل الالتواء (Coefficient of Skewness)",
    desc: "يوصف شكل التوزيع. إشارة SK تحدد اتجاه الالتواء.",
    formula: `SK = ${FRAC("3(μ − median)", "σ")} &nbsp;(population)<br>SK = ${FRAC("3(x̄ − median)", "s")} &nbsp;(sample)`,
    note: "SK < 0 → سالب الالتواء (يسار) · SK > 0 → موجب الالتواء (يمين) · SK = 0 → متماثل (bell/normal)."
  },
  {
    tag: "SHAPE ORDER", title: "العلاقة بين Mean و Median و Mode",
    desc: "ترتيب الثلاثة بيحدد شكل البيانات فورًا.",
    formula: `mean < median < mode → Negatively skewed (left)<br>mean = median = mode → Symmetric<br>mean > median > mode → Positively skewed (right)`,
    note: "في اليسار الذيل الأطول في اليسار والـ mean أصغرهم. في اليمين الذيل في اليمين والـ mean أكبرهم."
  },
  {
    tag: "BOX PLOT", title: "Box Plot — الخمسة أرقام والحدود",
    desc: "يُظهر min, Q1, median, Q3, max ويُستخدم لاكتشاف الـ outliers وشكل البيانات.",
    formula: `Lower inner = Q1 − 1.5 IQR &nbsp;·&nbsp; Upper inner = Q3 + 1.5 IQR<br>Lower outer = Q1 − 3 IQR &nbsp;·&nbsp; Upper outer = Q3 + 3 IQR`,
    note: "الوحدة بين inner و outer = outliers (داخل المدى outlier)، وما بعد outer = extremes. شكل التوزيع: (median−Q1) > (Q3−median) → سالب، أقل → موجب، متساوي → متماثل."
  },
  {
    tag: "GROUPED IQR", title: "Range للبيانات المبوبة",
    desc: "المدى للبيانات المبوبة يُحسب من منتصف الفئة الأولى والأخيرة.",
    formula: `Range = Midpoint_max − Midpoint_min`,
    note: "مثال: الفئات من 1–3 إلى 11–13: Range = 12 − 2 = 10."
  }
];

/* ============ LAB PRESETS ============ */
const LAB_PRESETS = [
  { label: "مثال الـ IQR (n=16)", data: "9 10 11 13 14 15 16 16 16 17 17 18 20 21 23 24" },
  { label: "مثال Population (n=6)", data: "35 45 30 35 40 25" },
  { label: "مثال في Outlier", data: "2 1 2 3 3 3 4 2 3 10" },
  { label: "مثال Range (n=9)", data: "5 15 20 25 21 10 17 7 60" },
  { label: "ساعات الإنترنت", data: "0 7 12 5 33 14 8 0 9 22" }
];
