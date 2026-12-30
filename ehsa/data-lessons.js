const LESSONS = [
  {
    id: "basics",
    short: "أساسيات البيانات",
    title: "أساسيات البيانات والجداول التكرارية",
    kicker: "CHAPTER 2 · PART 1",
    mins: 12,
    tags: ["الفصل 2", "تأسيس"],
    html: `
      <p class="lead">قبل أي حساب، لازم تعرف نوع البيانات والجدول اللي قصادك. الفصل التاني كله أسئلة مفاهيم واختيارات، فالمذاكرة هنا سريعة ومضمونة.</p>

      <h3>1) أنواع البيانات</h3>
      <table class="tbl">
        <tr><th>النوع</th><th>المعنى</th><th>أمثلة</th></tr>
        <tr><td class="txt"><b>Qualitative</b> (نوعية)</td><td class="txt">صفات مش أرقام: اسمية Nominal أو ترتيبية Ordinal</td><td class="txt">اللون، الجنس، الحالة الاجتماعية، التقدير (A/B/C)</td></tr>
        <tr><td class="txt"><b>Quantitative</b> (كمية)</td><td class="txt">أرقام قابلة للحساب: متصلة Continuous أو منفصلة Discrete</td><td class="txt">الطول، الوزن، عدد السيارات، العمر</td></tr>
      </table>
      <div class="lesson-callout"><span class="callout-title">نقطة مهمة</span> عدد السيارات <b>كمية منفصلة</b> (بتتعد)، أما الطول والوزن <b>كمية متصلة</b> (بتتقاس).</div>

      <h3>2) جدول التوزيع التكراري (Frequency Distribution)</h3>
      <p>لبيانات كمية كثيرة، بنقسّمها لفئات (classes) وبنعدّ كل فئة كام مرة اتكررت:</p>
      <ul>
        <li><b>f</b> = التكرار (frequency): عدد المشاهدات في الفئة.</li>
        <li><b>Midpoint (M)</b> = منتصف الفئة = (الحد الأدنى + الحد الأعلى) ÷ 2.</li>
        <li><b>Relative Frequency (r.f)</b> = f ÷ n (أو f ÷ Σf).</li>
        <li><b>Cumulative Frequency (c.f)</b> = مجموع التكرارات حتى الفئة (تجميع تراكمي).</li>
        <li><b>Relative Cumulative Frequency (c.r.f)</b> = c.f ÷ n.</li>
        <li><b>Class width (w)</b> = الفرق بين الحدين السفليين لفئتين متتاليتين (أو (max − min) ÷ عدد الفئات مع تقريب لأعلى).</li>
      </ul>
      <div class="formula-box"><span class="fb-label">Example</span>class 20 up to 30 → width w = 10, midpoint M = <b>(20 + 30) / 2 = 25</b></div>

      <h3>3) جدول ذو متغيرين: Cross Tabulation</h3>
      <p>جدول ثنائي الأبعاد (صفوف × أعمدة) يعرض تكرار متغيرين معًا، واحد كمي وواحد نوعي أو العكس. مثال المحاضرة: 177 موظف بنك موزعين حسب <b>الرضا الوظيفي (1–5)</b> × <b>الفئة العمرية</b> (Under 30 / 30–50 / Over 50).</p>
      <ul>
        <li>القراءة الصح: صف = رضا معين، عمود = فئة عمرية، الخلية = العدد المشترك.</li>
        <li>مثال: 14 موظف في فئة 30–50 يشعرون بعدم الرضا (dissatisfied).</li>
        <li>65 موظف في فئة 30–50 بغض النظر عن شعورهم، و49 موظف يشعرون بالرضا بغض النظر عن العمر.</li>
      </ul>
      <div class="lesson-callout warn"><span class="callout-title">غلطة شائعة</span> في الجدول التكراري، الـ <b>c.f</b> بيتجمع من فوق لتحت (تصاعدي). متجمعش من النص. وفي الـ Median المبوبة الـ c.f المستخدم هو <b>اللي قبل فئة الوسيط</b> فقط.</div>
    `
  },
  {
    id: "charts",
    short: "الرسومات البيانية",
    title: "الرسومات البيانية: كل رسمة وإمتى نستخدمها",
    kicker: "CHAPTER 2 · PART 2",
    mins: 12,
    tags: ["الفصل 2", "رسومات"],
    html: `
      <p class="lead">أسئلة الرسم في الامتحان بتدور حوالين سؤال واحد: <b>بيانات إيه اللي يناسبها الرسمة دي؟</b> اربط كل رسمة بنوع البيانات.</p>

      <h3>الجدول الذهبي للرسومات</h3>
      <table class="tbl">
        <tr><th>الرسمة</th><th>نوع البيانات</th><th>الفكرة / المميز</th></tr>
        <tr><td class="txt"><b>Histogram</b></td><td class="txt">كمية (مبوبة)</td><td class="txt">أعمدة <b>ملزوقة</b>، المحور الأفقي فئات، الارتفاع تكرار</td></tr>
        <tr><td class="txt"><b>Polygon</b></td><td class="txt">كمية (مبوبة)</td><td class="txt">خط يصل بين نقاط منتصف الفئة (midpoints) مع ارتفاع = التكرار</td></tr>
        <tr><td class="txt"><b>Ogive</b></td><td class="txt">كمية (مبوبة)</td><td class="txt">منحنى <b>التكرار المتجمع</b> (c.f) — تصاعدي أو هابط</td></tr>
        <tr><td class="txt"><b>Stem-and-leaf</b></td><td class="txt">كمية غير مبوبة</td><td class="txt">الساق Stem = رقم العشرات، الورقة Leaf = الآحاد؛ بيحافظ على القيم الأصلية</td></tr>
        <tr><td class="txt"><b>Vertical line graph</b></td><td class="txt">كمية منفصلة</td><td class="txt">خط رأسي فوق كل قيمة (discrete data)</td></tr>
        <tr><td class="txt"><b>Bar chart</b></td><td class="txt">نوعية (Qualitative)</td><td class="txt">أعمدة <b>منفصلة</b>، الترتيب مش مهم</td></tr>
        <tr><td class="txt"><b>Pie chart</b></td><td class="txt">نوعية</td><td class="txt">نسبة كل فئة من الدائرة (الزاوية = النسبة × 360°)</td></tr>
        <tr><td class="txt"><b>Pareto chart</b></td><td class="txt">نوعية</td><td class="txt">أعمدة من الأكبر للأصغر + منحنى النسبة التراكمية؛ قاعدة 80/20 (Vital few / Trivial many)</td></tr>
        <tr><td class="txt"><b>Scatter plot</b></td><td class="txt">متغيرين كميين</td><td class="txt">كل نقطة = (x, y)؛ يفحص وجود علاقة (طردية / عكسية)</td></tr>
      </table>

      <h3>تفاصيل مهمة</h3>
      <ul>
        <li><b>Histogram vs Bar chart:</b> الاتنين أعمدة، بس الـ Histogram للكمي وفيه أعمدة ملتصقة، والـ Bar للنوعي والأعمدة متباعدة.</li>
        <li><b>Pareto:</b> لو التكرارات 10، 7، 3 فالأعمدة بترتيب تنازلي B ثم S ثم W، والخط التراكمي بيوصل 100%. الـ 80% تقريبًا بتفصل الـ "vital few" (B) عن "trivial many" (S, W).</li>
        <li><b>Ogive:</b> يجاوب على أسئلة "كام مشاهدة أقل من قيمة معينة؟" لأن المحور الرأسي تكرار متجمع.</li>
        <li><b>Scatter:</b> لو النقط ماشية من أسفل يسار لأعلى يمين → علاقة طردية (direct/positive)؛ من أعلى يسار لأسفل يمين → عكسية (inverse/negative).</li>
      </ul>
      <div class="formula-box"><span class="fb-label">Scatter example</span>Hours (x):  1   2   3   4   5   6   7   8   9<br>Scores (y): 20  35  35  42  60  70  80  80  100<br>→ relationship is <b>direct (positive)</b></div>
      <div class="lesson-callout good"><span class="callout-title">حيلة الحفظ</span> كمي مبوب؟ Histogram / Polygon / Ogive. كمي خام؟ Stem-and-leaf / Scatter. نوعي؟ Bar / Pie / Pareto. منفصل؟ Vertical line graph.</div>
    `
  },
  {
    id: "central",
    short: "النزعة المركزية",
    title: "مقاييس النزعة المركزية — غير مبوبة",
    kicker: "CHAPTER 3 · MEASURES OF CENTRAL TENDENCY",
    mins: 18,
    tags: ["Chapter 3", "أساسي"],
    html: `
      <p class="lead">Mean و Median و Mode: كل واحد ليه استخدامه، والأسئلة بتحب تسأل "إمتى نستخدم إيه؟" وحسابات مباشرة.</p>

      <h3>1) Mean (المتوسط الحسابي)</h3>
      <div class="formula-box"><span class="fb-label">Population</span>μ = <span class="frac"><span class="num">ΣX</span><span class="den">N</span></span> &nbsp; (parameter)<br><span class="fb-label">Sample</span>x̄ = <span class="frac"><span class="num">Σx</span><span class="den">n</span></span> &nbsp; (statistic)<br><span class="comment">// mean is affected by outliers (extreme values)</span><br><b>Σ(x − mean) = 0</b></div>
      <ul>
        <li>أكثر مقياس شيوعًا، ويستخدم افتراضيًا <b>إلا في الحالتين الجايين</b>.</li>
        <li>يتأثر بالقيم الشاذة (outliers) — لو فيه قيمة كبيرة أوي المتوسط يتحرك.</li>
        <li>مجموع انحرافات القيم عن المتوسط = صفر دائمًا.</li>
      </ul>
      <div class="worked">
        <div class="worked-title">مثال</div>
        <p>عينة n = 10: <code>2  1  2  3  3  3  4  2  3  10</code></p>
        <div class="solution">
          <span class="sol-tag">SOLUTION</span>
          <p>x̄ = (2+1+2+3+3+3+4+2+3+10) ÷ 10 = 33 ÷ 10 = <b>3.3</b></p>
          <p>لو شيلنا الـ outlier (10): x̄ = 23 ÷ 9 = <b>2.6</b> → المتوسط اتأثر جدًا.</p>
        </div>
      </div>

      <h3>2) Median (الوسيط)</h3>
      <ol class="steps">
        <li>رتّب البيانات تصاعديًا (أو تنازليًا).</li>
        <li>لو <b>n فردي</b>: الدرجة بين القيم (rank) = (n + 1) ÷ 2، والقيمة اللي عندها هي الوسيط.</li>
        <li>لو <b>n زوجي</b>: الوسيط بين الرتبتين n/2 و (n/2 + 1)، ونأخذ متوسط القيمتين.</li>
      </ol>
      <ul>
        <li>يقسم البيانات 50% أقل و50% أعلى.</li>
        <li><b>لا يتأثر بالـ outliers</b> → استخدمه لما البيانات فيها قيم شاذة.</li>
      </ul>
      <div class="worked">
        <div class="worked-title">مثال</div>
        <p>نفس البيانات: <code>1  2  2  2  3  3  3  3  4  10</code> — n = 10 (even)</p>
        <div class="solution"><span class="sol-tag">SOLUTION</span><p>الوسيط بين الرتبة 5 والرتبة 6: (3 + 3) ÷ 2 = <b>3</b></p></div>
      </div>

      <h3>3) Mode (المنوال)</h3>
      <p>القيمة الأكثر تكرارًا. مفيد لما التكرار نفسه هو المهم (تكرار رقم معين في البيانات).</p>
      <table class="tbl">
        <tr><th>البيانات</th><th>Mode</th><th>النوع</th></tr>
        <tr><td>11 9 13 6 8 9 20 3</td><td>9</td><td class="txt">Unimodal</td></tr>
        <tr><td>11 9 13 6 8 9 20 3 9 8 5 8</td><td>8 و 9</td><td class="txt">Bimodal</td></tr>
        <tr><td>5 10 3 70 14</td><td>لا يوجد</td><td class="txt">No mode</td></tr>
      </table>
      <p>أكثر من منوالين → <b>Multimodal</b>.</p>

      <h3>4) القاعدة: نستخدم إيه؟</h3>
      <ol class="steps">
        <li>البيانات فيها <b>extreme values</b>؟ → <b>Median</b>.</li>
        <li>السؤال عن تكرار رقم أو أرقام معينة (أو بيانات نوعية)؟ → <b>Mode</b>.</li>
        <li>غير الحالتين؟ → <b>Mean</b>.</li>
      </ol>

      <h3>5) البيانات النوعية (Qualitative)</h3>
      <ul>
        <li><b>Median</b> يُستخدم فقط للبيانات <b>الترتيبية (ordinal)</b>، وبنفس خطوات الوسيط بعد ترتيب الفئات. لو القيمتين الأوسطين مختلفتين (زوجي) → <b>لا يمكن حساب الوسيط</b>.</li>
        <li><b>Mode</b> يُستخدم للـ <b>Nominal أو Ordinal</b> — أكثر فئة تكرارًا.</li>
      </ul>
      <div class="worked">
        <div class="worked-title">مثال Median نوعي</div>
        <p>المقاسات: <code>L  M  M  S  S  XL  L  S  S</code> (S صغير، M متوسط، L كبير، XL أكبر)</p>
        <div class="solution">
          <span class="sol-tag">SOLUTION</span>
          <p>الترتيب: S S S S <b>M</b> M L L XL — n = 9 فردي، rank = (9+1)/2 = 5 → <b>Median = M</b></p>
          <p>لو n = 10: S S S S <b>M | M</b> M L L XL → الرتبتين 5 و6 = (M + M)/2 = <b>M</b> (لو مختلفتين نعرف؟ لا → لا يمكن الحساب).</p>
        </div>
      </div>
      <div class="worked">
        <div class="worked-title">مثال Mode نوعي</div>
        <p>ألوان 10 عربيات: Black, Red, White, Black, Blue, Black, Red, White, Red, Black</p>
        <div class="solution"><span class="sol-tag">SOLUTION</span><p>Black تكرر 4 مرات (أعلى تكرار) → <b>Modal color = Black</b></p></div>
      </div>

      <h3>6) Weighted Mean (المتوسط الموزون)</h3>
      <p>يستخدم لما القيم <b>مش متساوية التمثيل</b> (ليها أوزان مختلفة):</p>
      <div class="formula-box">x̄_w = <span class="frac"><span class="num">Σ(wx)</span><span class="den">Σw</span></span> = <span class="frac"><span class="num">w₁x₁ + w₂x₂ + w₃x₃ + ⋯</span><span class="den">w₁ + w₂ + w₃ + ⋯</span></span></div>
      <div class="worked">
        <div class="worked-title">مثال GPA</div>
        <p>English 3 ساعات (A=4) · Psychology 3 (C=2) · Biology 4 (B=3) · PE 2 (D=1)</p>
        <div class="solution">
          <span class="sol-tag">SOLUTION</span>
          <p>x̄_w = (3×4 + 3×2 + 4×3 + 2×1) ÷ (3+3+4+2) = 32 ÷ 12 = <b>2.7</b></p>
        </div>
      </div>

      <h3>7) شكل البيانات من ترتيب الثلاثة</h3>
      <div class="formula-box">Negative (Left) Skewed: &nbsp; <b>mean &lt; median &lt; mode</b><br>Symmetric: &nbsp; <b>mean = median = mode</b><br>Positive (Right) Skewed: &nbsp; <b>mean &gt; median &gt; mode</b></div>
      <div class="worked">
        <div class="worked-title">مثال ساعات الإنترنت</div>
        <p>0 7 12 5 33 14 8 0 9 22 → Mean = 11، Median = 8.5، Mode = 0</p>
        <div class="solution"><span class="sol-tag">SOLUTION</span><p>0 &lt; 8.5 &lt; 11 → Mode &lt; Median &lt; Mean → البيانات <b>Right / Positively skewed</b>.</p></div>
      </div>
      <div class="lesson-callout warn"><span class="callout-title">متلخبطش</span> العلامة على الاتجاه: Right/Positive = الذيل طويل ناحية اليمين و<b>Mean أكبرهم</b>. Left/Negative = الذيل ناحية الشمال و<b>Mean أصغرهم</b>.</div>
    `
  },
  {
    id: "grouped",
    short: "البيانات المبوبة",
    title: "النزعة المركزية — بيانات كمية مبوبة",
    kicker: "CHAPTER 3 · GROUPED DATA",
    mins: 15,
    tags: ["Chapter 3", "مسائل"],
    html: `
      <p class="lead">لما البيانات جايّة في جدول فئات وتكرارات، مش هنشوف الأرقام الأصلية — فبنشتغل بالـ Midpoint والتكرارات. الصيغة مهمة جدًا.</p>

      <h3>1) Mean للبيانات المبوبة</h3>
      <div class="formula-box">Mean = <span class="frac"><span class="num">ΣfM</span><span class="den">Σf</span></span> = <span class="frac"><span class="num">ΣfM</span><span class="den">n</span></span><br><span class="comment">// f = frequency of each class, M = class midpoint, Σf = n</span></div>

      <h3>2) Median للبيانات المبوبة</h3>
      <div class="formula-box">Median = L + [ <span class="frac"><span class="num">n/2 − c.f</span><span class="den">f<sub>median</sub></span></span> ] × w</div>
      <ul>
        <li><b>L</b> = الحد الأدنى لفئة الوسيط (lower limit of median class).</li>
        <li><b>c.f</b> = التكرار المتجمع <b>قبل</b> فئة الوسيط (وبدون تكرارها).</li>
        <li><b>f_median</b> = تكرار فئة الوسيط.</li>
        <li><b>w</b> = عرض الفئة (class width).</li>
        <li>فئة الوسيط = الفئة اللي عندها n/2 (و≤) عن طريق الـ c.f.</li>
      </ul>
      <div class="formula-box"><span class="fb-label">Mode</span>Mode = midpoint of the class with the greatest frequency<br><span class="comment">// منتصف الفئة ذات أعلى تكرار — مش فئة الوسيط بالضرورة</span></div>

      <h3>3) مثال محاضرة (n = 60) — كامل</h3>
      <table class="tbl">
        <tr><th>Class interval</th><th>f</th><th>Midpoint M</th><th>c.f</th><th>fM</th><th>fM²</th></tr>
        <tr><td>1 up to 3</td><td>4</td><td>2</td><td>4</td><td>8</td><td>16</td></tr>
        <tr><td>3 up to 5</td><td>12</td><td>4</td><td>16</td><td>48</td><td>192</td></tr>
        <tr><td>5 up to 7</td><td>13</td><td>6</td><td>29</td><td>78</td><td>468</td></tr>
        <tr><td class="hl">7 up to 9</td><td class="hl">19</td><td class="hl">8</td><td class="hl">48</td><td class="hl">152</td><td class="hl">1216</td></tr>
        <tr><td>9 up to 11</td><td>7</td><td>10</td><td>55</td><td>70</td><td>700</td></tr>
        <tr><td>11 up to 13</td><td>5</td><td>12</td><td>60</td><td>60</td><td>720</td></tr>
        <tr><td class="hl">Total</td><td class="hl">60</td><td></td><td></td><td class="hl">416</td><td class="hl">3312</td></tr>
      </table>
      <div class="worked">
        <div class="worked-title">الحل خطوة بخطوة</div>
        <div class="solution">
          <span class="sol-tag">MEAN</span>
          <p>Mean = ΣfM ÷ n = 416 ÷ 60 = <b>6.93</b></p>
          <span class="sol-tag">MEDIAN</span>
          <p>n/2 = 30 → أول c.f أكبر من أو يساوي 30 هي 48 في الفئة <b>7 up to 9</b>.</p>
          <p>L = 7، c.f قبلها = 29، f_median = 19، w = 2.</p>
          <p>Median = 7 + [(30 − 29) ÷ 19] × 2 = 7 + 0.105 ≈ <b>7.11</b></p>
          <span class="sol-tag">MODE</span>
          <p>أعلى تكرار 19 في الفئة 7 up to 9 → منتصفها = <b>8</b></p>
          <span class="sol-tag">SHAPE</span>
          <p>Mode (8) &gt; Median (7.11) &gt; Mean (6.93) → <b>Negatively skewed (left)</b>.</p>
        </div>
      </div>
      <div class="lesson-callout warn"><span class="callout-title">أشهر غلطة</span> في الـ Median بنكتب الـ c.f <b>اللي قبل فئة الوسيط</b> (29 هنا) مش 48. ولو حسبت 48 − 30 الناتج يبقى سالب غلط. راجع الفئة والصف اللي قبلها.</div>
      <div class="lesson-callout good"><span class="callout-title">تأكد بنفسك</span> افتح <b>الحاسبة</b> وجرّب بيانات خام — هتطلع نفس القيم تقريبًا. ولو الجدول مبوب، الحل يدوي بالصيغة.</div>
    `
  },
  {
    id: "dispersion",
    short: "مقاييس التشتت",
    title: "مقاييس التشتت: Range · IQR · Variance · SD · CV",
    kicker: "CHAPTER 3 · MEASURES OF DISPERSION",
    mins: 18,
    tags: ["Chapter 3", "مسائل"],
    html: `
      <p class="lead">مقاييس النزعة المركزية وحدها مش كفاية: مجموعتين ليهم نفس الـ Mean لكن تشتتهم مختلف. عشان كده محتاجين مقاييس التشتت.</p>

      <h3>1) Range (المدى)</h3>
      <div class="formula-box">Range = largest value − smallest value</div>
      <ul>
        <li>سهل جدًا، لكن يعتمد على قيمتين بس (أكبر وأصغر).</li>
        <li>ميتأثرش؟ لأ — <b>يتأثر جدًا</b> بالـ outliers.</li>
      </ul>
      <div class="worked">
        <div class="worked-title">مثال</div>
        <p>البيانات (a): 5 15 20 25 21 10 17 7 60 → Range = 60 − 5 = 55</p>
        <div class="solution"><span class="sol-tag">SOLUTION</span><p>وفي (c): 3 5 6 4 2 100 → Range = 100 − 2 = 98. لاحظ أن الـ outliers كبّرت المدى جدًا.</p></div>
      </div>

      <h3>2) Quartiles و IQR</h3>
      <p>الربيعيات تقسم التوزيع لأربع مجموعات متساوية: Q1 = P25، Q2 = P50 = Median، Q3 = P75.</p>
      <div class="formula-box">Location of Pₚ = (n + 1) × <span class="frac"><span class="num">p</span><span class="den">100</span></span><br>IQR = <b>Q3 − Q1</b> &nbsp; (range of the middle 50%)</div>
      <p>لو الـ location عدد صحيح: القيمة عند الرتبة دي. لو عشري: خُد متوسط القيمتين عند الرتبتين اللي حواليه (زي المحاضرة: 4.25 → متوسط الرتبة 4 والرتبة 5).</p>
      <div class="worked">
        <div class="worked-title">مثال (n = 16)</div>
        <p>9 10 11 13 14 15 16 16 16 17 17 18 20 21 23 24</p>
        <div class="solution">
          <span class="sol-tag">SOLUTION</span>
          <p>Range = 24 − 9 = <b>15</b></p>
          <p>Q1 location = 17 × 25/100 = 4.25 → بين الرتبة 4 (13) و5 (14) → Q1 = <b>13.5</b></p>
          <p>Q3 location = 17 × 75/100 = 12.75 → بين الرتبة 12 (18) و13 (20) → Q3 = <b>19</b></p>
          <p>IQR = 19 − 13.5 = <b>5.5</b></p>
        </div>
      </div>

      <h3>3) Population Variance & Standard Deviation</h3>
      <div class="formula-box">σ² = <span class="frac"><span class="num">Σ(X − μ)²</span><span class="den">N</span></span><br>σ = √σ² = √[ Σ(X − μ)² / N ]<br><span class="comment">// variance = average of squared distances from the mean</span></div>
      <div class="worked">
        <div class="worked-title">مثال population</div>
        <p>35 45 30 35 40 25</p>
        <div class="solution">
          <span class="sol-tag">SOLUTION</span>
          <p>μ = 210 ÷ 6 = 35</p>
          <p>Σ(X − μ)² = 0 + 100 + 25 + 0 + 25 + 100 = 250</p>
          <p>σ² = 250 ÷ 6 = <b>41.7</b> → σ = √41.7 = <b>6.5</b></p>
        </div>
      </div>

      <h3>4) Sample Variance & Standard Deviation</h3>
      <div class="formula-box">s² = <span class="frac"><span class="num">Σ(X − x̄)²</span><span class="den">n − 1</span></span><br>s = √s²</div>
      <div class="lesson-callout warn"><span class="callout-title">الفرق اللي بيتنسي</span> Population → اقسم على <b>N</b>. Sample → اقسم على <b>n − 1</b>. السؤال بيقولك "sample" ولا "population" صراحة — اقرأها صح.</div>

      <h3>5) Variance المبوبة</h3>
      <div class="formula-box">Population: σ² = [ ΣfM² − (ΣfM)²/N ] ÷ N<br>Sample: &nbsp;&nbsp; s² = [ ΣfM² − (ΣfM)²/n ] ÷ (n − 1)<br>SD = √variance</div>
      <p>من جدول الـ 60 فوق: ΣfM = 416، ΣfM² = 3312، N = 60:</p>
      <div class="formula-box">σ² = [ 3312 − (416)²/60 ] ÷ 60 = <b>7.13</b> → σ = <b>2.67</b><br>Range = 12 − 2 = <b>10</b> &nbsp; <span class="comment">// Midpoint max − Midpoint min</span></div>

      <h3>6) Coefficient of Variation (CV)</h3>
      <div class="formula-box">CV = (σ / μ) × 100 &nbsp; (population)<br>CV = (s / x̄) × 100 &nbsp; (sample)<br><span class="comment">// higher CV → greater dispersion</span></div>
      <div class="worked">
        <div class="worked-title">مثال</div>
        <p>Math test: mean = 89, SD = 12 · Language test: mean = 68, SD = 10</p>
        <div class="solution"><span class="sol-tag">SOLUTION</span><p>Math: CV = 12/89 × 100 = 13.48% · Language: CV = 10/68 × 100 = 14.7% → <b>Language has more variability</b> رغم أن الـ SD أقل، لأن المتوسط أقل.</p></div>
      </div>
    `
  },
  {
    id: "shape",
    short: "الشكل و Box Plot",
    title: "شكل التوزيع: Skewness و Box and Whisker Plot",
    kicker: "CHAPTER 3 · SHAPE & BOX PLOT",
    mins: 15,
    tags: ["Chapter 3", "مسائل"],
    html: `
      <p class="lead">السؤال بيدي لك قيم (أو بيانات) ويقولك "احسب معامل الالتواء وعلّق على شكل البيانات" أو "ارسم Box plot وقول فيه outliers ولا لأ".</p>

      <h3>1) Coefficient of Skewness (SK)</h3>
      <div class="formula-box"><span class="fb-label">Population</span>SK = <span class="frac"><span class="num">3(μ − median)</span><span class="den">σ</span></span><br><span class="fb-label">Sample</span>SK = <span class="frac"><span class="num">3(x̄ − median)</span><span class="den">s</span></span></div>
      <ul>
        <li><b>SK &lt; 0</b> → Negatively skewed / skewed left (long left tail).</li>
        <li><b>SK &gt; 0</b> → Positively skewed / skewed right (long right tail).</li>
        <li><b>SK = 0</b> → Symmetrical / bell-shaped / normal distribution.</li>
      </ul>
      <div class="worked">
        <div class="worked-title">مثال</div>
        <p>Sample: mean = 7، median = 8، SD = 3.32</p>
        <div class="solution"><span class="sol-tag">SOLUTION</span><p>SK = 3(7 − 8) ÷ 3.32 = −3 ÷ 3.32 = <b>−0.9</b> → <b>Negatively skewed</b>.</p></div>
      </div>

      <h3>2) Box Plot — الخمسة أرقام</h3>
      <p>الـ Box plot بيبيّن <b>Five-number summary</b>: Minimum · Q1 · Median · Q3 · Maximum. الصندوق من Q1 لـ Q3، والخط جواه عند الـ Median، والشنبات (whiskers) للـ min والـ max.</p>
      <p>بنسحبه عشان نكتشف حاجتين: <b>1)</b> الـ outliers والـ extreme values، <b>2)</b> شكل البيانات.</p>
      <div class="formula-box">IQR = Q3 − Q1<br>Lower inner fence = Q1 − 1.5 IQR &nbsp;&nbsp; Upper inner fence = Q3 + 1.5 IQR<br>Lower outer fence = Q1 − 3 IQR &nbsp;&nbsp;&nbsp; Upper outer fence = Q3 + 3 IQR</div>
      <ul>
        <li>أي قيمة <b>أكبر من upper inner fence</b> أو <b>أصغر من lower inner fence</b> → <b>Outlier</b>.</li>
        <li>لو برضه أكبر من upper outer fence أو أصغر من lower outer fence → <b>Extreme</b>.</li>
      </ul>
      <div class="worked">
        <div class="worked-title">مثال المحاضرة</div>
        <p>minimum = 10، maximum = 90، Q1 = 23، Q3 = 64.25، median = 55</p>
        <div class="solution">
          <span class="sol-tag">SOLUTION</span>
          <p>IQR = 64.25 − 23 = <b>41.25</b></p>
          <p>Upper inner fence = 64.25 + 1.5(41.25) = <b>126.125</b></p>
          <p>Lower inner fence = 23 − 1.5(41.25) = <b>−38.87</b></p>
          <p>Max 90 &lt; 126.125 و Min 10 &gt; −38.87 → <b>لا يوجد outliers</b>.</p>
        </div>
      </div>

      <h3>3) شكل التوزيع من الـ Box Plot</h3>
      <div class="formula-box">(median − Q1) &gt; (Q3 − median) → negatively skewed<br>(median − Q1) &lt; (Q3 − median) → positively skewed<br>(median − Q1) = (Q3 − median) → symmetric</div>
      <p>في المثال: (55 − 23) = 32 &gt; (64.25 − 55) = 9.25 → <b>Negatively skewed</b>.</p>
      <div class="lesson-callout good"><span class="callout-title">إزاي تحفظها</span> المسافة الأكبر ناحية الوسيط هي ناحية الذيل الطويل. لو الناحية الشمال أكبر (median−Q1 أكبر) → الذيل شمال → negative/left skewed.</div>
      <div class="lesson-callout"><span class="callout-title">SPSS Box plot</span> لو الرسمة فيها نقاط أو دوائر فوق الشنبة = outliers (○) ونجمة (*) = extreme. والـ box نفسه من Q1 لـ Q3 والخط اللي جواه = median.</div>
    `
  },
  {
    id: "final",
    short: "المراجعة والـ Class Work",
    title: "المراجعة النهائية + حل Class Work كامل",
    kicker: "CHAPTER 3 · FINAL DRILL",
    mins: 15,
    tags: ["Chapter 3", "مراجعة"],
    html: `
      <p class="lead">دي أشهر مسألة في المنهج: جدول تكراري (Sample) والمطلوب كل حاجة: Mean, Median, Mode, Range, Variance, SD, SK, CV + التعليق على الشكل. لو عملتها بإيدك، انت جاهز.</p>

      <h3>1) وصفة حل أي سؤال مبوب</h3>
      <ol class="steps">
        <li>وسّع الجدول: <b>M</b>، <b>c.f</b>، <b>fM</b>، <b>fM²</b>.</li>
        <li>اجمع: n = Σf، ΣfM، ΣfM².</li>
        <li>Mean = ΣfM ÷ n.</li>
        <li>Median: دوّر على n/2 في الـ c.f → الفئة، وبعدين الصيغة (L + ... × w).</li>
        <li>Mode = منتصف الفئة صاحبة أكبر f.</li>
        <li>قارن الثلاثة → شكل البيانات (Skewness).</li>
        <li>Range = M_max − M_min (أو max − min للخام).</li>
        <li>Variance: sample ÷ (n−1)، population ÷ N.</li>
        <li>SD = √Variance، SK = 3(mean − median) ÷ SD، CV = (SD ÷ mean) × 100.</li>
      </ol>

      <h3>2) Class Work (3) — البيانات</h3>
      <p>Sample data (n = 122): احسب المطلوب كله وعلّق على الشكل، وبعدين CV.</p>
      <table class="tbl">
        <tr><th>Class interval</th><th>f</th><th>M</th><th>c.f</th><th>fM</th><th>fM²</th></tr>
        <tr><td>10 up to 15</td><td>6</td><td>12.5</td><td>6</td><td>75</td><td>937.5</td></tr>
        <tr><td>15 up to 20</td><td>22</td><td>17.5</td><td>28</td><td>385</td><td>6737.5</td></tr>
        <tr><td class="hl">20 up to 25</td><td class="hl">35</td><td class="hl">22.5</td><td class="hl">63</td><td class="hl">787.5</td><td class="hl">17718.75</td></tr>
        <tr><td>25 up to 30</td><td>29</td><td>27.5</td><td>92</td><td>797.5</td><td>21931.25</td></tr>
        <tr><td>30 up to 35</td><td>16</td><td>32.5</td><td>108</td><td>520</td><td>16900</td></tr>
        <tr><td>35 up to 40</td><td>8</td><td>37.5</td><td>116</td><td>300</td><td>11250</td></tr>
        <tr><td>40 up to 45</td><td>4</td><td>42.5</td><td>120</td><td>170</td><td>7225</td></tr>
        <tr><td>45 up to 50</td><td>2</td><td>47.5</td><td>122</td><td>95</td><td>4512.5</td></tr>
        <tr><td class="hl">Total</td><td class="hl">122</td><td></td><td></td><td class="hl">3130</td><td class="hl">87212.5</td></tr>
      </table>

      <div class="worked">
        <div class="worked-title">الحل الكامل</div>
        <div class="solution">
          <span class="sol-tag">MEAN</span>
          <p>Mean = 3130 ÷ 122 = <b>25.66</b></p>
          <span class="sol-tag">MEDIAN</span>
          <p>n/2 = 61 → فئة الوسيط 20 up to 25 (c.f = 63)، L = 20، c.f قبلها = 28، f = 35، w = 5.</p>
          <p>Median = 20 + [(61 − 28) ÷ 35] × 5 = 20 + (33/35)×5 = <b>24.71</b></p>
          <span class="sol-tag">MODE</span>
          <p>أعلى f = 35 في 20 up to 25 → Mode = <b>22.5</b></p>
          <span class="sol-tag">SHAPE</span>
          <p>Mode 22.5 &lt; Median 24.71 &lt; Mean 25.66 → <b>Positively skewed / right</b>.</p>
          <span class="sol-tag">RANGE</span>
          <p>Range = 47.5 − 12.5 = <b>35</b></p>
          <span class="sol-tag">VARIANCE</span>
          <p>s² = [87212.5 − (3130)²/122] ÷ (122 − 1) = <b>57.11</b></p>
          <span class="sol-tag">SD</span>
          <p>s = √57.11 = <b>7.56</b></p>
          <span class="sol-tag">SKEWNESS</span>
          <p>SK = 3(25.66 − 24.71) ÷ 7.56 = <b>0.38</b> → positively skewed ✓</p>
          <span class="sol-tag">CV</span>
          <p>CV = (7.56 ÷ 25.66) × 100 = <b>29.46%</b></p>
        </div>
      </div>

      <div class="lesson-callout"><span class="callout-title">ملاحظة على الجدول</span> في السلايد مكتوب fM² للفئة 40–45 = 7225.5، دي غلطة مطبعية؛ الحساب الصح 4 × (42.5)² = <b>7225</b>، وبكده المجموع 87212.5 زي ما هو.</div>

      <h3>3) أخطاء بتضيّع درجات</h3>
      <ul>
        <li>نسيان التحويل لـ Midpoint قبل fM أو حساب Range من حدود الفئات (لأ، من M_max − M_min).</li>
        <li>استخدام c.f بعد فئة الوسيط بدل قبلها.</li>
        <li>القسمة على n في Sample variance بدل n−1.</li>
        <li>قلب إشارة SK أو عكس علاقة الشكل.</li>
        <li>في الـ Box plot: خلط الـ inner fence (outlier) بالـ outer fence (extreme).</li>
      </ul>
      <div class="lesson-callout good"><span class="callout-title">خطة الامتحان</span> لو السؤال مبوب: ابدأ بالجدول فورًا (M, c.f, fM, fM²) قبل أي حسابات. لو خام: رتّب البيانات أولًا. واكتب القانون قبل التعويض — بياخد درجات.</div>
    `
  }
];
