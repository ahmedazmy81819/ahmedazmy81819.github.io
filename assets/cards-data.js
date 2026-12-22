/* Bilingual study notes for the formula flashcards.
   Key = "<group number>:<card index within the group>" (both 1-based / 0-based as shown). */
window.FIN211_CARDS = Object.assign(window.FIN211_CARDS || {}, {
  "1:0": {
    en: {
      explain: "Earnings per share: the profit left for common shareholders divided by the number of common shares outstanding.",
      use: "Use it to compare profitability per share across companies or across years."
    },
    ar: {
      explain: "ربحية السهم: الربح المتاح لحملة الأسهم العادية مقسوم على عدد الأسهم العادية القائمة.",
      use: "تستخدمه لمقارنة ربحية السهم بين الشركات أو بين السنوات."
    }
  },
  "1:1": {
    en: {
      explain: "Expresses each item as a percentage of a base amount, so statements of different sizes can be compared.",
      use: "Use it in vertical analysis: income-statement items against total revenues, balance-sheet items against total assets."
    },
    ar: {
      explain: "نسبة الحجم المشترك: بتعبّر عن كل بند كنسبة من قيمة أساس، عشان تقدر تقارن قوائم مالية بأحجام مختلفة.",
      use: "تستخدمها في التحليل الرأسي: بنود قائمة الدخل على إجمالي الإيرادات، وبنود الميزانية على إجمالي الأصول."
    }
  },
  "1:2": {
    en: {
      explain: "Measures the percentage increase or decrease between an old value and a new one.",
      use: "Use it in horizontal analysis to track how a line item moved from one period to the next."
    },
    ar: {
      explain: "نسبة التغيير: بتقيس الزيادة أو النقصان كنسبة مئوية بين قيمة قديمة وقيمة جديدة.",
      use: "تستخدمها في التحليل الأفقي لمتابعة تغيّر أي بند من فترة لفترة تانية."
    }
  },
  "1:3": {
    en: {
      explain: "Operating cash flow after financing costs: net income after tax plus non-cash depreciation.",
      use: "Use it when the company has debt and you want the cash flow available to equity holders."
    },
    ar: {
      explain: "التدفق النقدي التشغيلي بعد تكلفة التمويل: صافي الربح بعد الضريبة + الإهلاك (مصروف غير نقدي).",
      use: "تستخدمه لما الشركة عليها دين وعايز تعرف التدفق النقدي المتاح لحملة الأسهم."
    }
  },
  "1:4": {
    en: {
      explain: "Operating cash flow before interest: EBIT after tax plus depreciation.",
      use: "Use it to compare operations across companies with different capital structures."
    },
    ar: {
      explain: "التدفق النقدي التشغيلي قبل الفوائد: EBIT بعد الضريبة + الإهلاك.",
      use: "تستخدمه لما تقارن تشغيل شركات عندها هياكل تمويل مختلفة."
    }
  },
  "1:5": {
    en: {
      explain: "Net fixed asset investment: cash spent on fixed assets, computed as the change in net fixed assets plus depreciation.",
      use: "Use it inside free cash flow to subtract investment in long-term assets."
    },
    ar: {
      explain: "صافي الاستثمار في الأصول الثابتة: التغير في صافي الأصول الثابتة + الإهلاك.",
      use: "تستخدمه جوه حساب التدفق الحر عشان تخصم الاستثمار في الأصول طويلة الأجل."
    }
  },
  "1:6": {
    en: {
      explain: "Net current asset investment: the increase in current assets minus the increase in payables and accruals.",
      use: "Use it inside free cash flow to capture cash tied up in working capital."
    },
    ar: {
      explain: "صافي الاستثمار في الأصول المتداولة: الزيادة في الأصول المتداولة ناقص الزيادة في الدائنين والمستحقات.",
      use: "تستخدمه جوه التدفق الحر عشان تحسب النقد المحتجز في رأس المال العامل."
    }
  },
  "1:7": {
    en: {
      explain: "Free cash flow: operating cash flow left after fixed-asset and working-capital investment.",
      use: "Use it to judge how much cash the business generates for debt and equity holders."
    },
    ar: {
      explain: "التدفق النقدي الحر: التدفق التشغيلي بعد خصم الاستثمار في الأصول الثابتة ورأس المال العامل.",
      use: "تستخدمه عشان تحكم الشركة بتولّد كام نقد متاح لحملة الدين والأسهم."
    }
  },
  "1:8": {
    en: {
      explain: "Free cash flow to the firm: cash available to all capital providers before financing decisions.",
      use: "Use it in firm valuation (DCF), discounting it by the weighted average cost of capital."
    },
    ar: {
      explain: "التدفق النقدي الحر للشركة: النقد المتاح لكل مصادر رأس المال قبل قرارات التمويل.",
      use: "تستخدمه في تقييم الشركة (DCF) بخصمه بمتوسط تكلفة رأس المال المرجح."
    }
  },
  "1:9": {
    en: {
      explain: "A maturity-matching rule: short-lived assets are funded by short-lived liabilities, long-lived assets by long-term debt and equity.",
      use: "Use it when judging liquidity and the maturity matching of a company's financing."
    },
    ar: {
      explain: "قاعدة تمويل: الأصول قصيرة الأجل تُمول بخصوم قصيرة الأجل، والأصول طويلة الأجل بالدين طويل الأجل وحقوق الملكية.",
      use: "تستخدمها لما تقييم السيولة ومطابقة آجال التمويل في الشركة."
    }
  }
});

