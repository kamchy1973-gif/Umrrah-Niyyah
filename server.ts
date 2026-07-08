import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Path to persist submitted leads and pilgrim documents
const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "applications.json");

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial mockup seed data for the CRM/Admin dashboard
const INITIAL_LEADS = [
  {
    id: "lead-1",
    name: "Ибрахим Каримов",
    phone: "+7 (999) 123-45-67",
    whatsapp: "+7 (999) 123-45-67",
    telegram: "@ibrahim_k",
    country: "Казахстан",
    city: "Алматы",
    guestsCount: 2,
    comments: "Хочу поехать вместе с мамой, ей 65 лет. Нужны хорошие условия без крутых подъемов.",
    status: "Связались",
    paid: true,
    source: "Духовный самоанализ",
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    documents: {
      passport: true,
      visa: true,
      tickets: true,
      hotel: false,
    },
    notes: "Предложили отель Pullman Zamzam Makkah (50м от Харама). Мама очень довольна. Ждем подтверждения брони отеля."
  },
  {
    id: "lead-2",
    name: "Аиша Маматова",
    phone: "+996 (555) 98-76-54",
    whatsapp: "+996 (555) 98-76-54",
    telegram: "@aisha_m",
    country: "Кыргызстан",
    city: "Бишкек",
    guestsCount: 1,
    comments: "Ищу группу с женщиной-сопровождающей или семейной парой. Сама еду впервые.",
    status: "Новая заявка",
    paid: false,
    source: "Свидетельство о намерении",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    documents: {
      passport: true,
      visa: false,
      tickets: false,
      hotel: false,
    },
    notes: "Проконсультировали по правилам махрама и женского сопровождения. Очень тепло пообщались."
  },
  {
    id: "lead-3",
    name: "Мухаммад Сабиров",
    phone: "+7 (900) 555-33-22",
    whatsapp: "",
    telegram: "@m_sabir",
    country: "Россия",
    city: "Казань",
    guestsCount: 3,
    comments: "Планируем ехать всей семьей (я, жена и ребенок 7 лет) в осенний бархатный сезон.",
    status: "Думает",
    paid: false,
    source: "Чат-ассистент",
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    documents: {
      passport: false,
      visa: false,
      tickets: false,
      hotel: false,
    },
    notes: "Выбирают между программой Комфорт и Люкс. Интересует детская коляска в аренду в Хараме."
  }
];

// Initialize database file if it doesn't exist
if (!fs.existsSync(LEADS_FILE)) {
  fs.writeFileSync(LEADS_FILE, JSON.stringify(INITIAL_LEADS, null, 2), "utf8");
}

// Read database helper
function getLeads() {
  try {
    const content = fs.readFileSync(LEADS_FILE, "utf8");
    return JSON.parse(content);
  } catch (error) {
    return INITIAL_LEADS;
  }
}

// Write database helper
function saveLeads(leads: any) {
  fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), "utf8");
}

// Lazy load Gemini API
let aiClient: any = null;
function getGeminiClient() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key) {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          }
        }
      });
    }
  }
  return aiClient;
}

// ------------------- API ROUTES -------------------

