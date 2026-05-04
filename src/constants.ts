/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Achievement, Difficulty, NumberSkin, Question } from './types';

export const SHOP_ITEMS: NumberSkin[] = [
  // ALL / MATH
  {
    id: 'default',
    name: 'كلاسيك',
    price: 0,
    style: 'font-sans text-white',
    preview: '123',
    targetGame: 'ALL'
  },
  {
    id: 'neon',
    name: 'نيون مشع',
    price: 50,
    style: 'font-mono text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]',
    preview: '456',
    targetGame: 'ALL'
  },
  {
    id: 'gold',
    name: 'ذهبي فاخر',
    price: 150,
    style: 'font-serif text-yellow-500 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] font-bold italic',
    preview: '789',
    targetGame: 'ALL'
  },
  {
    id: 'pixel',
    name: 'بكسل ريترو',
    price: 200,
    style: 'font-mono text-green-500 uppercase tracking-tighter scale-110',
    preview: '101',
    targetGame: 'ALL'
  },

  // CAR_MATH
  {
    id: 'car_default',
    name: 'سيارة السباق',
    price: 0,
    style: 'font-sans text-white',
    preview: '🏎️',
    targetGame: 'CAR_MATH',
    carModel: '🏎️'
  },
  {
    id: 'car_shield',
    name: 'السيارة المدرعة',
    price: 150,
    style: 'font-sans text-blue-400 font-bold',
    preview: '🚓',
    targetGame: 'CAR_MATH',
    carModel: '🚓'
  },
  {
    id: 'car_rocket',
    name: 'السيارة الصاروخية',
    price: 350,
    style: 'font-sans text-orange-400 font-bold',
    preview: '🚀',
    targetGame: 'CAR_MATH',
    carModel: '🚀'
  },

  // VOLCANO
  {
    id: 'volcano_default',
    name: 'بركان ناري',
    price: 0,
    style: 'font-sans text-orange-500',
    preview: '🔥',
    targetGame: 'VOLCANO',
    lavaGradient: 'from-orange-600 via-red-600 to-red-900'
  },
  {
    id: 'volcano_ice',
    name: 'بركان جليدي',
    price: 250,
    style: 'font-sans text-cyan-200 font-black italic brightness-125',
    preview: '❄️',
    targetGame: 'VOLCANO',
    lavaGradient: 'from-cyan-400 via-blue-600 to-blue-900'
  },
  {
    id: 'volcano_toxic',
    name: 'بركان سام',
    price: 450,
    style: 'font-sans text-green-400',
    preview: '☣️',
    targetGame: 'VOLCANO',
    lavaGradient: 'from-green-500 via-emerald-700 to-stone-900'
  },

  // MATH CROSSWORD
  {
    id: 'crossword_default',
    name: 'اللوح الخشبي',
    price: 0,
    style: 'font-sans text-white',
    preview: '🧩',
    targetGame: 'CROSSWORD',
    cellStyle: 'bg-[#b68c5b]'
  },
  {
    id: 'crossword_glass',
    name: 'الزجاج الشفاف',
    price: 300,
    style: 'font-sans text-white border-white/20',
    preview: '🪟',
    targetGame: 'CROSSWORD',
    cellStyle: 'bg-white/10 backdrop-blur-md'
  },

  // WORD_GUESS
  {
    id: 'word_default',
    name: 'خشب محفور',
    price: 0,
    style: 'font-sans text-orange-200',
    preview: '📝',
    targetGame: 'WORD_GUESS',
    wordStyle: 'bg-[#895737] text-white'
  },
  {
    id: 'word_cyber',
    name: 'لوحة سيبرانية',
    price: 300,
    style: 'font-mono text-cyan-400',
    preview: '💻',
    targetGame: 'WORD_GUESS',
    wordStyle: 'bg-black border border-cyan-500 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.5)]'
  }
];