Object.assign(window.FIN211_CARDS, {
  "2:0": {
    en: {
      explain: "Earnings per share using weighted-average shares, so issuances or buybacks during the year are reflected fairly.",
      use: "Use it when the number of shares changed during the period; it is the more accurate EPS."
    },
    ar: {
      explain: "ربحية السهم بمتوسط عدد الأسهم المرجح، عشان إصدار أو شراء الأسهم خلال السنة يتحسب بعدل.",
      use: "تستخدمه لما عدد الأسهم يتغير خلال الفترة؛ ده أدق من الحساب بعدد أسهم آخر السنة."
    }
  },
  "3:0": {
    en: {
      explain: "Expresses every line item as a percentage of a base, turning statements of different sizes into comparable ones.",
      use: "Use it for vertical analysis: income-statement items against total revenues, balance-sheet items against total assets."
    },
    ar: {
      explain: "بتعبّر عن كل بند كنسبة من قيمة أساس، فتقدر تقارن قوائم مالية بأحجام مختلفة.",
      use: "تستخدمها في التحليل الرأسي: بنود قائمة الدخل على الإيرادات، وبنود الميزانية على الأصول."
    }
  },
  "3:1": {
    en: {
      explain: "Horizontal analysis: the dollar change relative to the base-year amount.",
      use: "Use it to compare growth over time, even across items of different sizes."
    },
    ar: {
      explain: "تحليل أفقي: التغير بالقيمة النقدية منسوب لقيمة سنة الأساس.",
      use: "تستخدمها لمقارنة النمو مع الوقت، حتى بين بنود بأحجام مختلفة."
    }
  },
  "4:0": {
    en: {
      explain: "Short-term liquidity: how many times current assets cover current liabilities.",
      use: "Use it to check whether the company can meet its bills within a year; 1.0 or more is generally healthy."
    },
    ar: {
      explain: "سيولة قصيرة الأجل: كام مرة الأصول المتداولة تغطي الخصوم المتداولة.",
      use: "تستخدمها عشان تشوف الشركة تقدر تسدد التزاماتها خلال سنة؛ قيمة 1 أو أكثر غالبًا مطمئنة."
    }
  },
  "4:1": {
    en: {
      explain: "A stricter liquidity test that excludes inventory, the least liquid current asset.",
      use: "Use it when inventory may be slow to sell or when you want a conservative liquidity check."
    },
    ar: {
      explain: "اختبار سيولة أدق بيستبعد المخزون، أقل الأصول المتداولة سيولة.",
      use: "تستخدمها لما المخزون ممكن يتأخر في البيع، أو عايز فحص سيولة محافظ."
    }
  },
  "4:2": {
    en: {
      explain: "The most conservative liquidity measure: cash and equivalents against current liabilities.",
      use: "Use it in a cash crunch to see immediate paying power."
    },
    ar: {
      explain: "أكثر مقياس سيولة تحفظًا: النقد وما يعادله مقابل الخصوم المتداولة.",
      use: "تستخدمها وقت ضغط النقد عشان تعرف القدرة على السداد الفوري."
    }
  },
  "4:3": {
    en: {
      explain: "The share of total assets financed by debt.",
      use: "Use it to gauge solvency and leverage; higher means more financial risk."
    },
    ar: {
      explain: "نسبة الأصول الممولة بالدين.",
      use: "تستخدمها لتقييم الملاءة والرفع المالي؛ كل ما زادت زادت المخاطرة."
    }
  },
  "4:4": {
    en: {
      explain: "How many times operating profit (EBIT) covers interest expense.",
      use: "Use it to judge whether the company can service its interest from operations."
    },
    ar: {
      explain: "كام مرة الأرباح التشغيلية (EBIT) تغطي مصروف الفوايد.",
      use: "تستخدمها عشان تعرف الشركة تقدر تسدد الفوايد من التشغيل ولا لأ."
    }
  },
  "4:5": {
    en: {
      explain: "How much of each pound of sales ends up as net profit.",
      use: "Use it to compare pricing and cost efficiency across firms or years."
    },
    ar: {
      explain: "كام من كل جنيه مبيعات يتبقى صافي ربح.",
      use: "تستخدمها لمقارنة كفاءة التسعير والتكاليف بين الشركات أو السنوات."
    }
  },
  "4:6": {
    en: {
      explain: "How efficiently total assets generate sales.",
      use: "Use it in DuPont analysis and to compare asset productivity."
    },
    ar: {
      explain: "كفاءة استخدام الأصول في توليد المبيعات.",
      use: "تستخدمها في تحليل DuPont ولمقارنة إنتاجية الأصول."
    }
  },
  "4:7": {
    en: {
      explain: "Return on total assets, independent of how the assets were financed.",
      use: "Use it to compare operating efficiency across companies with different debt levels."
    },
    ar: {
      explain: "العائد على إجمالي الأصول بغض النظر عن طريقة تمويلها.",
      use: "تستخدمها لمقارنة الكفاءة التشغيلية بين شركات بمستويات دين مختلفة."
    }
  },
  "4:8": {
    en: {
      explain: "Return earned on shareholders' equity.",
      use: "Use it to judge owners' return; remember it rises with leverage too."
    },
    ar: {
      explain: "العائد على حقوق الملكية.",
      use: "تستخدمها لقياس عائد الملاك؛ بس خد بالك إنها بتزيد مع الرفع المالي كمان."
    }
  },
  "4:9": {
    en: {
      explain: "Net income attributable to each common share, using weighted-average shares.",
      use: "Use it for per-share profitability and as the denominator of the P/E ratio."
    },
    ar: {
      explain: "صافي الربح المنسوب لكل سهم عادي بمتوسط مرجح لعدد الأسهم.",
      use: "تستخدمها لقياس ربحية السهم وكأساس لنسبة السعر للربح P/E."
    }
  },
  "4:10": {
    en: {
      explain: "How much investors pay for each pound of earnings.",
      use: "Use it to compare valuation; a high P/E reflects growth expectations or higher risk."
    },
    ar: {
      explain: "كام المستثمر بيدفع مقابل كل جنيه أرباح.",
      use: "تستخدمها لمقارنة التقييم؛ P/E عالي يعني توقعات نمو أو مخاطرة أعلى."
    }
  },
  "4:11": {
    en: {
      explain: "How many times accounts receivable are collected during the period.",
      use: "Use it to judge collection efficiency; higher is generally better."
    },
    ar: {
      explain: "كام مرة المدينون بيتحصلوا خلال الفترة.",
      use: "تستخدمها لتقييم كفاءة التحصيل؛ الأعلى أفضل غالبًا."
    }
  },
  "4:12": {
    en: {
      explain: "How many times inventory is sold and replaced during the period.",
      use: "Use it to spot slow-moving stock or efficient inventory management."
    },
    ar: {
      explain: "كام مرة المخزون اتباع واتعوض خلال الفترة.",
      use: "تستخدمها لاكتشاف المخزون الراكد أو تقييم كفاءة إدارة المخزون."
    }
  }
});