// 1. Submit Application / Create Lead
app.post("/api/applications", (req, res) => {
  try {
    const { name, phone, whatsapp, telegram, country, city, guestsCount, comments, source } = req.body;
    
    if (!name || !phone) {
      return res.status(400).json({ error: "Name and phone are required fields." });
    }

    const leads = getLeads();
    const newLead = {
      id: "lead-" + Date.now(),
      name,
      phone,
      whatsapp: whatsapp || "",
      telegram: telegram || "",
      country: country || "Не указана",
      city: city || "Не указан",
      guestsCount: Number(guestsCount) || 1,
      comments: comments || "",
      status: "Новая заявка",
      paid: false,
      source: source || "Форма заявки",
      createdAt: new Date().toISOString(),
      documents: {
        passport: false,
        visa: false,
        tickets: false,
        hotel: false
      },
      notes: ""
    };

    leads.unshift(newLead);
    saveLeads(leads);

    res.status(201).json({ success: true, lead: newLead });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Fetch all leads (for CRM panel)
app.get("/api/applications", (req, res) => {
  try {
    const leads = getLeads();
    res.json(leads);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Update application state (Kanban drag-and-drop, paid, documents checklists, comments)
app.put("/api/applications/:id", (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    const leads = getLeads();
    
    const index = leads.findIndex((l: any) => l.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Lead not found." });
    }

    // Merge updates
    leads[index] = {
      ...leads[index],
      ...updateData,
      documents: {
        ...leads[index].documents,
        ...(updateData.documents || {})
      }
    };

    saveLeads(leads);
    res.json({ success: true, lead: leads[index] });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Delete application
app.delete("/api/applications/:id", (req, res) => {
  try {
    const { id } = req.params;
    let leads = getLeads();
    leads = leads.filter((l: any) => l.id !== id);
    saveLeads(leads);
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 5. Gemini Spiritual Self-Analysis Personal Advisor
app.post("/api/gemini/advice", async (req, res) => {
  const { obstacleId, obstacleTitle, language } = req.body;
  const lang = language || "ru";

  const fallbackAdvices: Record<string, Record<string, string>> = {
    "no-time": {
      ru: "«Братья и сестры, время — это самый дефицитный ресурс, но Аллах дает баракат во времени тому, кто ставит Его на первое место. Пророк Мухаммад (мир ему) напоминал нам использовать пять вещей до прихода пяти других, в том числе свободное время до того, как будешь занят. Мы берем на себя ВСЕ организационные хлопоты (визы, билеты, трансферы, отели), чтобы вы могли сосредоточиться только на поклонении, не теряя ни минуты впустую. Подберем оптимальные даты!»",
      ky: "«Бир туугандар, убакыт — эң тартыш ресурс, бирок Аллах Өзүн биринчи орунга койгондордун убактысына береке (баракат) берет. Пайгамбарыбыз Мухаммед (ага Аллахтын салам-салаваттары болсун) бош убактыбызды алек боло электе колдонууга чакырган. Биз бардык уюштуруу иштерин (виза, авиабилет, трансфер, мейманкана) өзүбүзгө алабыз, сиз болсо ибадатка гана көңүл бура аласыз!»",
      en: "“Brothers and sisters, time is our scarcest resource, but Allah grants barakah (blessings) in time to those who prioritize Him. The Prophet Muhammad (PBUH) reminded us to take benefit of five matters before five other matters, including your free time before you are busy. We take care of ALL travel logistics (visas, tickets, transfers, hotels) so you can purely focus on worship without wasting a single moment!”",
      ar: "«يا إخوتي وأخواتي، الوقت هو أثمن ما نملك، والله سبحانه وتعالى يبارك في وقت من يضع رضاه أولاً. نحن نتكفل بجميع الترتيبات من التأشيرات وتذاكر الطيران والفنادق، لتركزوا فقط على العبادة والتقرب إلى الله.»"
    },
    "financial": {
      ru: "«Пророк (мир ему и благословение Аллаха) сказал: 'Совершайте Хадж и Умру друг за другом, ибо они избавляют от бедности и грехов' (ат-Тирмизи). Умра — это не трата, это лучшая инвестиция, которая открывает двери к достатку. По милости Аллаха, у нас есть гибкие программы оплаты, поэтапное планирование бюджета и пакеты без лишних наценок. Пусть Аллах облегчит ваши средства!»",
      ky: "«Пайгамбарыбыз (ага Аллахтын салам-салаваттары болсун) мындай деген: 'Ажылык менен Умраны биринин артынан бирин аткарыгыла, анткени алар кедейликти жана күнөөлөрдү кетирет'. Умра — бул чыгаша эмес, бул ырыскыга жол ачкан эң сонун инвестиция. Биз сиздин бюджетиңизге ылайыктуу программаны тандап беребиз.»",
      en: "“The Prophet (peace and blessings of Allah be upon him) said: 'Perform Hajj and Umrah consecutively, for they remove poverty and sins as the bellows removes dross from iron' (at-Tirmidhi). Umrah is not an expense; it is a spiritual investment that reopens doors to sustenance. We design modular, high-quality, non-markup budgets to assist you. May Allah ease your path!”",
      ar: "«قال رسول الله صلى الله عليه وسلم: 'تابعوا بين الحج والعمرة، فإنهما ينفيان الفقر والذنوب'. العمرة بركة في الرزق، ونحن نقدم لكم باقات مرنة تناسب ميزانيتكم.»"
    },
    "fear-alone": {
      ru: "«Это очень естественный страх, но помните аят: 'И уповайте на Аллаха, если вы являетесь верующими' (Сура Аль-Маида, 23). В наших группах вы НИКОГДА не будете одни. Камчыбек и опытные кураторы будут сопровождать вас на каждом шагу — от встречи в аэропорту до завершения всех обрядов. Мы станем одной дружной семьей, поддержим в любой момент, чтобы вы чувствовали себя в абсолютной безопасности.»",
      ky: "«Бул табигый коркунуч, бирок Аллах Таала Ыйык Куранда мындай деген: 'Эгер момун болсоңор, Аллахка гана тобокел кылгыла' (Маида сүрөсү, 23). Биздин тайпаларда сиз ЭЧ КАЧАН жалгыз калбайсыз. Жетекчибиз Камчыбек ар бир кадамда сиз менен чогуу болот — аэропорттон тосуп алуудан баштап, бардык ибадаттар бүткөнгө чейин.»",
      en: "“It is completely natural to feel anxious, but remember the verse: 'And put your trust in Allah if you are indeed believers' (Surah Al-Ma'idah, 23). In our community, you are NEVER alone. Kamchybek and our co-guides accompany you every single step — from airport pick-ups to ritual guidelines. We travel as a warm family.”",
      ar: "«هذا الخوف طبيعي تماماً، وتذكروا قول الله تعالى: 'وعلى الله فتوكلوا إن كنتم مؤمنين'. في مجموعاتنا، لن تكونوا بمفردكم أبداً، فالمرشد كمجيبك يرافقكم خطوة بخطوة.»"
    },
    "dont-know-start": {
      ru: "«Сделайте намерение (ният) прямо сейчас — это первый и самый важный шаг. В Коране сказано: 'Когда же ты примешь решение, то уповай на Аллаха' (Сура Али Имран, 159). А техническую часть мы полностью берём на себя: проведём живой вебинар, научим основным дуа, поможем собрать документы. Сделать первый шаг с наставником очень легко!»",
      ky: "«Ният кылыңыз — бул эң негизги биринчи кадам. Куранда мындай деп айтылат: 'Чечим кабыл алгандан кийин, Аллахка тобокел кыл' (Али Имран сүрөсү, 159). Калган бардык уюштуруу иштерин биз жасайбыз: атайын сабактарды өткөрөбүз, дубаларды үйрөтөбүз жана документтерди даярдайбыз.»",
      en: "“Establish your intention (Niyyah) right now — this is the most noble and central first step. As Allah says: 'Then when you have taken a decision, put your trust in Allah' (Surah Ali 'Imran, 159). We handle everything else: pre-departure lectures, passport assistance, visa application, and step-by-step booklets.”",
      ar: "«ابدأوا بالنية الخالصة لله من الآن، وكما قال الله تعالى: 'فإذا عزمت فتوكل على الله'. سنقوم بتعليمكم وتوجيهكم في كل خطوة حتى تؤدوا المناسك بكل طمأنينة.»"
    }
  };

  try {
    const ai = getGeminiClient();
    if (!ai) {
      // Return beautiful locally localized fallback immediately
      const category = fallbackAdvices[obstacleId] || fallbackAdvices["dont-know-start"];
      return res.json({ advice: category[lang] || category["ru"] });
    }

    const systemPrompt = `You are a wise, highly supportive, empathetic Islamic spiritual advisor guiding a Muslim who wants to perform Umrah but is facing an obstacle. 
Your goal is to provide warm motivation, cite relevant Quranic Ayahs or Hadiths (with references), avoid dogmatic fatwas, and reassure them that their spiritual yearning is seen by Allah.
Keep your response warm, compassionate, and limited to 2-3 short, highly inspiring paragraphs (maximum 150 words). Do not use dry or sterile bullet lists. Use rich imagery.

Respond in the selected language: ${lang === "ky" ? "Kyrgyz" : lang === "en" ? "English" : lang === "ar" ? "Arabic" : "Russian"}.
The user's obstacle is: "${obstacleTitle}" (Id: ${obstacleId}).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: "Пожалуйста, дай мне духовный совет.",
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });

    res.json({ advice: response.text || fallbackAdvices["dont-know-start"][lang] });
  } catch (err: any) {
    console.error("Gemini Advice Error:", err);
    // Silent failover to fallback advice
    const category = fallbackAdvices[obstacleId] || fallbackAdvices["dont-know-start"];
    res.json({ advice: category[lang] || category["ru"] });
  }
});

// 6. Gemini Interactive AI Assistant (Umrah Guide)
app.post("/api/gemini/chat", async (req, res) => {
  const { message, history, language } = req.body;
  const lang = language || "ru";

  try {
    const ai = getGeminiClient();
    if (!ai) {
      // Local fallback simulation when no Gemini API Key is available
      let reply = "";
      const lower = message.toLowerCase();
      if (lower.includes("виза") || lower.includes("документ") || lower.includes("visa")) {
        reply = "Для совершения Умры гражданам СНГ необходимы загранпаспорт (срок действия от 6 месяцев) и Умра-виза, которую мы оформляем централизованно. Также для женщин до 45 лет в некоторых случаях требуется подтверждение махрама (сопровождающего близкого родственника), хотя сейчас правила Саудовской Аравии стали более гибкими. Мы полностью берем оформление виз на себя!";
      } else if (lower.includes("цена") || lower.includes("стоимост") || lower.includes("программ") || lower.includes("price")) {
        reply = "У нас доступны две сбалансированные программы: 'Комфорт' (125,000 руб / $1350, перелет Emirates, 4★ отели в 10 минутах от Харама) и 'Премиум Люкс' (185,000 руб / $1990, прямой рейс, 5★ отели Pullman Zamzam / Hilton прямо на площади). В стоимость включено абсолютно всё: виза, перелет, отели, экскурсии, обучение и личное сопровождение гидом Камчыбеком.";
      } else if (lower.includes("камчыбек") || lower.includes("руководител")) {
        reply = "Камчыбек — опытный руководитель групп и духовный наставник. Он совершил более 15 паломничеств, свободно владеет арабским языком, отлично знает историю Мекки и Медины. Он лично сопровождает группу круглосуточно, контролирует обряды, помогает пожилым паломникам и создает атмосферу единой дружной семьи.";
      } else if (lower.includes("дет") || lower.includes("ребенок") || lower.includes("child")) {
        reply = "Да, совершать Умру с детьми можно! Мы предоставляем скидки для детей, помогаем арендовать коляски для Тавафа и Са'и, а также подбираем отели без крутых лестниц. Рекомендуем брать с собой легкую одежду для детей и удобный слинг.";
      } else {
        reply = "Это прекрасный духовный вопрос! Умра состоит из четырех основных столпов: принятие ихрама (намерения) на микате, совершение обхода Каабы (Таваф), ритуальный бег между холмами Сафа и Марва (Са'и) и состригание или сбривание волос. Каждому паломнику мы даем удобную карманную памятку и проводим подготовительные лекции, так что вы пройдете этот путь абсолютно уверенно. Если у вас сложный теологический вопрос, пожалуйста, обратитесь к руководителю группы Камчыбеку, он с радостью проконсультирует лично!";
      }
      return res.json({ text: reply });
    }

    const systemInstruction = `You are "Umrah Niyyah AI Assistant" — a friendly, knowledgeable, and empathetic guide.
You help Muslims prepare for their holy trip to Umrah (Makkah and Madinah).
Your main rules of engagement:
1. Provide accurate, clear, and encouraging guidance about travel requirements, packing lists, weather, rules of Ihram, and steps of Tawaf/Sa'i.
2. DO NOT issue authoritative or dogmatic fatwas (legal rulings). Always frame answers as general consensus.
3. If the user asks a highly complex, controversial, or specific theological question, provide a gentle initial summary, and then strictly instruct them with: "Пожалуйста, обратитесь к вашему руководителю группы Камчыбеку за детальной консультацией, он с радостью разберет этот вопрос индивидуально."
4. Always respond in the language requested or the language of the message: "${lang}". Keep your style elegant, premium, respectful, and visually spaced using paragraphs or brief bullet points. Always maintain an objective yet spiritually uplifting tone. No AI clutter, no marketing slang.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: message,
      config: {
        systemInstruction,
        temperature: 0.6,
      }
    });

    res.json({ text: response.text });
  } catch (err: any) {
    console.error("Gemini Chat Error:", err);
    res.status(500).json({ error: "Failed to communicate with AI Assistant. Please try again." });
  }
});

// ------------------- VITE ASSET ROUTING & STARTUP -------------------

async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Umrah Niyyah Server] Server running securely on http://0.0.0.0:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("Failed to start server:", err);
});