// أسئلة الرياضيات 2-2 - المسار العام (الصف الثاني ثانوي)
const SECONDARY_2_QUESTIONS = [
  // الدوال الأسية واللوغاريتمية
  { q: "إذا كانت f(x) = 2^x، فما قيمة f(3)؟", a: "8", wrongs: ["6", "9", "5"] },
  { q: "حل المعادلة 3^x = 27", a: "x = 3", wrongs: ["x = 2", "x = 4", "x = 9"] },
  { q: "إذا كانت log₂(8) = ؟", a: "3", wrongs: ["2", "4", "8"] },
  { q: "حل المعادلة log(x) = 2 (اللوغاريتم العشري)", a: "x = 100", wrongs: ["x = 20", "x = 1000", "x = 10"] },
  { q: "خاصية اللوغاريتم: log(a × b) = ؟", a: "log(a) + log(b)", wrongs: ["log(a) × log(b)", "log(a) - log(b)", "log(a) / log(b)"] },
  { q: "خاصية الأس: a^m × a^n = ؟", a: "a^(m+n)", wrongs: ["a^(mn)", "a^(m-n)", "(a×a)^n"] },
  { q: "إذا كانت f(x) = (1/2)^x، ما نوع الدالة؟", a: "دالة أسية متناقصة", wrongs: ["دالة أسية متزايدة", "دالة خطية", "دالة تربيعية"] },
  
  // الدوال الجذرية
  { q: "حل المعادلة √x = 4", a: "x = 16", wrongs: ["x = 2", "x = 8", "x = 32"] },
  { q: "إذا كانت f(x) = √(x - 2)، فما المجال؟", a: "[2, ∞)", wrongs: ["(2, ∞)", "(-∞, 2]", "جميع الأعداد الحقيقية"] },
  { q: "بسّط √(50)", a: "5√2", wrongs: ["10√5", "5√5", "50"] },
  { q: "حل: √x + 3 = 7", a: "x = 16", wrongs: ["x = 10", "x = 4", "x = 49"] },
  { q: "حاصل ضرب ³√8 × ³√27 = ؟", a: "6", wrongs: ["8", "12", "3"] },
  
  // الدوال النسبية
  { q: "أوجد مجال الدالة f(x) = 1/(x-3)", a: "ℝ - {3}", wrongs: ["ℝ", "{3}", "ℝ - {0}"] },
  { q: "ما التقارب الرأسي للدالة f(x) = 1/(x+2)؟", a: "x = -2", wrongs: ["x = 0", "x = 2", "لا يوجد"] },
  { q: "التقارب الأفقي للدالة f(x) = 3x/(x+1) هو:", a: "y = 3", wrongs: ["y = 0", "y = 1", "لا يوجد"] },
  { q: "بسّط (x² - 4)/(x - 2)", a: "x + 2", wrongs: ["x - 2", "x² - 2", "2"] },
  
  // كثيرات الحدود
  { q: "درجة كثيرة الحدود 5x⁴ - 3x² + 2 هي:", a: "4", wrongs: ["2", "3", "5"] },
  { q: "حل المعادلة x² - 5x + 6 = 0", a: "x = 2 أو x = 3", wrongs: ["x = 1 أو x = 6", "x = -2 أو x = -3", "x = 0 أو x = 5"] },
  { q: "إذا كانت (x - 1) عامل من x² + ax + 3، فما قيمة a؟", a: "-4", wrongs: ["-3", "-2", "-1"] },
  { q: "ما باقي قسمة x³ - 2x + 1 على (x - 1)؟", a: "0", wrongs: ["1", "2", "-1"] },
  { q: "عدد جذور المعادلة x³ - x² - x + 1 = 0 هو:", a: "3", wrongs: ["1", "2", "4"] },
  
  // الدوال المثلثية
  { q: "sin(90°) = ؟", a: "1", wrongs: ["0", "-1", "∞"] },
  { q: "cos(180°) = ؟", a: "-1", wrongs: ["0", "1", "∞"] },
  { q: "tan(45°) = ؟", a: "1", wrongs: ["√2", "√3", "0"] },
  { q: "إذا كان sin(θ) = 0.5، فما قيمة θ في [0, 360°)؟", a: "30° أو 150°", wrongs: ["60° أو 120°", "45° أو 135°", "0° أو 180°"] },
  { q: "العلاقة الأساسية: sin²(θ) + cos²(θ) = ؟", a: "1", wrongs: ["2", "sin(2θ)", "tan(θ)"] },
  
  // المتجهات
  { q: "إذا كان المتجه u = ⟨3, 4⟩، فما مقداره؟", a: "5", wrongs: ["7", "√7", "12"] },
  { q: "الضرب النقطي للمتجهات u = ⟨2, 3⟩ و v = ⟨1, 2⟩ هو:", a: "8", wrongs: ["5", "6", "7"] },
  { q: "متجهان متعامدان إذا كان ضربهما النقطي:", a: "صفر", wrongs: ["1", "-1", "غير صفر"] },
  { q: "المتجه u + v حيث u = ⟨1, 2⟩ و v = ⟨3, 4⟩ هو:", a: "⟨4, 6⟩", wrongs: ["⟨2, 2⟩", "⟨4, 2⟩", "⟨3, 6⟩"] },
  
  // الاحتمالات والإحصاء
  { q: "احتمال ظهور عدد زوجي عند إلقاء حجر نرد:", a: "1/2", wrongs: ["1/3", "1/6", "2/3"] },
  { q: "عدد طرق اختيار 2 من 5 أشياء مختلفة:", a: "10", wrongs: ["5", "20", "15"] },
  { q: "عدد التباديل من 4 عناصر في كل مرة:", a: "24", wrongs: ["12", "16", "8"] },
  { q: "المتوسط الحسابي للأعداد 2، 4، 6، 8:", a: "5", wrongs: ["4", "6", "7"] },
  { q: "الوسيط للأعداد 1، 3، 5، 7، 9:", a: "5", wrongs: ["3", "7", "6"] },
];