Object.assign(window.FIN211_CARDS, {
  "5:0": {
    en: {
      explain: "Net operating profit after tax: what operating profit would be if the company had no debt.",
      use: "Use it as the starting point for operating cash flow and economic value added."
    },
    ar: {
      explain: "صافي الربح التشغيلي بعد الضريبة: الأرباح التشغيلية لو الشركة مكنش عليها دين.",
      use: "تستخدمه كبداية للتدفق التشغيلي والقيمة الاقتصادية المضافة."
    }
  },
  "5:1": {
    en: {
      explain: "Operating cash flow: after-tax operating profit plus non-cash depreciation.",
      use: "Use it to measure cash generated by operations before investment."
    },
    ar: {
      explain: "التدفق النقدي التشغيلي: الربح التشغيلي بعد الضريبة + الإهلاك غير النقدي.",
      use: "تستخدمه لقياس النقد الناتج من التشغيل قبل الاستثمار."
    }
  },
  "5:2": {
    en: {
      explain: "Cash left after investing in fixed assets and working capital.",
      use: "Use it to see what is available for debt repayment, dividends, or growth."
    },
    ar: {
      explain: "النقد المتبقي بعد الاستثمار في الأصول الثابتة ورأس المال العامل.",
      use: "تستخدمه عشان تعرف المتاح لسداد الدين أو التوزيعات أو النمو."
    }
  },
  "5:3": {
    en: {
      explain: "Net fixed asset investment: change in net fixed assets plus depreciation.",
      use: "Use it in free cash flow to subtract long-term asset spending."
    },
    ar: {
      explain: "صافي الاستثمار في الأصول الثابتة: التغير في صافي الأصول الثابتة + الإهلاك.",
      use: "تستخدمه جوه التدفق الحر لخصم الإنفاق على الأصول طويلة الأجل."
    }
  },
  "5:4": {
    en: {
      explain: "Net current asset investment: change in current assets minus change in payables and accruals.",
      use: "Use it in free cash flow to account for working-capital needs."
    },
    ar: {
      explain: "صافي الاستثمار في الأصول المتداولة: تغير الأصول المتداولة ناقص تغير الدائنين والمستحقات.",
      use: "تستخدمه جوه التدفق الحر لمراعاة احتياجات رأس المال العامل."
    }
  },
  "5:5": {
    en: {
      explain: "Free cash flow to the firm: net income + depreciation + after-tax interest - fixed-asset investment - working-capital change.",
      use: "Use it in enterprise valuation, discounted at WACC."
    },
    ar: {
      explain: "التدفق الحر للشركة: صافي الربح + الإهلاك + الفوايد بعد الضريبة - الاستثمار في الأصول الثابتة - تغير رأس المال العامل.",
      use: "تستخدمه في تقييم المنشأة بخصمه بمتوسط تكلفة رأس المال."
    }
  },
  "5:6": {
    en: {
      explain: "Cash flow after interest, available to equity holders.",
      use: "Use it when you care about cash to shareholders in a leveraged company."
    },
    ar: {
      explain: "التدفق النقدي بعد الفوايد، المتاح لحملة الأسهم.",
      use: "تستخدمه لما يهمك النقد المتاح للملاك في شركة عليها دين."
    }
  },
  "5:7": {
    en: {
      explain: "Cash flow before financing costs, adding back after-tax interest.",
      use: "Use it to compare companies without the effect of debt."
    },
    ar: {
      explain: "التدفق النقدي قبل تكلفة التمويل، بإضافة الفوايد بعد الضريبة مرة تانية.",
      use: "تستخدمه لمقارنة الشركات من غير تأثير الديون."
    }
  },
  "5:8": {
    en: {
      explain: "Operating cash flow relative to total debt.",
      use: "Use it to judge debt-repayment capacity."
    },
    ar: {
      explain: "التدفق التشغيلي نسبةً لإجمالي الدين.",
      use: "تستخدمه لتقييم القدرة على سداد الدين."
    }
  },
  "5:9": {
    en: {
      explain: "Operating cash generated per pound of sales.",
      use: "Use it to compare cash conversion quality across firms."
    },
    ar: {
      explain: "النقد التشغيلي المتولد مقابل كل جنيه مبيعات.",
      use: "تستخدمه لمقارنة جودة تحويل الأرباح لنقد بين الشركات."
    }
  },
  "5:10": {
    en: {
      explain: "Projects net cash flow, ending cash, and the financing need or excess against a minimum cash balance.",
      use: "Use it for short-term liquidity planning, month by month."
    },
    ar: {
      explain: "بيحسب صافي التدفق النقدي، والنقد آخر الفترة، والاحتياج التمويلي أو الفائض مقارنة بالحد الأدنى للنقد.",
      use: "تستخدمه لتخطيط السيولة قصيرة الأجل شهر بشهر."
    }
  },
  "6:0": {
    en: {
      explain: "Probability-weighted average of an asset's possible returns.",
      use: "Use it as the first step in risk-return analysis."
    },
    ar: {
      explain: "المتوسط المرجح باحتمالات العوائد المحتملة للأصل.",
      use: "تستخدمه كخطوة أولى في تحليل العائد والمخاطرة."
    }
  },
  "6:1": {
    en: {
      explain: "Probability-weighted squared deviations from the expected return; a measure of total risk.",
      use: "Use it to quantify how volatile returns are around the mean."
    },
    ar: {
      explain: "متوسط مربعات الانحرافات عن العائد المتوقع؛ مقياس لإجمالي المخاطرة.",
      use: "تستخدمه لقياس تقلب العائد حول المتوسط."
    }
  },
  "6:2": {
    en: {
      explain: "Weighted average of the expected returns of the assets in the portfolio.",
      use: "Use it to estimate the return of a combined portfolio."
    },
    ar: {
      explain: "المتوسط المرجح للعوائد المتوقعة لأصول المحفظة.",
      use: "تستخدمه لتقدير عائد محفظة مكونة من أكثر من أصل."
    }
  },
  "6:3": {
    en: {
      explain: "Weighted average of individual betas: the portfolio's sensitivity to the market.",
      use: "Use it in CAPM to get the portfolio's required return."
    },
    ar: {
      explain: "المتوسط المرجح لبيتات الأصول: حساسية المحفظة للسوق.",
      use: "تستخدمه في CAPM لحساب العائد المطلوب للمحفظة."
    }
  },
  "6:4": {
    en: {
      explain: "Total expected return = dividend yield + capital-gains growth.",
      use: "Use it to compare a stock's expected return with its required return."
    },
    ar: {
      explain: "العائد المتوقع الكلي = عائد التوزيعات + النمو في السعر.",
      use: "تستخدمه لمقارنة العائد المتوقع للسهم بالعائد المطلوب."
    }
  },
  "6:5": {
    en: {
      explain: "Value of a stock whose dividend never grows, treated as a perpetuity.",
      use: "Use it for stable, mature companies with constant dividends."
    },
    ar: {
      explain: "قيمة سهم توزيعاته ثابتة للأبد (perpetuity).",
      use: "تستخدمه لشركات مستقرة ناضجة توزع أرباح ثابتة."
    }
  },
  "6:6": {
    en: {
      explain: "Gordon growth model: next dividend divided by (required return - growth).",
      use: "Use it when dividends grow at a stable rate below the required return."
    },
    ar: {
      explain: "نموذج جوردون: التوزيع المتوقع مقسوم على (العائد المطلوب - معدل النمو).",
      use: "تستخدمه لما التوزيعات تنمو بمعدل ثابت أقل من العائد المطلوب."
    }
  },
  "6:7": {
    en: {
      explain: "Required return = risk-free rate + beta × market risk premium.",
      use: "Use it to estimate the cost of equity and judge whether a stock compensates for its risk."
    },
    ar: {
      explain: "العائد المطلوب = العائد الخالي من المخاطرة + بيتا × علاوة مخاطرة السوق.",
      use: "تستخدمه لتقدير تكلفة حقوق الملكية وللحكم إذا كان السهم يعوض مخاطرته."
    }
  },
  "6:8": {
    en: {
      explain: "The extra return expected over the risk-free asset.",
      use: "Use it to see what an asset pays for taking risk."
    },
    ar: {
      explain: "العائد الإضافي المتوقع فوق العائد الخالي من المخاطرة.",
      use: "تستخدمه عشان تشوف الأصل بيدفع كام مقابل المخاطرة."
    }
  },
  "6:9": {
    en: {
      explain: "Compare the expected return with the required return from CAPM.",
      use: "Use it to accept or reject an investment or stock."
    },
    ar: {
      explain: "قارن العائد المتوقع بالعائد المطلوب حسب CAPM.",
      use: "تستخدمها لقبول أو رفض استثمار أو سهم."
    }
  },
  "7:0": {
    en: {
      explain: "The bond's annual coupon relative to its current market price.",
      use: "Use it for a quick income measure; it ignores capital gain or loss."
    },
    ar: {
      explain: "عائد الكوبون السنوي منسوب لسعر السوق الحالي للسند.",
      use: "تستخدمه كمقياس سريع للدخل؛ بس بيتجاهل مكسب أو خسارة رأس المال."
    }
  },
  "7:1": {
    en: {
      explain: "Interest earned since the last coupon payment.",
      use: "Use it to compute the dirty price and what a buyer owes the seller."
    },
    ar: {
      explain: "الفوايد المستحقة من آخر كوبون.",
      use: "تستخدمه لحساب السعر الإجمالي والمبلغ اللي المشتري مديون بيه للبايع."
    }
  },
  "7:2": {
    en: {
      explain: "The coupon resets from a reference index plus a spread, subject to caps and floors.",
      use: "Use it to price floating-rate notes when rates change."
    },
    ar: {
      explain: "الكوبون بيتعاد تسعيره من مؤشر مرجعي + هامش، مع حدود عليا ودنيا.",
      use: "تستخدمه لتسعير السندات ذات الفائدة العائمة مع تغير الأسعار."
    }
  },
  "7:3": {
    en: {
      explain: "Interest on the original principal only, with no compounding.",
      use: "Use it for short periods (under a year) or simple loans."
    },
    ar: {
      explain: "فوايد على أصل المبلغ فقط من غير تراكم.",
      use: "تستخدمه لفترات قصيرة (أقل من سنة) أو القروض البسيطة."
    }
  },
  "7:4": {
    en: {
      explain: "Interest earns interest: growth over n periods at rate r.",
      use: "Use it for multi-year investments, savings, and time-value problems."
    },
    ar: {
      explain: "الفوايد بتتراكم: النمو على n فترة بسعر r.",
      use: "تستخدمه لاستثمارات سنوات متعددة والادخار ومسائل القيمة الزمنية."
    }
  },
  "7:5": {
    en: {
      explain: "Future value of equal payments made each period.",
      use: "Use it for savings plans and retirement contributions."
    },
    ar: {
      explain: "القيمة المستقبلية لدفعات متساوية كل فترة.",
      use: "تستخدمه لخطط الادخار والاشتراكات للتقاعد."
    }
  },
  "7:6": {
    en: {
      explain: "Present value of equal payments made each period.",
      use: "Use it for loan payments, leases, and bond coupons."
    },
    ar: {
      explain: "القيمة الحالية لدفعات متساوية كل فترة.",
      use: "تستخدمه لأقساط القروض والإيجارات وكوبونات السندات."
    }
  },
  "7:7": {
    en: {
      explain: "Bond price = PV of coupons + PV of par value, discounted at the required yield.",
      use: "Use it to value a bond or check if it trades above or below intrinsic value."
    },
    ar: {
      explain: "سعر السند = القيمة الحالية للكوبونات + القيمة الحالية للقيمة الاسمية مخصومة بعائد السوق المطلوب.",
      use: "تستخدمه لتقييم السند أو معرفة إذا كان سعره أعلى أو أقل من قيمته الحقيقية."
    }
  },
  "7:8": {
    en: {
      explain: "Compare the DCF value with the market price: undervalued if DCF > price, overvalued if DCF < price.",
      use: "Use it to decide whether to buy or avoid a bond."
    },
    ar: {
      explain: "قارن القيمة المخصومة بسعر السوق: مقوم بأقل من قيمته لو DCF > السعر، ومبالغ في تقييمه لو أقل.",
      use: "تستخدمها لاتخاذ قرار شراء السند أو تجنبه."
    }
  },
  "8:0": {
    en: {
      explain: "Years needed to recover the initial investment from equal annual cash inflows.",
      use: "Use it for a quick liquidity screen; it ignores the time value of money."
    },
    ar: {
      explain: "عدد السنوات اللازمة لاسترداد الاستثمار الأولي من تدفقات متساوية.",
      use: "تستخدمه كفحص سريع للسيولة؛ لكنه يتجاهل القيمة الزمنية للنقود."
    }
  },
  "8:1": {
    en: {
      explain: "Full years plus the fraction of the next year needed to recover the cost.",
      use: "Use it when cash inflows change from year to year."
    },
    ar: {
      explain: "سنوات كاملة + الجزء من السنة التالية اللازم لاسترداد التكلفة.",
      use: "تستخدمه لما التدفقات النقدية تتغير من سنة لسنة."
    }
  },
  "8:2": {
    en: {
      explain: "Average annual accounting profit divided by average (or initial) investment.",
      use: "Use it to compare profitability; it is accounting-based, not cash-based."
    },
    ar: {
      explain: "متوسط الربح المحاسبي السنوي مقسوم على متوسط (أو أولي) الاستثمار.",
      use: "تستخدمه لمقارنة الربحية؛ بس هو محاسبي مش نقدي."
    }
  }
});