const CAPACITIES_QUESTIONS = [
  { q: "ما الرقم الذي يكمل المتتالية: 3، 6، 12، 24، ؟", a: "48", wrongs: ["36", "42", "54"] },
  { q: "ما الرقم التالي في المتتالية: 2، 5، 10، 17، ؟", a: "26", wrongs: ["24", "28", "30"] },
  { q: "إذا كان ن = 5، فما قيمة 2ن² - ن + 3؟", a: "48", wrongs: ["38", "43", "58"] },
  { q: "أكمل العلاقة: 8 = 2 × 4، 27 = 3 × ؟", a: "9", wrongs: ["6", "12", "18"] },
  { q: "إذا كان طول المستطيل 6 وعرضه 4، فما مساحته؟", a: "24", wrongs: ["20", "22", "26"] },
  { q: "ما ناتج 7 + 5 × 2؟", a: "17", wrongs: ["24", "14", "19"] },
  { q: "كم عدد الأعداد الزوجية بين 1 و 10؟", a: "5", wrongs: ["4", "6", "7"] },
  { q: "إذا كان احتمال نجاح حدث 3/5، فما احتمال الفشل؟", a: "2/5", wrongs: ["1/5", "3/10", "4/5"] },
  { q: "أي من المتغيرات التالي يمثل أكبر قيمة لمجموعة {2، 8، 5، 11، 7}?", a: "11", wrongs: ["8", "7", "5"] },
  { q: "ما الكسر المعادل لـ 0.25؟", a: "1/4", wrongs: ["1/3", "1/5", "2/5"] },
  { q: "لقد قرأ أحمد 45 صفحة في 5 أيام، كم صفحة يقرأ في اليوم الواحد إذا كانت النسبة ثابتة؟", a: "9", wrongs: ["8", "10", "15"] },
  { q: "في صندوق يحتوي على 4 كرات حمراء و 6 كرات زرقاء، ما نسبة الكرات الزرقاء؟", a: "3/5", wrongs: ["2/5", "4/5", "1/2"] },
  { q: "إذا كانت السنة تحتوي 52 أسبوعًا، فكم عدد الأيام في أسبوعين؟", a: "14", wrongs: ["12", "10", "16"] },
  { q: "أكمل: 15 ÷ 3 = ؟", a: "5", wrongs: ["6", "4", "7"] },
  { q: "أي من الأعداد التالية هو أصغر؟ 0.75، 0.8، 0.65، 0.9", a: "0.65", wrongs: ["0.75", "0.8", "0.9"] }
];