Object.assign(window.FIN211_CARDS, {
  "9:0": {
    en: {
      explain: "Each item as a percentage of a base amount.",
      use: "Use it in vertical analysis to compare statement lines across periods or firms."
    },
    ar: {
      explain: "كل بند كنسبة من قيمة أساس.",
      use: "تستخدمها في التحليل الرأسي لمقارنة بنود القوائم بين الفترات أو الشركات."
    }
  },
  "9:1": {
    en: {
      explain: "The absolute change from the base year to the analysis year.",
      use: "Use it in horizontal analysis and as the numerator of percent change."
    },
    ar: {
      explain: "التغير المطلق من سنة الأساس لسنة التحليل.",
      use: "تستخدمه في التحليل الأفقي وكبسط لنسبة التغير."
    }
  },
  "9:2": {
    en: {
      explain: "Dollar change divided by the base-year amount, or equivalently (new - old) / old.",
      use: "Use it to compare growth across items of different sizes."
    },
    ar: {
      explain: "التغير النقدي مقسوم على قيمة سنة الأساس، أو (الجديد - القديم) / القديم.",
      use: "تستخدمها لمقارنة النمو بين بنود بأحجام مختلفة."
    }
  },
  "10:0": {
    en: {
      explain: "The change from the base year divided by the base year, times 100.",
      use: "Use it for horizontal analysis of financial statements."
    },
    ar: {
      explain: "التغير من سنة الأساس مقسوم على سنة الأساس × 100.",
      use: "تستخدمها للتحليل الأفقي للقوائم المالية."
    }
  },
  "10:1": {
    en: {
      explain: "Current assets over current liabilities.",
      use: "Use it to check short-term liquidity and working-capital safety."
    },
    ar: {
      explain: "الأصول المتداولة على الخصوم المتداولة.",
      use: "تستخدمها لفحص السيولة قصيرة الأجل وأمان رأس المال العامل."
    }
  },
  "10:2": {
    en: {
      explain: "Strict liquidity using only cash and receivables.",
      use: "Use it when inventory cannot be quickly converted to cash."
    },
    ar: {
      explain: "سيولة صارمة بالنقد والمدينين فقط.",
      use: "تستخدمها لما المخزون مش سهل تحويله لنقد."
    }
  },
  "10:3": {
    en: {
      explain: "Total liabilities over total assets.",
      use: "Use it to measure leverage and solvency."
    },
    ar: {
      explain: "إجمالي الخصوم على إجمالي الأصول.",
      use: "تستخدمها لقياس الرفع المالي والملاءة."
    }
  },
  "10:4": {
    en: {
      explain: "Gross profit as a share of sales, after cost of goods sold.",
      use: "Use it to judge pricing and production efficiency."
    },
    ar: {
      explain: "إجمالي الربح كنسبة من المبيعات بعد تكلفة البضاعة المباعة.",
      use: "تستخدمها لتقييم التسعير وكفاءة الإنتاج."
    }
  },
  "10:5": {
    en: {
      explain: "Net income as a share of sales after all expenses.",
      use: "Use it to compare bottom-line profitability."
    },
    ar: {
      explain: "صافي الربح كنسبة من المبيعات بعد كل المصاريف.",
      use: "تستخدمها لمقارنة ربحية النتيجة النهائية."
    }
  },
  "10:6": {
    en: {
      explain: "Net income over total assets.",
      use: "Use it to evaluate asset efficiency."
    },
    ar: {
      explain: "صافي الربح على إجمالي الأصول.",
      use: "تستخدمها لتقييم كفاءة الأصول."
    }
  },
  "10:7": {
    en: {
      explain: "Net income over equity.",
      use: "Use it to measure the owners' return."
    },
    ar: {
      explain: "صافي الربح على حقوق الملكية.",
      use: "تستخدمها لقياس عائد الملاك."
    }
  },
  "10:8": {
    en: {
      explain: "Cost of goods sold over inventory.",
      use: "Use it to assess inventory management."
    },
    ar: {
      explain: "تكلفة البضاعة المباعة على المخزون.",
      use: "تستخدمها لتقييم إدارة المخزون."
    }
  },
  "10:9": {
    en: {
      explain: "Sales over accounts receivable.",
      use: "Use it to assess collection efficiency."
    },
    ar: {
      explain: "المبيعات على المدينين.",
      use: "تستخدمها لتقييم كفاءة التحصيل."
    }
  },
  "10:10": {
    en: {
      explain: "Teaching simplification: year-end balances are used; professional analysis prefers averages when available.",
      use: "Keep it in mind when comparing textbook ratios with real-world reports."
    },
    ar: {
      explain: "تبسيط تعليمي: بنستخدم أرصدة آخر السنة؛ التحليل الاحترافي يفضل المتوسطات لو متاحة.",
      use: "خدها في اعتبارك لما تقارن النسب بين الكتب والتقارير الحقيقية."
    }
  },
  "11:0": {
    en: {
      explain: "Operating cash flow from EBIT after tax plus depreciation.",
      use: "Use it as the first component of free cash flow."
    },
    ar: {
      explain: "التدفق التشغيلي: EBIT بعد الضريبة + الإهلاك.",
      use: "تستخدمه كمكوّن أول للتدفق الحر."
    }
  },
  "11:1": {
    en: {
      explain: "Net fixed asset investment: increase in net fixed assets plus depreciation.",
      use: "Use it to subtract capital spending in free cash flow."
    },
    ar: {
      explain: "صافي الاستثمار في الأصول الثابتة: الزيادة في صافي الأصول الثابتة + الإهلاك.",
      use: "تستخدمه لخصم الإنفاق الرأسمالي في التدفق الحر."
    }
  },
  "11:2": {
    en: {
      explain: "Net current asset investment: increase in current assets minus increase in payables and accruals.",
      use: "Use it to capture working-capital investment in free cash flow."
    },
    ar: {
      explain: "صافي الاستثمار في الأصول المتداولة: الزيادة في الأصول المتداولة ناقص الزيادة في الدائنين والمستحقات.",
      use: "تستخدمه لقياس الاستثمار في رأس المال العامل جوه التدفق الحر."
    }
  },
  "11:3": {
    en: {
      explain: "Free cash flow: operating cash flow minus fixed-asset and working-capital investment.",
      use: "Use it to value the cash available to all investors."
    },
    ar: {
      explain: "التدفق الحر: التدفق التشغيلي ناقص الاستثمار في الأصول الثابتة ورأس المال العامل.",
      use: "تستخدمه لتقييم النقد المتاح لكل المستثمرين."
    }
  },
  "11:4": {
    en: {
      explain: "Free cash flow to the firm: net income + depreciation + after-tax interest - fixed-asset investment - working-capital investment.",
      use: "Use it in DCF valuation of the whole firm."
    },
    ar: {
      explain: "التدفق الحر للشركة: صافي الربح + الإهلاك + الفوايد بعد الضريبة - الاستثمار في الأصول الثابتة - الاستثمار في رأس المال العامل.",
      use: "تستخدمه في التقييم المخصوم للشركة كلها."
    }
  },
  "11:5": {
    en: {
      explain: "Net cash flow, ending cash, and required financing = minimum balance - ending cash when ending cash is below the minimum.",
      use: "Use it to decide how much short-term funding the company needs or how much cash is excess."
    },
    ar: {
      explain: "صافي التدفق، والنقد آخر الفترة، والتمويل المطلوب = الحد الأدنى - النقد آخر الفترة لو أقل من الحد الأدنى.",
      use: "تستخدمه لتحديد احتياج الشركة من التمويل قصير الأجل أو الفائض النقدي."
    }
  },
  "12:0": {
    en: {
      explain: "Preferred dividend = shares × par value × dividend rate.",
      use: "Use it to compute the preferred dividends subtracted from EPS and paid before common dividends."
    },
    ar: {
      explain: "توزيعات الأسهم الممتازة = عدد الأسهم × القيمة الاسمية × معدل التوزيع.",
      use: "تستخدمه لحساب التوزيعات الممتازة اللي بتتخصم من EPS وبتتاخد قبل العادية."
    }
  },
  "12:1": {
    en: {
      explain: "Issued shares minus treasury shares.",
      use: "Use it in EPS and market-cap calculations."
    },
    ar: {
      explain: "الأسهم القائمة = المصدرة - أسهم الخزينة.",
      use: "تستخدمه في حساب EPS والقيمة السوقية."
    }
  },
  "12:2": {
    en: {
      explain: "Authorized shares minus issued shares.",
      use: "Use it to see how much equity the company can still issue."
    },
    ar: {
      explain: "الأسهم المصرح بها - المصدرة.",
      use: "تستخدمه عشان تعرف الشركة تقدر تصدر كام سهم إضافي."
    }
  },
  "12:3": {
    en: {
      explain: "Dividend per share divided by price.",
      use: "Use it to compare income returns of stocks."
    },
    ar: {
      explain: "التوزيع لكل سهم مقسوم على السعر.",
      use: "تستخدمه لمقارنة عائد الدخل بين الأسهم."
    }
  },
  "12:4": {
    en: {
      explain: "Price appreciation as a percentage of the initial price.",
      use: "Use it with dividend yield to get total return."
    },
    ar: {
      explain: "نمو السعر كنسبة من السعر الأولي.",
      use: "تستخدمه مع عائد التوزيعات لحساب العائد الكلي."
    }
  },
  "12:5": {
    en: {
      explain: "Total return over the holding period: (dividend + P1 - P0) / P0.",
      use: "Use it to evaluate an actual investment over its holding period."
    },
    ar: {
      explain: "العائد الكلي خلال فترة الاحتفاظ: (التوزيع + السعر الأخير - السعر الأولي) / السعر الأولي.",
      use: "تستخدمه لتقييم استثمار فعلي خلال فترة الاحتفاظ."
    }
  },
  "12:6": {
    en: {
      explain: "Expected total return = dividend yield + expected growth.",
      use: "Use it to compare with the required return before buying."
    },
    ar: {
      explain: "العائد المتوقع = عائد التوزيعات + النمو المتوقع.",
      use: "تستخدمه لمقارنته بالعائد المطلوب قبل الشراء."
    }
  },
  "12:7": {
    en: {
      explain: "Intrinsic value of a constant-dividend stock: D / rs.",
      use: "Use it for perpetual, stable dividends."
    },
    ar: {
      explain: "القيمة الحقيقية لسهم بتوزيعات ثابتة: التوزيع / العائد المطلوب.",
      use: "تستخدمه لتوزيعات مستقرة دائمة."
    }
  }
});