const MATH_LAWS = [
  { q: "مساحة الدائرة", a: "πr²", wrongs: ["2πr", "πr", "r²"] },
  { q: "محيط الدائرة", a: "2πr", wrongs: ["πr²", "π²r", "r²"] },
  { q: "مساحة المثلث", a: "½ × القاعدة × الارتفاع", wrongs: ["القاعدة × الارتفاع", "2 × القاعدة × الارتفاع", "القاعدة + الارتفاع"] },
  { q: "مساحة المربع", a: "طول الضلع × نفسه", wrongs: ["الضلع × 4", "الضلع × 2", "الضلع + 4"] },
  { q: "محيط المربع", a: "الضلع × 4", wrongs: ["الضلع × نفسه", "الضلع × 2", "الضلع + 4"] },
  { q: "مساحة المستطيل", a: "الطول × العرض", wrongs: ["الطول + العرض", "2 × (الطول + العرض)", "الطول / العرض"] },
  { q: "محيط المستطيل", a: "2 × (الطول + العرض)", wrongs: ["الطول × العرض", "الطول + العرض", "½ × الطول × العرض"] },
  { q: "حجم المكعب", a: "طول الحرف³", wrongs: ["الحرف²", "3 × الحرف", "6 × الحرف²"] },
  { q: "مساحة سطح المكعب", a: "6 × طول الحرف²", wrongs: ["الحرف³", "4 × الحرف²", "3 × الحرف³"] },
  { q: "نظرية فيثاغورس", a: "a² + b² = c²", wrongs: ["a + b = c", "a² - b² = c²", "2a + 2b = c"] },
  { q: "مساحة شبه المنحرف", a: "½ × (أ + ب) × الارتفاع", wrongs: ["(أ + ب) × الارتفاع", "أ × ب × الارتفاع", "½ × أ × ب"] },
  { q: "مساحة متوازي الأضلاع", a: "القاعدة × الارتفاع", wrongs: ["½ × القاعدة × الارتفاع", "2 × (القاعدة + الارتفاع)", "القاعدة + الارتفاع"] },
  { q: "محيط متوازي الأضلاع", a: "2 × (الطول + العرض)", wrongs: ["الطول × العرض", "½ × الطول × العرض", "الطول + العرض"] },
  { q: "حجم متوازي المستطيلات", a: "الطول × العرض × الارتفاع", wrongs: ["الطول + العرض + الارتفاع", "2 × (الطول × العرض)", "الطول × العرض"] },
  { q: "المساحة الجانبية للأسطوانة", a: "2πrh", wrongs: ["πr²h", "πrh", "2πr²"] },
  { q: "المساحة الكلية للأسطوانة", a: "2πrh + 2πr²", wrongs: ["2πrh", "πr²h", "πrh + 2πr²"] },
  { q: "حجم الأسطوانة", a: "πr²h", wrongs: ["2πrh", "2πr²h", "πrh²"] },
  { q: "حجم الكرة", a: "4/3 πr³", wrongs: ["4πr²", "3/4 πr³", "πr³"] },
  { q: "مساحة سطح الكرة", a: "4πr²", wrongs: ["4/3 πr³", "2πr²", "πr²"] },
  { q: "حجم المخروط", a: "1/3 πr²h", wrongs: ["πr²h", "1/2 πr²h", "1/3 πrh"] },
  { q: "المساحة الجانبية للمخروط", a: "πrl", wrongs: ["πr²", "2πrl", "1/3 πr²h"] },
  { q: "مجموع زوايا المثلث", a: "180°", wrongs: ["360°", "90°", "270°"] },
  { q: "مجموع زوايا الشكل الرباعي", a: "360°", wrongs: ["180°", "270°", "90°"] },
  { q: "قانون المسافة بين نقطتين", a: "√((x2-x1)² + (y2-y1)²)", wrongs: ["(x2-x1) + (y2-y1)", "√((x2+x1)² - (y2+y1)²)", "|x2-x1| + |y2-y1|"] },
  { q: "نقطة منتصف القطعة المستقيمة", a: "((x1+x2)/2 , (y1+y2)/2)", wrongs: ["((x1-x2)/2 , (y1-y2)/2)", "x1+x2 , y1+y2", "√((x1+x2)² + (y1+y2)²)"] },
  { q: "ميل الخط المستقيم", a: "(y2-y1) / (x2-x1)", wrongs: ["(x2-x1) / (y2-y1)", "(y2+y1) / (x2+x1)", "(y2-y1) × (x2-x1)"] },
  { q: "معادلة الخط المستقيم (نقطة وميل)", a: "y - y1 = m(x - x1)", wrongs: ["y = mx + c", "y + y1 = m(x + x1)", "x - x1 = m(y - y1)"] },
  { q: "معادلة الخط المستقيم (ميل ومقطع)", a: "y = mx + c", wrongs: ["y - y1 = m(x - x1)", "x = my + c", "y = c/x + m"] },
  { q: "القانون العام لحل المعادلة التربيعية", a: "(-b ± √(b² - 4ac)) / 2a", wrongs: ["(b ± √(b² + 4ac)) / 2a", "(-b ± √(b² - 4ac)) / a", "(-b ± √(b² - 2ac)) / 4a"] },
  { q: "مجموع زوايا المضلع المنتظم (n أضلاع)", a: "(n-2) × 180°", wrongs: ["n × 180°", "(n-1) × 180°", "n/2 × 360°"] },
];