Object.assign(window.FIN211_CARDS, {
  "13:0": {
    en: { explain: "Probability-weighted average of possible returns.", use: "Use it to summarize an asset's return distribution." },
    ar: { explain: "المتوسط المرجح باحتمالات العوائد المحتملة.", use: "تستخدمه لتلخيص توزيع عوائد الأصل." }
  },
  "13:1": {
    en: { explain: "Weighted average of squared deviations from the expected return.", use: "Use it as the raw measure of total risk before taking the square root." },
    ar: { explain: "متوسط مرجح لمربعات الانحرافات عن العائد المتوقع.", use: "تستخدمه كمقياس خام للمخاطرة قبل أخذ الجذر التربيعي." }
  },
  "13:2": {
    en: { explain: "Square root of variance; risk in the same units as returns.", use: "Use it to compare risk across assets and to build confidence ranges." },
    ar: { explain: "الجذر التربيعي للتباين؛ المخاطرة بنفس وحدات العائد.", use: "تستخدمه لمقارنة المخاطرة بين الأصول وبناء نطاقات ثقة." }
  },
  "13:3": {
    en: { explain: "The share of each asset: its investment amount divided by total investment.", use: "Use it as the input for portfolio return, beta, and variance." },
    ar: { explain: "وزن كل أصل: مبلغ الاستثمار فيه مقسوم على إجمالي الاستثمار.", use: "تستخدمه كمدخل لعائد المحفظة وبيتا والتباين." }
  },
  "13:4": {
    en: { explain: "Weighted average of asset expected returns.", use: "Use it to estimate what the portfolio should earn." },
    ar: { explain: "المتوسط المرجح لعوائد الأصول المتوقعة.", use: "تستخدمه لتقدير العائد المتوقع للمحفظة." }
  },
  "13:5": {
    en: { explain: "Combines each asset's variance and the covariance (via correlation) between them.", use: "Use it to see the diversification benefit: lower correlation lowers portfolio risk." },
    ar: { explain: "بيجمع تباين كل أصل والتغاير بينهم (عن طريق الارتباط).", use: "تستخدمه عشان تشوف فايدة التنويع: ارتباط أقل = مخاطرة أقل للمحفظة." }
  },
  "13:6": {
    en: { explain: "Square root of portfolio variance: total risk of the combined portfolio.", use: "Use it to compare portfolio risk before and after adding an asset." },
    ar: { explain: "الجذر التربيعي لتباين المحفظة: المخاطرة الكلية للمحفظة.", use: "تستخدمه لمقارنة مخاطرة المحفظة قبل وبعد إضافة أصل." }
  },
  "13:7": {
    en: { explain: "Cost of equity = risk-free + beta × market risk premium.", use: "Use it as the discount rate for equity and to evaluate stock returns." },
    ar: { explain: "تكلفة حقوق الملكية = العائد الخالي من المخاطرة + بيتا × علاوة مخاطرة السوق.", use: "تستخدمه كمعدل خصم لحقوق الملكية ولتقييم عوائد الأسهم." }
  },
  "14:0": {
    en: { explain: "Initial investment divided by the annual cash inflow: years to recover the cost.", use: "Use it to rank projects by liquidity speed; the shortest payback is best, but it ignores later cash flows and the time value of money." },
    ar: { explain: "الاستثمار الأولي مقسوم على التدفق السنوي: عدد السنوات لاسترداد التكلفة.", use: "تستخدمه لترتيب المشاريع حسب سرعة استرداد النقد؛ الأقصر أفضل، بس بيتجاهل التدفقات اللاحقة والقيمة الزمنية." }
  },
  "15:0": {
    en: { explain: "Earnings available to common shareholders divided by common shares outstanding.", use: "Use it to measure per-share profit in quizzes and comparisons." },
    ar: { explain: "الأرباح المتاحة لحملة الأسهم العادية مقسومة على عدد الأسهم القائمة.", use: "تستخدمه لقياس الربح لكل سهم في الاختبارات والمقارنات." }
  },
  "16:0": {
    en: { explain: "Net income after tax minus preferred dividends, divided by outstanding common shares.", use: "Use it for revision and exam questions on per-share profitability." },
    ar: { explain: "صافي الربح بعد الضريبة ناقص توزيعات الممتازة، مقسوم على الأسهم العادية القائمة.", use: "تستخدمه في المراجعة وأسئلة الامتحانات عن ربحية السهم." }
  },
  "16:1": {
    en: { explain: "Each item divided by a base: total revenues for the income statement, total assets for the balance sheet.", use: "Use it to compare companies of different sizes or spot structural shifts." },
    ar: { explain: "كل بند مقسوم على أساس: الإيرادات لقائمة الدخل، والأصول للميزانية.", use: "تستخدمه لمقارنة شركات بأحجام مختلفة أو اكتشاف تغيرات هيكلية." }
  },
  "17:0": {
    en: { explain: "Current assets over current liabilities: a liquidity checkpoint.", use: "Use it in the ratio summary when you need a fast solvency read." },
    ar: { explain: "الأصول المتداولة على الخصوم المتداولة: نقطة فحص للسيولة.", use: "تستخدمه في ملخص النسب لما تحتاج قراءة سريعة للملاءة." }
  },
  "17:1": {
    en: { explain: "Current assets minus inventory, over current liabilities.", use: "Use it when inventory is illiquid." },
    ar: { explain: "الأصول المتداولة ناقص المخزون، على الخصوم المتداولة.", use: "تستخدمه لما المخزون قليل السيولة." }
  },
  "17:2": {
    en: { explain: "Cash and equivalents over current liabilities.", use: "Use it for a worst-case liquidity check." },
    ar: { explain: "النقد وما يعادله على الخصوم المتداولة.", use: "تستخدمه لفحص سيولة في أسوأ الحالات." }
  },
  "17:3": {
    en: { explain: "Total debt over total assets.", use: "Use it to read capital structure and risk." },
    ar: { explain: "إجمالي الدين على إجمالي الأصول.", use: "تستخدمه لقراءة هيكل رأس المال والمخاطرة." }
  },
  "17:4": {
    en: { explain: "EBIT over interest expense.", use: "Use it to check interest coverage." },
    ar: { explain: "EBIT على مصروف الفوايد.", use: "تستخدمه لفحص تغطية الفوايد." }
  },
  "17:5": {
    en: { explain: "Net sales over average total assets.", use: "Use it to compare how hard assets work." },
    ar: { explain: "صافي المبيعات على متوسط إجمالي الأصول.", use: "تستخدمه لمقارنة كفاءة تشغيل الأصول." }
  },
  "17:6": {
    en: { explain: "COGS over average inventory.", use: "Use it to monitor stock rotation." },
    ar: { explain: "تكلفة البضاعة المباعة على متوسط المخزون.", use: "تستخدمه لمتابعة دوران المخزون." }
  },
  "17:7": {
    en: { explain: "Net credit sales over average net receivables.", use: "Use it to monitor collection." },
    ar: { explain: "صافي المبيعات الآجلة على متوسط صافي المدينين.", use: "تستخدمه لمتابعة التحصيل." }
  },
  "17:8": {
    en: { explain: "Gross profit over net sales, as a percentage.", use: "Use it to compare markups across products or firms." },
    ar: { explain: "إجمالي الربح على صافي المبيعات كنسبة مئوية.", use: "تستخدمه لمقارنة هوامش الربح بين المنتجات أو الشركات." }
  },
  "17:9": {
    en: { explain: "Net income over net sales, as a percentage.", use: "Use it to compare final profitability." },
    ar: { explain: "صافي الربح على صافي المبيعات كنسبة مئوية.", use: "تستخدمه لمقارنة الربحية النهائية." }
  },
  "17:10": {
    en: { explain: "Net income over average total assets, as a percentage.", use: "Use it for asset productivity comparisons." },
    ar: { explain: "صافي الربح على متوسط إجمالي الأصول كنسبة مئوية.", use: "تستخدمه لمقارنة إنتاجية الأصول." }
  },
  "17:11": {
    en: { explain: "Net income over average total equity, as a percentage.", use: "Use it for shareholder return comparisons." },
    ar: { explain: "صافي الربح على متوسط حقوق الملكية كنسبة مئوية.", use: "تستخدمه لمقارنة عائد الملاك." }
  },
  "17:12": {
    en: { explain: "Net income minus preferred dividends, over weighted-average common shares.", use: "Use it in the valuation summary and P/E." },
    ar: { explain: "صافي الربح ناقص توزيعات الممتازة، على متوسط الأسهم العادية المرجح.", use: "تستخدمه في ملخص التقييم ونسبة P/E." }
  },
  "17:13": {
    en: { explain: "Market price per share over EPS.", use: "Use it for relative valuation." },
    ar: { explain: "سعر السهم السوقي على ربحية السهم.", use: "تستخدمه للتقييم النسبي." }
  },
  "17:14": {
    en: { explain: "Free cash flow to the firm: EBIT after tax + depreciation - capex - change in net working capital.", use: "Use it in enterprise DCF when starting from EBIT." },
    ar: { explain: "التدفق الحر للشركة: EBIT بعد الضريبة + الإهلاك - الإنفاق الرأسمالي - تغير رأس المال العامل الصافي.", use: "تستخدمه في تقييم المنشأة لما تبدأ من EBIT." }
  },
  "17:15": {
    en: { explain: "Change in net fixed assets plus depreciation.", use: "Use it in free cash flow." },
    ar: { explain: "التغير في صافي الأصول الثابتة + الإهلاك.", use: "تستخدمه في التدفق الحر." }
  },
  "17:16": {
    en: { explain: "Change in current assets minus change in current liabilities.", use: "Use it in FCFF to capture working-capital investment." },
    ar: { explain: "تغير الأصول المتداولة ناقص تغير الخصوم المتداولة.", use: "تستخدمه في FCFF لقياس الاستثمار في رأس المال العامل." }
  },
  "17:17": {
    en: { explain: "EBIT after tax plus depreciation.", use: "Use it as the base of free cash flow." },
    ar: { explain: "EBIT بعد الضريبة + الإهلاك.", use: "تستخدمه كأساس للتدفق الحر." }
  },
  "17:18": {
    en: { explain: "OCF minus NFAI minus NCAI.", use: "Use it as the bottom-line cash measure." },
    ar: { explain: "التدفق التشغيلي ناقص صافي الاستثمار الثابت والمتداول.", use: "تستخدمه كمقياس نهائي للنقد المتاح." }
  },
  "17:19": {
    en: { explain: "Change in current assets minus change in (payables + accruals).", use: "Use it in free cash flow." },
    ar: { explain: "تغير الأصول المتداولة ناقص تغير (الدائنين + المستحقات).", use: "تستخدمه في التدفق الحر." }
  },
  "17:20": {
    en: { explain: "Required return for a zero-growth perpetuity: dividend over price.", use: "Use it when dividends are constant and there is no growth." },
    ar: { explain: "العائد المطلوب لتوزيعات ثابتة دائمة: التوزيع على السعر.", use: "تستخدمه لما التوزيعات ثابتة ومفيش نمو." }
  },
  "17:21": {
    en: { explain: "Required return with constant growth: dividend yield plus growth.", use: "Use it to estimate cost of equity from the Gordon model." },
    ar: { explain: "العائد المطلوب مع نمو ثابت: عائد التوزيعات + النمو.", use: "تستخدمه لتقدير تكلفة حقوق الملكية من نموذج جوردون." }
  },
  "17:22": {
    en: { explain: "Gordon growth value: next dividend over (required return - growth).", use: "Use it to value a constant-growth stock." },
    ar: { explain: "قيمة جوردون: التوزيع القادم على (العائد المطلوب - النمو).", use: "تستخدمه لتقييم سهم بنمو ثابت." }
  }
});