export function generateQuestion(level: number = 1, difficulty: Difficulty = 'EASY', usedQuestions: string[] = []): Question {
  if (difficulty === 'CAPACITIES') {
    let availableQuestions = CAPACITIES_QUESTIONS.filter(q => !usedQuestions.includes(q.q));
    if (availableQuestions.length === 0) availableQuestions = CAPACITIES_QUESTIONS;
    const question = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
    const options = [question.a, ...question.wrongs].sort(() => Math.random() - 0.5);
    
    return {
      id: crypto.randomUUID(),
      question: question.q,
      answer: question.a,
      options: options
    };
  }

  if (difficulty === 'SECONDARY_2') {
    let availableQuestions = SECONDARY_2_QUESTIONS.filter(q => !usedQuestions.includes(q.q));
    if (availableQuestions.length === 0) availableQuestions = SECONDARY_2_QUESTIONS;
    const question = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
    const options = [question.a, ...question.wrongs].sort(() => Math.random() - 0.5);
    
    return {
      id: crypto.randomUUID(),
      question: question.q,
      answer: question.a,
      options: options
    };
  }

  if (difficulty === 'LAWS') {
    let availableLaws = MATH_LAWS.filter(l => !usedQuestions.includes(l.q));
    if (availableLaws.length === 0) availableLaws = MATH_LAWS;
    const law = availableLaws[Math.floor(Math.random() * availableLaws.length)];
    const options = [law.a, ...law.wrongs].sort(() => Math.random() - 0.5);
    
    return {
      id: crypto.randomUUID(),
      question: law.q,
      answer: law.a,
      options: options
    };
  }

  const ops: ('+' | '-' | '×' | '÷' | '^' | '√' | '!')[] = ['+', '-'];
  
  let maxNum = 10;
  if (difficulty === 'MEDIUM') {
    maxNum = 20;
    ops.push('×');
  } else if (difficulty === 'HARD') {
    maxNum = 50;
    ops.push('×', '÷', '^', '√', '!');
  }

  // Scale with level too
  maxNum += level * 2;
  
  // Advanced stage addition for competitive games (level >= 7)
  if (level >= 7 && difficulty !== 'HARD') {
    if (!ops.includes('×')) ops.push('×');
    if (!ops.includes('÷')) ops.push('÷');
    if (!ops.includes('^')) ops.push('^', '√', '!');
  }

  const allowNegative = difficulty === 'HARD' || (difficulty === 'MEDIUM' && level > 5) || level > 10;

  let isUnique = false;
  let attempts = 0;
  let questionText = "";
  let answerValue = 0;

  while (!isUnique && attempts < 20) {
    attempts++;
    const op = ops[Math.floor(Math.random() * ops.length)];
    let num1 = Math.floor(Math.random() * maxNum) + 1;
    let num2 = Math.floor(Math.random() * maxNum) + 1;
    let result: number;
    
    if (op === '^') {
      num1 = Math.floor(Math.random() * 8) + 2; // 2 to 9
      num2 = Math.floor(Math.random() * 3) + 2; // 2 to 4
      result = Math.pow(num1, num2);
      questionText = `${num1}^${num2} = ?`;
      answerValue = result;
    } else if (op === '√') {
      result = Math.floor(Math.random() * 15) + 2; // 2 to 16
      num2 = result * result; 
      questionText = `√${num2} = ?`;
      answerValue = result;
    } else if (op === '!') {
      num1 = Math.floor(Math.random() * 5) + 3; // 3 to 7
      result = 1;
      for (let i = 2; i <= num1; i++) result *= i;
      questionText = `${num1}! = ?`;
      answerValue = result;
    } else {
      if (op === '-') {
        if (!allowNegative && num1 < num2) {
          [num1, num2] = [num2, num1];
        } else if (allowNegative && Math.random() > 0.5) {
          if (num1 > num2) [num1, num2] = [num2, num1];
        }
      }

      if (op === '÷') {
        // Ensure clean division
        num2 = Math.floor(Math.random() * 12) + 1; // 1 to 12
        num1 = num2 * (Math.floor(Math.random() * 12) + 1);
      }

      if (op === '×') {
        // Keep multiplication numbers a bit smaller unless hard
        if (difficulty !== 'HARD') {
          num1 = Math.floor(Math.random() * 12) + 1;
          num2 = Math.floor(Math.random() * 12) + 1;
        }
      }

      switch (op) {
        case '+': result = num1 + num2; break;
        case '-': result = num1 - num2; break;
        case '×': result = num1 * num2; break;
        case '÷': result = num1 / num2; break;
        default: result = 0;
      }

      // Correction Mode Logic: Make the error appear BEFORE the equals sign
      const isCorrection = Math.random() > 0.6; 
      questionText = `${num1} ${op} ${num2} = ?`;
      answerValue = result;

      if (isCorrection) {
        const mode = Math.random() > 0.5 ? 'first' : 'second';
        if (mode === 'first') {
          questionText = `? ${op} ${num2} = ${result}`;
          answerValue = num1;
        } else {
          if (op === '-' || op === '÷') {
            // ? has to be num2
            questionText = `${num1} ${op} ? = ${result}`;
            answerValue = num2;
          } else {
            questionText = `${num1} ${op} ? = ${result}`;
            answerValue = num2;
          }
        }
      }
    }

    if (!usedQuestions.includes(questionText)) {
      isUnique = true;
    }
  }

  const options: number[] = [answerValue];
  while (options.length < 4) {
    const wrong = answerValue + (Math.floor(Math.random() * 10) + 1) * (Math.random() > 0.5 ? 1 : -1);
    // Allow negative options if allowNegative is true, otherwise strictly >= 0
    if ((allowNegative || wrong >= 0) && !options.includes(wrong)) {
      options.push(wrong);
    }
  }

  return {
    id: crypto.randomUUID(),
    question: questionText,
    answer: answerValue,
    options: options.sort(() => Math.random() - 0.5)
  };
}

export const ACHIEVEMENTS: Achievement[] = [
  // Math Classic
  {
    id: 'first_win',
    title: 'البداية القوية',
    description: 'سجل 50 نقطة في لعبة واحدة',
    goal: 50,
    type: 'score',
    icon: '🎯'
  },
  {
    id: 'math_pro',
    title: 'محترف الحساب',
    description: 'سجل 200 نقطة في لعبة واحدة',
    goal: 200,
    type: 'score',
    icon: '🔥'
  },
  {
    id: 'math_god',
    title: 'نابغة الأرقام',
    description: 'سجل 500 نقطة في لعبة واحدة',
    goal: 500,
    type: 'score',
    icon: '⚡'
  },
  {
    id: 'unreachable',
    title: 'خارج التغطية',
    description: 'سجل 1000 نقطة في لعبة واحدة',
    goal: 1000,
    type: 'score',
    icon: '🌠'
  },

  // Hard Mode
  {
    id: 'hard_mode',
    title: 'ملك الصعوبة',
    description: 'سجل 100 نقطة في المستوى الصعب',
    goal: 100,
    type: 'score',
    icon: '👑'
  },
  {
    id: 'titan',
    title: 'العملاق',
    description: 'سجل 300 نقطة في المستوى الصعب',
    goal: 300,
    type: 'score',
    icon: '🏔️'
  },

  // Math Crossword
  {
    id: 'crossword_master',
    title: 'سيد المتقاطعات',
    description: 'سجل 100 نقطة في المتقاطعات الرياضية',
    goal: 100,
    type: 'score',
    icon: '🧩'
  },
  {
    id: 'crossword_god',
    title: 'أسطورة المتقاطعات',
    description: 'سجل 250 نقطة في المتقاطعات الرياضية',
    goal: 250,
    type: 'score',
    icon: '🧠'
  },
  {
    id: 'crossword_champion',
    title: 'ملك الكلمات المتقاطعة',
    description: 'سجل 500 نقطة في المتقاطعات الرياضية',
    goal: 500,
    type: 'score',
    icon: '👑'
  },

  // Word Guess
  {
    id: 'word_guess_expert',
    title: 'خبير الكلمات',
    description: 'سجل 100 نقطة في تحدي خمن الكلمة',
    goal: 100,
    type: 'score',
    icon: '💡'
  },
  {
    id: 'word_guess_master',
    title: 'عالم شامل',
    description: 'سجل 300 نقطة في تحدي خمن الكلمة',
    goal: 300,
    type: 'score',
    icon: '🔬'
  },
  {
    id: 'word_genius',
    title: 'عبقري الكلمات',
    description: 'سجل 600 نقطة في تحدي خمن الكلمة',
    goal: 600,
    type: 'score',
    icon: '🧠'
  },

  // Volcano
  {
    id: 'volcano_survivor',
    title: 'الناجي من البركان',
    description: 'اصمد لمدة 60 ثانية في البركان',
    goal: 60,
    type: 'score',
    icon: '🌋'
  },
  {
    id: 'lava_lord',
    title: 'سيد الحمم',
    description: 'اصمد لمدة 120 ثانية في البركان',
    goal: 120,
    type: 'score',
    icon: '🔥'
  },
  {
    id: 'volcano_legend',
    title: 'أسطورة البركان',
    description: 'اصمد لمدة 300 ثانية في البركان',
    goal: 300,
    type: 'score',
    icon: '🌋'
  },

  // Car Race
  {
    id: 'road_king',
    title: 'ملك الطريق',
    description: 'اقطع مسافة 10 كم في سباق السيارات',
    goal: 10,
    type: 'score',
    icon: '🏎️'
  },
  {
    id: 'speed_demon',
    title: 'أسطورة الطريق',
    description: 'اقطع مسافة 50 كم في سباق السيارات',
    goal: 50,
    type: 'score',
    icon: '🏁'
  },

  // Economy & Collection
  {
    id: 'rich',
    title: 'الثري',
    description: 'جمع 500 عملة ذهبية',
    goal: 500,
    type: 'coins',
    icon: '💰'
  },
  {
    id: 'millionaire',
    title: 'المليونير',
    description: 'جمع 2000 عملة ذهبية',
    goal: 2000,
    type: 'coins',
    icon: '💎'
  },
  {
    id: 'billionaire',
    title: 'الملياردير',
    description: 'جمع 5000 عملة ذهبية',
    goal: 5000,
    type: 'coins',
    icon: '🏦'
  },
  {
    id: 'collector',
    title: 'الجامع',
    description: 'اشترِ 3 أشكال مختلفة للأرقام',
    goal: 3,
    type: 'skins',
    icon: '🎨'
  },
  {
    id: 'skin_master',
    title: 'خبير الأشكال',
    description: 'امتلك جميع الأشكال المتوفرة (14 شكل)',
    goal: 14,
    type: 'skins',
    icon: '🎭'
  },

  // Precision (Hardest)
  {
    id: 'perfect_30',
    title: 'الأسطورة الذي لا يخطئ',
    description: 'أجب 30 إجابة صحيحة متتالية في المستوى الصعب',
    goal: 30,
    type: 'score',
    icon: '🦅'
  },
  {
    id: 'precision_master',
    title: 'طريق الدقة',
    description: 'أجب على 100 سؤال متتالي بدون خطأ في المستوى الصعب',
    goal: 100,
    type: 'score',
    icon: '🔴'
  },

  // Ultimate Achievement
  {
    id: 'ibn_alkhwarizmi',
    title: 'العبقري الأكاديمي',
    description: 'افتح جميع الأوسمة لتصبح العبقري الأكاديمي',
    goal: 1, // Special goal
    type: 'special',
    icon: '🌌'
  }
];
