import { useEffect, useRef, useState } from "react";
import "./styles.css";

const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSfMbStwFSczyhFgcX8_QRBuoM5xcgW5mxIORjuhzXfj5o4OKQ/formResponse";
const GOOGLE_FORM_EMAIL_ENTRY_ID = "entry.259862658";
const STORAGE_KEY = "gsd-idea-onboarding-progress";
const ONBOARDING_SESSIONS = [
  {
    date: "2026-07-02",
    time: "10:00 AM GST",
    title: "Standard Connections Workflow - 1.5h + 0.5h FAQ",
    format: "Training",
    capacity: "02/15",
    demioUrl: "https://my.demio.com/",
  },
  {
    date: "2026-07-09",
    time: "2:00 PM GST",
    title: "Steel Onboarding Training - 2.0h + 0.5h FAQ",
    format: "Training",
    capacity: "05/15",
    demioUrl: "https://my.demio.com/",
  },
  {
    date: "2026-07-16",
    time: "10:00 AM GST",
    title: "Concrete Onboarding Training - 2.0h + 0.5h FAQ",
    format: "Training",
    capacity: "02/15",
    demioUrl: "https://my.demio.com/",
  },
  {
    date: "2026-07-23",
    time: "2:00 PM GST",
    title: "Standard Connections Workflow - 1.5h + 0.5h FAQ",
    format: "Training",
    capacity: "03/15",
    demioUrl: "https://my.demio.com/",
  },
  {
    date: "2026-07-30",
    time: "10:00 AM GST",
    title: "Steel Onboarding Training - 2.0h + 0.5h FAQ",
    format: "Training",
    capacity: "01/15",
    demioUrl: "https://my.demio.com/",
  },
];
const PRE_ONBOARDING_TASKS = [
  {
    icon: "ph-download-simple",
    titleEn: "Install IDEA StatiCa",
    titleAr: "تثبيت IDEA StatiCa",
    metaEn: "~710 MB installer",
    metaAr: "ملف تثبيت ~710 ميجابايت",
    descriptionEn: "Download the latest version, run the installer, then launch the app once to confirm it opens correctly.",
    descriptionAr: "قم بتحميل أحدث إصدار، وتشغيل ملف التثبيت، ثم افتح التطبيق مرة واحدة للتأكد من أنه يعمل بشكل صحيح.",
    actionEn: "Download software",
    actionAr: "تحميل البرنامج",
    href: "https://www.ideastatica.com/product-downloads",
    stepsEn: ["Download the latest version", "Run the installer", "Open IDEA StatiCa"],
    stepsAr: ["تحميل أحدث إصدار", "تشغيل المثبت", "فتح IDEA StatiCa"],
  },
  {
    icon: "ph-lock-key",
    titleEn: "Reserve your products",
    titleAr: "حجز المنتجات",
    metaEn: "License pool",
    metaAr: "مجموعة التراخيص",
    descriptionEn: "Open License Setup and reserve only the products you need so the shared company pool stays available for others.",
    descriptionAr: "افتح إعدادات الترخيص واحجز المنتجات التي تحتاجها فقط حتى تبقى مجموعة الشركة المشتركة متاحة للآخرين.",
    actionEn: "Read license guide",
    actionAr: "قراءة دليل الترخيص",
    href: "https://www.ideastatica.com/support-center/how-to-set-which-products-i-take-from-the-license-pool",
    stepsEn: ["Open License Setup", "Select products", "Reserve products"],
    stepsAr: ["فتح إعداد الترخيص", "تحديد المنتجات", "حجز المنتجات"],
  },
  {
    icon: "ph-plugs-connected",
    titleEn: "Check your BIM integration",
    titleAr: "التحقق من تكامل BIM",
    metaEn: "CAD / FEA links",
    metaAr: "روابط CAD / FEA",
    descriptionEn: "Select your modelling or analysis software and follow the matching integration instructions.",
    descriptionAr: "حدد برنامج النمذجة أو التحليل الخاص بك واتبع تعليمات التكامل المناسبة.",
    actionEn: "Open integrations",
    actionAr: "فتح التكاملات",
    href: "https://www.ideastatica.com/bim-integrations",
    stepsEn: ["Open integrations", "Choose your software", "Follow the guide"],
    stepsAr: ["فتح التكاملات", "اختيار البرنامج", "اتباع الدليل"],
  },
  {
    icon: "ph-lifebuoy",
    titleEn: "Bookmark the Support Center",
    titleAr: "حفظ مركز الدعم",
    metaEn: "Help articles",
    metaAr: "مقالات المساعدة",
    descriptionEn: "Keep the Support Center ready for tutorials, webinars, videos, theory notes, verifications, knowledge base and FAQ.",
    descriptionAr: "احتفظ بمركز الدعم للوصول إلى الدروس، الندوات، الفيديوهات، الملاحظات النظرية، التحققات، قاعدة المعرفة والأسئلة الشائعة.",
    actionEn: "Open support center",
    actionAr: "فتح مركز الدعم",
    href: "https://www.ideastatica.com/support-center",
    stepsEn: ["Open Support Center", "Search a topic", "Save useful guides"],
    stepsAr: ["فتح مركز الدعم", "البحث عن موضوع", "حفظ الأدلة المفيدة"],
  },
  {
    icon: "ph-cube-focus",
    titleEn: "Try IDEA StatiCa Viewer",
    titleAr: "تجربة عارض IDEA StatiCa",
    metaEn: "Browser viewer",
    metaAr: "عارض عبر المتصفح",
    descriptionEn: "Open the web viewer and test how to upload, inspect, rotate and share an IDEA connection model.",
    descriptionAr: "افتح العارض عبر المتصفح وجرب رفع نموذج وصلة IDEA وفحصه وتدويره ومشاركته.",
    actionEn: "Open viewer",
    actionAr: "فتح العارض",
    href: "https://viewer.ideastatica.com/",
    stepsEn: ["Open Viewer", "Upload a file", "Inspect the model"],
    stepsAr: ["فتح العارض", "رفع ملف", "فحص النموذج"],
  },
  {
    icon: "ph-books",
    titleEn: "Explore the Connection Library",
    titleAr: "استكشاف مكتبة الوصلات",
    metaEn: "Design templates",
    metaAr: "قوالب تصميم",
    descriptionEn: "Browse connection examples so you know where to find a starting point during future projects.",
    descriptionAr: "تصفح أمثلة الوصلات حتى تعرف أين تجد نقطة بداية في المشاريع القادمة.",
    actionEn: "Open library",
    actionAr: "فتح المكتبة",
    href: "https://connectionlibrary.ideastatica.com/",
    stepsEn: ["Open Library", "Search geometry", "Use a template"],
    stepsAr: ["فتح المكتبة", "البحث عن الشكل", "استخدام قالب"],
  },
];
const STEP_ALIASES = {
  overview: 1,
  community: 2,
  linkedin: 2,
  licence: 3,
  license: 3,
  workspace: 3,
  preonboarding: 4,
  "pre-onboarding": 4,
  checklist: 4,
  onboarding: 5,
  schedule: 5,
};

function getInitialEmbedMode() {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  return params.get("embed") === "1" || params.get("embed") === "true";
}

function getApp() {
  return document.getElementById("onboarding-app");
}

function getSavedProgress() {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveProgress(patch) {
  if (typeof window === "undefined") return;
  const current = getSavedProgress();
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...current, ...patch, updatedAt: new Date().toISOString() }));
}

function parseStep(value) {
  if (!value) return null;
  const normalized = String(value).trim().toLowerCase();
  const numeric = Number(normalized);
  if (Number.isInteger(numeric) && numeric >= 1 && numeric <= 5) return numeric;
  return STEP_ALIASES[normalized] || null;
}

function getInitialStep() {
  if (typeof window === "undefined") return 1;
  const params = new URLSearchParams(window.location.search);
  return parseStep(params.get("step")) || parseStep(window.location.hash.replace("#", "")) || getSavedProgress().step || 1;
}

function getInitialLanguage() {
  if (typeof window === "undefined") return "en";
  const params = new URLSearchParams(window.location.search);
  const lang = params.get("lang") || getSavedProgress().lang;
  return lang === "ar" ? "ar" : "en";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isPreOnboardingComplete() {
  return Array.from({ length: PRE_ONBOARDING_TASKS.length }, (_, index) => document.getElementById(`c${index + 1}`)?.checked).every(Boolean);
}

function parseLocalDate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatMonthLabel(date, lang = "en") {
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-AE" : "en-US", { month: "long", year: "numeric" }).format(date);
}

function formatSessionDate(dateString, lang = "en") {
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-AE" : "en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  }).format(parseLocalDate(dateString));
}

function getMonthDays(monthDate) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const startOffset = firstDay.getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const cells = [];

  for (let i = 0; i < startOffset; i += 1) cells.push(null);
  for (let day = 1; day <= totalDays; day += 1) {
    const date = new Date(year, month, day);
    cells.push(toDateKey(date));
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

function getInitialCalendarMonth() {
  const firstSession = ONBOARDING_SESSIONS[0]?.date;
  return firstSession ? parseLocalDate(firstSession) : new Date();
}

export default function App() {
  const stepRef = useRef(getInitialStep());
  const langRef = useRef(getInitialLanguage());
  const currentBimGroupRef = useRef("");
  const testimonialIntervalRef = useRef(null);
  const isEmbedModeRef = useRef(getInitialEmbedMode());
  const [calendarMonth, setCalendarMonth] = useState(getInitialCalendarMonth);

  function setLanguage(nextLang, shouldPersist = true) {
    langRef.current = nextLang;
    const app = getApp();
    if (app) {
      app.classList.remove("en-active", "ar-active");
      app.classList.add(`${nextLang}-active`);
      app.setAttribute("dir", nextLang === "ar" ? "rtl" : "ltr");
    }

    const toggle = document.getElementById("langToggle");
    const optEn = document.getElementById("optEn");
    const optAr = document.getElementById("optAr");

    if (toggle && optEn && optAr) {
      toggle.classList.toggle("ar-selected", nextLang === "ar");
      optEn.classList.toggle("active", nextLang === "en");
      optAr.classList.toggle("active", nextLang === "ar");
    }

    const emailModal = document.getElementById("emailModalOverlay");
    if (emailModal) {
      emailModal.classList.remove("en-active", "ar-active");
      emailModal.classList.add(`${nextLang}-active`);
      emailModal.setAttribute("dir", nextLang === "ar" ? "rtl" : "ltr");
    }

    const scheduleModal = document.getElementById("scheduleModalOverlay");
    if (scheduleModal) {
      scheduleModal.classList.remove("en-active", "ar-active");
      scheduleModal.classList.add(`${nextLang}-active`);
      scheduleModal.setAttribute("dir", nextLang === "ar" ? "rtl" : "ltr");
    }

    document.documentElement.lang = nextLang;
    document.documentElement.dir = nextLang === "ar" ? "rtl" : "ltr";
    if (shouldPersist) saveProgress({ lang: nextLang });
  }

  function toggleLanguage() {
    setLanguage(langRef.current === "en" ? "ar" : "en");
  }

  function submitEmailToGoogleForm(email) {
    const formData = new FormData();
    formData.append(GOOGLE_FORM_EMAIL_ENTRY_ID, email);

    return fetch(GOOGLE_FORM_URL, {
      method: "POST",
      mode: "no-cors",
      body: formData,
    }).catch((error) => {
      console.error("Google Form submission failed:", error);
    });
  }

  function setEmailStatus(status) {
    const statusBox = document.getElementById("emailStatus");
    if (!statusBox) return;
    const isAr = langRef.current === "ar";
    const messages = {
      idle: "",
      saving: isAr ? "جارٍ حفظ البريد الإلكتروني..." : "Saving your email...",
      saved: isAr ? "تم حفظ بريدك الإلكتروني لهذه الجلسة." : "Email saved for this onboarding session.",
      invalid: isAr ? "يرجى إدخال بريد إلكتروني صحيح مثل engineer@company.com." : "Please enter a valid email such as engineer@company.com.",
      failed: isAr ? "تعذر تأكيد الإرسال. يمكنك المتابعة، وتم حفظ البريد محليًا." : "Could not confirm submission. You can continue, and the email is saved locally.",
    };
    statusBox.textContent = messages[status] || "";
    statusBox.dataset.status = status;
  }

  function openEmailModal() {
    const overlay = document.getElementById("emailModalOverlay");
    if (!overlay) return;
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
    window.setTimeout(() => document.getElementById("userEmailInput")?.focus(), 50);
  }

  function closeEmailModal() {
    document.getElementById("emailModalOverlay")?.classList.remove("active");
    document.body.style.overflow = "";
  }

  function openScheduleModal(event) {
    event?.preventDefault?.();
    const overlay = document.getElementById("scheduleModalOverlay");
    if (!overlay) return;
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeScheduleModal() {
    document.getElementById("scheduleModalOverlay")?.classList.remove("active");
    document.body.style.overflow = "";
  }

  function focusScheduleSession(dateKey) {
    const card = document.getElementById(`session-${dateKey}`);
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.focus({ preventScroll: true });
    card.classList.add("is-highlighted");
    window.setTimeout(() => card.classList.remove("is-highlighted"), 1400);
  }

  function openSessionRegistration(url) {
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function completeEmailGate() {
    const emailInput = document.getElementById("userEmailInput")?.value?.trim() || "";
    if (!isValidEmail(emailInput)) {
      setEmailStatus("invalid");
      return;
    }

    setEmailStatus("saving");
    saveProgress({ email: emailInput });
    submitEmailToGoogleForm(emailInput)
      .then(() => setEmailStatus("saved"))
      .catch(() => setEmailStatus("failed"));

    closeEmailModal();
    setPage(4);
  }

  function updateUrlStep(nextStep) {
    const url = new URL(window.location.href);
    url.searchParams.set("step", String(nextStep));
    if (langRef.current === "ar") url.searchParams.set("lang", "ar");
    if (isEmbedModeRef.current) url.searchParams.set("embed", "1");
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  }

  function syncChromeForStep(nextStep) {
    const backBtn = document.getElementById("backBtn");
    const nextBtn = document.getElementById("nextBtn");
    const startText = document.getElementById("nextBtnStartText");
    const standardText = document.getElementById("nextBtnStandardText");
    const faqBox = document.getElementById("faqBox");
    const supportBox = document.getElementById("supportContactBox");

    if (backBtn) backBtn.style.visibility = nextStep === 1 ? "hidden" : "visible";
    if (nextBtn) {
      nextBtn.style.display = nextStep === 5 ? "none" : "inline-flex";
      nextBtn.disabled = nextStep === 4 && !isPreOnboardingComplete();
    }
    if (startText) startText.style.display = nextStep === 1 ? "inline" : "none";
    if (standardText) standardText.style.display = nextStep > 1 ? "inline" : "none";
    if (faqBox) faqBox.style.display = nextStep < 5 ? "block" : "none";
    if (supportBox) supportBox.style.display = nextStep >= 4 ? "block" : "none";
  }

  function setPage(nextStep, options = {}) {
    if (!Number.isInteger(nextStep) || nextStep < 1 || nextStep > 5) return;

    for (let i = 1; i <= 5; i += 1) {
      document.getElementById(`page${i}`)?.classList.remove("active");
      document.getElementById(`nav${i}`)?.classList.remove("active");
      document.getElementById(`faq-group-${i}`)?.classList.remove("active");
    }

    stepRef.current = nextStep;

    document.getElementById(`page${nextStep}`)?.classList.add("active");
    document.getElementById(`nav${nextStep}`)?.classList.add("active");
    document.getElementById(`faq-group-${nextStep}`)?.classList.add("active");
    syncChromeForStep(nextStep);

    if (options.persist !== false) saveProgress({ step: nextStep });
    if (options.updateUrl !== false) updateUrlStep(nextStep);
    if (options.scroll !== false) window.scrollTo({ top: 0, behavior: options.instant ? "auto" : "smooth" });
    sendHeightToParent();
  }

  function goPage(delta) {
    const currentStep = stepRef.current;

    if (currentStep === 3 && delta > 0) {
      openEmailModal();
      return;
    }

    if (currentStep === 4 && delta > 0 && !isPreOnboardingComplete()) {
      const isAr = getApp()?.classList.contains("ar-active");
      window.alert(isAr ? "يرجى إكمال قائمة التجهيز أولاً" : "Please complete the setup checklist first.");
      return;
    }

    const nextStep = currentStep + delta;
    if (nextStep < 1 || nextStep > 5) return;
    setPage(nextStep);
  }

  function goToPage(targetStep) {
    targetStep = Number(targetStep);
    if (!Number.isInteger(targetStep) || targetStep < 1 || targetStep > 5 || targetStep === stepRef.current) return;

    const direction = targetStep > stepRef.current ? 1 : -1;
    while (stepRef.current !== targetStep) {
      const before = stepRef.current;
      goPage(direction);
      if (stepRef.current === before) break;
    }
  }

  function toggleAccordion(n) {
    const item = document.getElementById(`it${n}`);
    if (!item) return;
    if (item.closest("#page4")) {
      showPreOnboardingDetails(n);
      return;
    }
    item.classList.toggle("is-open");
  }

  function restorePreOnboardingPanel() {
    const panel = document.getElementById("preonboardingDetailPanel");
    const activeBody = panel?.querySelector(".accordion-body");
    if (!panel || !activeBody) return;

    const owner = document.getElementById(activeBody.dataset.ownerItem || "");
    if (owner) owner.appendChild(activeBody);
    panel.classList.remove("active");
    panel.innerHTML = "";
  }

  function showPreOnboardingDetails(n) {
    const item = document.getElementById(`it${n}`);
    const panel = document.getElementById("preonboardingDetailPanel");
    if (!item || !panel) return;

    const isAlreadyOpen = item.classList.contains("is-open");
    restorePreOnboardingPanel();
    document.querySelectorAll("#page4 .checklist-item.is-open").forEach((openItem) => openItem.classList.remove("is-open"));

    if (isAlreadyOpen) return;

    const body = item.querySelector(".accordion-body");
    if (!body) return;

    body.dataset.ownerItem = item.id;
    item.classList.add("is-open");
    panel.appendChild(body);
    panel.classList.add("active");
  }

  function toggleDetails(id, btn) {
    document.getElementById(id)?.classList.toggle("is-open");
    btn?.classList.toggle("is-open");
  }

  function markStep(n) {
    const checkbox = document.getElementById(`c${n}`);
    const currentItem = document.getElementById(`it${n}`);
    if (!checkbox || !currentItem) return;

    const activeDetailOwner = document.querySelector("#preonboardingDetailPanel .accordion-body")?.dataset.ownerItem;
    const isActiveDetail = activeDetailOwner === currentItem.id;

    if (checkbox.checked) {
      currentItem.classList.add("completed");
      if (!isActiveDetail) currentItem.classList.remove("is-open");
    } else {
      currentItem.classList.remove("completed");
      currentItem.classList.toggle("is-open", isActiveDetail);
    }
    saveChecklistProgress();
    syncChromeForStep(stepRef.current);
  }

  function finalValidate() {
    markStep(6);
  }

  function getChecklistProgress() {
    return Array.from({ length: PRE_ONBOARDING_TASKS.length }, (_, index) => Boolean(document.getElementById(`c${index + 1}`)?.checked));
  }

  function saveChecklistProgress() {
    saveProgress({ checklist: getChecklistProgress() });
  }

  function restoreChecklistProgress(checklist = []) {
    restorePreOnboardingPanel();
    for (let i = 1; i <= PRE_ONBOARDING_TASKS.length; i += 1) {
      const item = document.getElementById(`it${i}`);
      const checkbox = document.getElementById(`c${i}`);
      if (checkbox) checkbox.checked = false;
      item?.classList.remove("completed", "is-open", "locked");
    }

    checklist.forEach((isChecked, index) => {
      const step = index + 1;
      const checkbox = document.getElementById(`c${step}`);
      if (!isChecked || !checkbox) return;
      checkbox.checked = true;
      markStep(step);
    });
    syncChromeForStep(stepRef.current);
  }

  function toggleFaq(element) {
    element?.parentElement?.classList.toggle("active");
  }

  function openLightbox(src, altText) {
    const overlay = document.getElementById("lightboxOverlay");
    const image = document.getElementById("lightboxImage");
    if (!overlay || !image) return;
    image.src = src;
    image.alt = altText || "Expanded preview";
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox(event) {
    if (event.target.id !== "lightboxOverlay" && !event.target.classList.contains("lightbox-close")) return;
    const overlay = document.getElementById("lightboxOverlay");
    const image = document.getElementById("lightboxImage");
    overlay?.classList.remove("active");
    if (image) image.src = "";
    document.body.style.overflow = "";
  }

  function closeEmailModalFromOverlay(event) {
    if (event.target.id !== "emailModalOverlay" && !event.target.classList.contains("email-modal-close")) return;
    closeEmailModal();
  }

  function closeScheduleModalFromOverlay(event) {
    if (event.target.id !== "scheduleModalOverlay" && !event.target.classList.contains("schedule-modal-close")) return;
    closeScheduleModal();
  }

  function openSysReqFaq(event) {
    event?.preventDefault?.();
    const sysReqItem = document.getElementById("faq-sys-req");
    if (!sysReqItem) return;
    sysReqItem.classList.add("active");
    sysReqItem.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function onBimTypeChange(val) {
    const typeEn = document.getElementById("bimTypeEn");
    const typeAr = document.getElementById("bimTypeAr");
    if (typeEn) typeEn.value = val;
    if (typeAr) typeAr.value = val;
    saveProgress({ bimType: val });
    updateBimLink();
  }

  function setBimGroup(val, btn, shouldPersist = true) {
    document.querySelectorAll(".bim-group-btn").forEach((button) => button.classList.remove("active"));
    btn?.classList.add("active");
    currentBimGroupRef.current = val;
    if (shouldPersist) saveProgress({ bimGroup: val });
    updateBimLink();
  }

  function updateBimLink() {
    const currentBimType = document.getElementById("bimTypeEn")?.value || "";
    const params = [];
    if (currentBimType) params.push(`type=${encodeURIComponent(currentBimType)}`);
    if (currentBimGroupRef.current) params.push(`group=${encodeURIComponent(currentBimGroupRef.current)}`);

    const url = `https://www.ideastatica.com/bim-integrations${params.length ? `?${params.join("&")}` : ""}`;
    const btn = document.getElementById("bimLinkBtn");
    if (btn) btn.href = url;
  }

  function restoreSavedProgress() {
    const saved = getSavedProgress();

    setLanguage(langRef.current, false);

    const emailInput = document.getElementById("userEmailInput");
    if (emailInput && saved.email) {
      emailInput.value = saved.email;
      setEmailStatus("saved");
    }

    if (Array.isArray(saved.checklist)) restoreChecklistProgress(saved.checklist);

    if (saved.bimType) onBimTypeChange(saved.bimType);
    if (typeof saved.bimGroup === "string") {
      const groupButton = document.querySelector(`.bim-group-btn[data-val="${saved.bimGroup}"]`);
      setBimGroup(saved.bimGroup, groupButton, false);
    }

    setPage(stepRef.current, { scroll: false, instant: true, persist: false, updateUrl: true });
  }

  function sendHeightToParent() {
    const height = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight,
      document.body.offsetHeight,
      document.documentElement.offsetHeight,
    );

    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "gsd-onboarding-height", height }, "*");
    }
  }

  useEffect(() => {
    document.body.classList.toggle("is-embed-mode", isEmbedModeRef.current);
    return () => document.body.classList.remove("is-embed-mode");
  }, []);

  useEffect(() => {
    const navHandlers = [];
    for (let i = 1; i <= 5; i += 1) {
      const nav = document.getElementById(`nav${i}`);
      if (!nav) continue;
      const handler = () => goToPage(i);
      nav.addEventListener("click", handler);
      navHandlers.push([nav, handler]);
    }

    const items = document.querySelectorAll(".reveal-on-scroll");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    items.forEach((item) => observer.observe(item));

    const cards = document.querySelectorAll(".testimonial-card");
    const dotsContainer = document.getElementById("dynamicDots");
    const loader = document.getElementById("testimonialLoader");
    let index = 0;
    let progress = 0;
    const duration = 6000;
    const intervalTime = 100;

    if (cards.length > 1 && dotsContainer) {
      const updateUI = (targetIndex) => {
        cards.forEach((card, idx) => card.classList.toggle("active", idx === targetIndex));
        document.querySelectorAll(".testimonial-dot").forEach((dot, idx) => dot.classList.toggle("active", idx === targetIndex));
      };

      cards.forEach((_, i) => {
        const dot = document.createElement("span");
        dot.className = "testimonial-dot";
        if (i === 0) dot.classList.add("active");
        dot.addEventListener("click", () => {
          index = i;
          progress = 0;
          updateUI(index);
        });
        dotsContainer.appendChild(dot);
      });

      testimonialIntervalRef.current = window.setInterval(() => {
        progress += (intervalTime / duration) * 100;
        if (progress >= 100) {
          progress = 0;
          index = (index + 1) % cards.length;
          updateUI(index);
        }
        if (loader) loader.style.width = `${progress}%`;
      }, intervalTime);
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeEmailModal();
        closeScheduleModal();
        const overlay = document.getElementById("lightboxOverlay");
        const image = document.getElementById("lightboxImage");
        overlay?.classList.remove("active");
        if (image) image.src = "";
        document.body.style.overflow = "";
      }
    };

    const mutationObserver = new MutationObserver(sendHeightToParent);
    mutationObserver.observe(document.body, { childList: true, subtree: true, attributes: true });
    window.addEventListener("resize", sendHeightToParent);
    window.addEventListener("load", sendHeightToParent);
    document.addEventListener("keydown", handleKeyDown);
    restoreSavedProgress();
    sendHeightToParent();

    return () => {
      navHandlers.forEach(([nav, handler]) => nav.removeEventListener("click", handler));
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("resize", sendHeightToParent);
      window.removeEventListener("load", sendHeightToParent);
      document.removeEventListener("keydown", handleKeyDown);
      if (testimonialIntervalRef.current) window.clearInterval(testimonialIntervalRef.current);
    };
  }, []);

  const sessionsByDate = ONBOARDING_SESSIONS.reduce((map, session) => {
    map.set(session.date, session);
    return map;
  }, new Map());
  const calendarDays = getMonthDays(calendarMonth);
  const monthLabelEn = formatMonthLabel(calendarMonth, "en");
  const monthLabelAr = formatMonthLabel(calendarMonth, "ar");
  const weekDays = [
    { en: "Sun", ar: "الأحد" },
    { en: "Mon", ar: "الاثنين" },
    { en: "Tue", ar: "الثلاثاء" },
    { en: "Wed", ar: "الأربعاء" },
    { en: "Thu", ar: "الخميس" },
    { en: "Fri", ar: "الجمعة" },
    { en: "Sat", ar: "السبت" },
  ];

  return (
    <>
      <div id="onboarding-app" className={`${langRef.current}-active${isEmbedModeRef.current ? " embed-mode" : ""}`} dir={langRef.current === "ar" ? "rtl" : "ltr"}>
      <header className="brand-header">
        <div className="brand-logo">
          <img src="/assets/idea.PNG" alt="IDEA StatiCa Authorised Reseller" />
        </div>
        <div className="partner-logo">
          <img src="/assets/gsd.PNG" alt="GSD IDEA" />
        </div>
      </header>
      <div className="lang-bar">
        <div className="lang-toggle" id="langToggle" dir="ltr" onClick={toggleLanguage}>
          <div className="lang-toggle-slider" id="langSlider"></div>
          <div className="lang-option active" id="optEn">English</div>
          <div className="lang-option" id="optAr">العربية</div>
        </div>
      </div>
      <div className="main-card">
        <nav className="nav-bar">
          <div className="nav-item active" id="nav1">
            <i className="ph ph-handshake"></i>
            <span className="lang-en">Overview</span>
            <span className="lang-ar">نظرة عامة</span>
          </div>
          <div className="nav-item" id="nav2">
            <i className="ph ph-users-three"></i>
            <span className="lang-en">Community</span>
            <span className="lang-ar">الشبكة</span>
          </div>
          <div className="nav-item" id="nav3">
            <i className="ph ph-stack"></i>
            <span className="lang-en">Licence</span>
            <span className="lang-ar">الترخيص</span>
          </div>
          <div className="nav-item" id="nav4">
            <i className="ph ph-list-checks"></i>
            <span className="lang-en">PRE ONBOARDING</span>
            <span className="lang-ar">التحضير</span>
          </div>
          <div className="nav-item" id="nav5">
            <i className="ph ph-rocket-launch"></i>
            <span className="lang-en">ONBOARDING</span>
            <span className="lang-ar">الانطلاق</span>
          </div>
        </nav>
        <main className="content-area">
          <div id="page1" className="page active">
            <div className="roadmap-eyebrow">
              <span style={{color: "#000"}}>
                <i className="ph-fill ph-handshake"></i>
                <span className="lang-en">Structured Onboarding</span>
                <span className="lang-ar">التأهيل المنظم</span>
              </span>
            </div>
            <h1 className="lang-en">
              <span style={{color: "var(--primary-color)"}}>Welcome to IDEA StatiCa Onboarding</span>
            </h1>
            <h1 className="lang-ar">مرحبًا بكم في رحلة نجاحكم</h1>
            <p className="lang-en">
              Thank you for choosing GSD IDEA as you IDEA StatiCa partner. This roadmap will guide you through 4 steps required to successfully implement IDEA StatiCa into your structural workflow. This can take 15 minutes.
            </p>
            <p className="lang-ar">
              شكرًا لاختياركم GSD IDEA كشريك لكم في IDEA StatiCa. سيرشدكم هذا المسار عبر 4 خطوات مطلوبة لتنفيذ البرنامج بنجاح في سير عملكم الإنشائي. قد يستغرق هذا 15 دقيقة.
            </p>
            <div className="overview-premium-layout">
              <section className="roadmap-shell">
                <div className="roadmap-header">
                  <div className="roadmap-eyebrow">
                    <i className="ph-fill ph-path"></i>
                    <span className="lang-en">your path to mastery</span>
                    <span className="lang-ar">التأهيل المنظم</span>
                  </div>
                  <h2 className="lang-en">Four steps to initiate your IDEA StatiCa journey</h2>
                  <h2 className="lang-ar">مساركم نحو الإتقان</h2>
                </div>
                <div className="roadmap-timeline">
                  <article className="roadmap-step reveal-on-scroll">
                    <div className="roadmap-card">
                      <div className="roadmap-card-top">
                        <div className="roadmap-badge">
                          <span className="lang-en">1. COMMUNITY</span>
                          <span className="lang-ar">الشبكة</span>
                        </div>
                      </div>
                      <p className="lang-en">You now have access to the IDEA StatiCa GCC LinkedIn community for regional insights and discussions.</p>
                      <p className="lang-ar">يمكنكم الآن الوصول إلى مجتمع IDEA StatiCa GCC على LinkedIn للحصول على رؤى ومناقشات إقليمية.</p>
                    </div>
                  </article>
                  <article className="roadmap-step reveal-on-scroll">
                    <div className="roadmap-card">
                      <div className="roadmap-card-top">
                        <div className="roadmap-badge">
                          <span className="lang-en">2. LICENCE</span>
                          <span className="lang-ar">بيئة العمل</span>
                        </div>
                      </div>
                      <p className="lang-en">Get access to your organization’s license pool and ensure the software is ready for use.</p>
                      <p className="lang-ar">احصل على حق الوصول إلى مجموعة تراخيص مؤسستك وتأكد من أن البرنامج جاهز للاستخدام.</p>
                    </div>
                  </article>
                  <article className="roadmap-step reveal-on-scroll">
                    <div className="roadmap-card">
                      <div className="roadmap-card-top">
                        <div className="roadmap-badge">
                          <span className="lang-en">3. PRE-ONBOARDING</span>
                          <span className="lang-ar">التنفيذ</span>
                        </div>
                      </div>
                      <p className="lang-en">Complete the technical readiness checklist before your onboarding session.</p>
                      <p className="lang-ar">أكمل قائمة التحقق من الجاهزية الفنية قبل جلسة الإعداد الخاصة بك.</p>
                    </div>
                  </article>
                  <article className="roadmap-step reveal-on-scroll">
                    <div className="roadmap-card">
                      <div className="roadmap-card-top">
                        <div className="roadmap-badge">
                          <span className="lang-en">4. ONBOARDING SESSION</span>
                          <span className="lang-ar">المراجعة النهائية</span>
                        </div>
                      </div>
                      <p className="lang-en">Book the next available onboarding session and obtain your completion certificate.</p>
                      <p className="lang-ar">احجز جلسة الإعداد التالية المتاحة واحصل على شهادة الإتمام الخاصة بك.</p>
                    </div>
                  </article>
                </div>
              </section>
              <section className="testimonials-shell testimonials-panel">
                <div className="testimonials-header">
                  <div className="testimonials-header-copy">
                    <h2 className="lang-en">How leaders describe the value</h2>
                    <h2 className="lang-ar">كيف يصف القادة الهندسيون القيمة</h2>
                  </div>
                </div>
                <div className="testimonials-grid">
                  <article className="testimonial-card active">
                    <div className="testimonial-top">
                      <div className="testimonial-quote-mark">“</div>
                    </div>
                    <p className="testimonial-quote lang-en" style={{fontStyle: "italic"}}>
                      We had to design each individual node due to the specific shape of the structure, with around 18 pipe members connecting at a single node joint in multiple directions. Meeting the 1-month deadline would not have been possible without IDEA StatiCa.
                    </p>
                    <p className="testimonial-quote lang-ar">
                      اضطررنا إلى تصميم كل عقدة على حدة بسبب الشكل الخاص للهيكل، مع توصيل حوالي 18 أنبوبًا في وصلة عقدة واحدة في اتجاهات متعددة. لم يكن الوفاء بالموعد النهائي البالغ شهرًا واحدًا ممكنًا بدون IDEA StatiCa.
                    </p>
                    <div className="testimonial-footer">
                      <div className="testimonial-meta">
                        <p className="testimonial-author lang-en">Vijayabharathi Renganathan</p>
                        <p className="testimonial-author lang-ar">فيجايا بهاراتي رينغاناثان</p>
                        <p className="testimonial-role lang-en">Structural Engineer</p>
                        <p className="testimonial-role lang-ar">مهندس إنشائي</p>
                        <p className="testimonial-company lang-en">Eversendai Engineering, UAE</p>
                        <p className="testimonial-company lang-ar">إيفرسنداي للهندسة، الإمارات</p>
                      </div>
                    </div>
                  </article>
                  <article className="testimonial-card">
                    <div className="testimonial-top">
                      <div className="testimonial-quote-mark">“</div>
                    </div>
                    <p className="testimonial-quote lang-en" style={{fontStyle: "italic"}}>
                      At one critical joint, 13 members converged into a single node, many with different angles. Each truss had different loads and requirements. Using IDEA StatiCa we were able to design it in a matter of hours.
                    </p>
                    <p className="testimonial-quote lang-ar">
                      في إحدى الوصلات الحرجة، التقى 13 عنصرًا في عقدة واحدة، والعديد منها بزوايا مختلفة. كان لكل دعامة أحمال ومتطلبات مختلفة. باستخدام IDEA StatiCa، تمكنا من تصميمها في غضون ساعات.
                    </p>
                    <div className="testimonial-footer">
                      <div className="testimonial-meta">
                        <p className="testimonial-author lang-en">Dr. Seham Ahmed El Saeed</p>
                        <p className="testimonial-author lang-ar">د. سهام أحمد السعيد</p>
                        <p className="testimonial-role lang-en">Product Technical Senior Manager</p>
                        <p className="testimonial-role lang-ar">مدير فني أول للمنتجات</p>
                        <p className="testimonial-company lang-en">Kirby Building Systems, United Arab Emirates</p>
                        <p className="testimonial-company lang-ar">كيربي لأنظمة البناء، الإمارات</p>
                      </div>
                    </div>
                  </article>
                </div>
                <div className="testimonial-dots" id="dynamicDots"></div>
                <div className="testimonial-progress-container">
                  <div className="testimonial-progress-bar" id="testimonialLoader"></div>
                </div>
              </section>
            </div>
          </div>
          <div id="page2" className="page">
            <h1 className="lang-en">Join Our Community</h1>
            <h1 className="lang-ar">انضم إلى مجتمعنا</h1>
            <p className="lang-en">
              You now have access to the IDEA StatiCa Gulf User Group, a regional Community of structural engineers using IDEA StatiCa across the Middle East.
            </p>
            <p className="lang-ar">
              أصبح لديكم الآن إمكانية الوصول إلى مجموعة مستخدمي IDEA StatiCa Gulf، وهي شبكة إقليمية من المهندسين الإنشائيين الذين يستخدمون IDEA StatiCa في أنحاء الشرق الأوسط.
            </p>
            <div className="community-layout">
              <aside className="linkedin-embed-stats" aria-label="Community benefits">
                <div className="linkedin-stat-item">
                  <i className="ph ph-presentation-chart"></i>
                  <span className="lang-en">Regional Technical Webinars</span>
                  <span className="lang-ar">ندوات فنية إقليمية</span>
                </div>
                <div className="linkedin-stat-item">
                  <i className="ph ph-lightbulb"></i>
                  <span className="lang-en">Tips &amp; Design Insights</span>
                  <span className="lang-ar">نصائح ورؤى تصميمية</span>
                </div>
                <div className="linkedin-stat-item">
                  <i className="ph ph-graduation-cap"></i>
                  <span className="lang-en">Educational Sessions Updates</span>
                  <span className="lang-ar">تحديثات الجلسات التعليمية</span>
                </div>
                <div className="linkedin-stat-item">
                  <i className="ph ph-chat-circle-text"></i>
                  <span className="lang-en">AMA Sessions</span>
                  <span className="lang-ar">جلسات AMA</span>
                </div>
              </aside>
              <div className="linkedin-embed-card">
                <div className="linkedin-embed-banner">
                  <img src="/assets/licover.jpeg" alt="IDEA StatiCa Gulf banner" className="linkedin-banner-image" />
                </div>
                <div className="linkedin-embed-body">
                  <div className="linkedin-embed-logo-wrap">
                    <div className="linkedin-embed-logo">
                      <img src="/assets/lidp.jpeg" alt="IDEA StatiCa Gulf group logo" />
                    </div>
                  </div>
                  <div className="linkedin-embed-meta">
                    <div className="linkedin-embed-platform">
                      <i className="ph-fill ph-linkedin-logo"></i>
                      <span className="lang-en">LinkedIn Group</span>
                      <span className="lang-ar">مجموعة LinkedIn</span>
                    </div>
                    <h3 className="linkedin-embed-title lang-en">IDEA StatiCa Gulf - User Group</h3>
                    <h3 className="linkedin-embed-title lang-ar">مجموعة مستخدمي IDEA StatiCa Gulf</h3>
                    <p className="linkedin-embed-subtitle">
                      <span className="lang-en">Private group • Regional structural engineering Community</span>
                      <span className="lang-ar">مجموعة خاصة • شبكة إقليمية للهندسة الإنشائية</span>
                    </p>
                  </div>
                  <div className="linkedin-embed-footer">
                    <a href="https://www.linkedin.com/groups/14652083/" target="_blank" className="linkedin-open-btn">
                      <i className="ph-fill ph-linkedin-logo"></i>
                      <span className="lang-en">Request Access on LinkedIn</span>
                      <span className="lang-ar">طلب الانضمام عبر LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div id="page3" className="page">
            <h1 className="lang-en">License Setup</h1>
            <h1 className="lang-ar">إدارة التراخيص</h1>
            <p className="lang-en" style={{fontSize: "1.1rem", color: "var(--text-muted)", marginBottom: "32px"}}>
              Follow these protocols to manage your license pool, assign seats, and activate commercial access.
            </p>
            <p className="lang-ar" style={{fontSize: "1.1rem", color: "var(--text-muted)", marginBottom: "32px"}}>
              اتبع هذه البروتوكولات لإدارة مجموعة التراخيص الخاصة بك، وتخصيص المقاعد، وتفعيل الوصول التجاري.
            </p>
            <div className="protocol-section">
              <div className="protocol-item">
                <div className="protocol-img-placeholder" onClick={() => openLightbox("/assets/step1.jpeg", "Admin Portal Login screenshot")}>
                  <img src="/assets/step1.jpeg" alt="Admin Portal Login screenshot" />
                  <span className="protocol-img-hint lang-en">
                    <i className="ph ph-magnifying-glass-plus"></i>
                  </span>
                  <span className="protocol-img-hint lang-ar">
                    <i className="ph ph-magnifying-glass-plus"></i>
                  </span>
                </div>
                <div className="protocol-content">
                  <span className="protocol-eyebrow lang-en">STEP 01</span>
                  <span className="protocol-eyebrow lang-ar">الخطوة 01</span>
                  <h3 className="protocol-title lang-en">Admin Portal Login</h3>
                  <h3 className="protocol-title lang-ar">تسجيل الدخول لبوابة المسؤول</h3>
                  <p className="protocol-desc lang-en">Each license pool has a designated administrator. The email address of the administrator for your license pool is included in this email. Please check the email to identify your admin. The administrator must sign in to the User Portal to add users to the license pool.</p>
                  <p className="protocol-desc lang-ar">تحتوي كل مجموعة تراخيص على مسؤول معين. تم تضمين عنوان البريد الإلكتروني للمسؤول في هذا البريد. يرجى التحقق من البريد لتحديد المسؤول الخاص بك. يجب على المسؤول تسجيل الدخول إلى بوابة المستخدم لإضافة مستخدمين إلى مجموعة التراخيص.</p>
                  <ul className="protocol-points lang-en">
                    <li>Each license pool has one designated administrator.</li>
                    <li>
                      The administrator email address is already included in the
                      <a href="mailto:support@gsdidea.ae" className="inline-link" title="Can't find it? Drop a mail to support@gsdidea.ae">
                        email you received
                      </a>
                      .
                    </li>
                    <li>Identify that admin, then have them sign in to the User Portal.</li>
                  </ul>
                  <p className="protocol-note lang-en">
                    <strong>Note:</strong>
                    Only the assigned administrator can start adding users to the license pool.
                  </p>
                  <ul className="protocol-points lang-ar">
                    <li>لكل مجموعة تراخيص مسؤول معيّن.</li>
                    <li>تم تضمين البريد الإلكتروني الخاص بالمسؤول في الرسالة التي استلمتها.</li>
                    <li>حدّد المسؤول أولاً، ثم اطلب منه تسجيل الدخول إلى بوابة المستخدم.</li>
                  </ul>
                  <p className="protocol-note lang-ar">
                    <strong>ملاحظة:</strong>
                    يصبح المستخدم جزءًا من المجموعة التجارية ويمكنه الوصول إلى سير العمل المرخّص.
                  </p>
                </div>
              </div>
              <div className="protocol-item">
                <div className="protocol-img-placeholder" onClick={() => openLightbox("/assets/step2.jpeg", "User Creation in License Pool screenshot")}>
                  <img src="/assets/step2.jpeg" alt="User Creation in License Pool screenshot" />
                  <span className="protocol-img-hint lang-en">
                    <i className="ph ph-magnifying-glass-plus"></i>
                  </span>
                  <span className="protocol-img-hint lang-ar">
                    <i className="ph ph-magnifying-glass-plus"></i>
                  </span>
                </div>
                <div className="protocol-content">
                  <span className="protocol-eyebrow lang-en">STEP 02</span>
                  <span className="protocol-eyebrow lang-ar">الخطوة 02</span>
                  <h3 className="protocol-title lang-en">User Creation in License Pool</h3>
                  <h3 className="protocol-title lang-ar">إنشاء مستخدم في مجموعة التراخيص</h3>
                  <p className="protocol-desc lang-en">Under the License Users tab, the administrator must select Create New User. This initiates the process of adding a user to the commercial license pool.</p>
                  <p className="protocol-desc lang-ar">ضمن علامة التبويب "مستخدمي الترخيص" (License Users)، يجب على المسؤول تحديد "إنشاء مستخدم جديد" (Create New User). يؤدي هذا إلى بدء عملية إضافة مستخدم إلى مجموعة التراخيص التجارية.</p>
                  <ul className="protocol-points lang-en">
                    <li>
                      Go to the
                      <strong>License Users</strong>
                      tab inside the portal.
                    </li>
                    <li>
                      Select
                      <strong>Create New User</strong>
                      .
                    </li>
                    <li>This starts the process of adding the user to the commercial license pool.</li>
                  </ul>
                  <p className="protocol-note lang-en">
                    <strong>Note:</strong>
                    Use the user’s correct official email ID to avoid access issues later.
                  </p>
                  <ul className="protocol-points lang-ar">
                    <li>
                      انتقل إلى علامة التبويب
                      <strong>License Users</strong>
                      داخل البوابة.
                    </li>
                    <li>
                      اختر
                      <strong>Create New User</strong>
                      .
                    </li>
                    <li>يبدأ هذا عملية إضافة المستخدم إلى مجموعة التراخيص التجارية.</li>
                  </ul>
                  <p className="protocol-note lang-ar">
                    <strong>ملاحظة:</strong>
                    استخدم البريد الإلكتروني الرسمي الصحيح للمستخدم لتجنب مشاكل الوصول لاحقًا.
                  </p>
                </div>
              </div>
              <div className="protocol-item">
                <div className="protocol-img-placeholder" onClick={() => openLightbox("/assets/step3.jpeg", "User Migration and License Activation screenshot")}>
                  <img src="/assets/step3.jpeg" alt="User Migration and License Activation screenshot" />
                  <span className="protocol-img-hint lang-en">
                    <i className="ph ph-magnifying-glass-plus"></i>
                  </span>
                  <span className="protocol-img-hint lang-ar">
                    <i className="ph ph-magnifying-glass-plus"></i>
                  </span>
                </div>
                <div className="protocol-content">
                  <span className="protocol-eyebrow lang-en">STEP 03</span>
                  <span className="protocol-eyebrow lang-ar">الخطوة 03</span>
                  <h3 className="protocol-title lang-en">User Migration &amp; License Activation</h3>
                  <h3 className="protocol-title lang-ar">ترحيل المستخدم وتفعيل الترخيص</h3>
                  <p className="protocol-desc lang-en">If you are an existing or trial user, the administrator can select the Migrate User option to transfer your trial license to the commercial license. Once the administrator saves your username, you will be fully integrated into the commercial license pool. After the migration or creation of a new user, you may log in again to start using your commercial license.</p>
                  <p className="protocol-desc lang-ar">إذا كنت مستخدمًا حاليًا أو في فترة تجريبية، يمكن للمسؤول تحديد خيار "ترحيل المستخدم" (Migrate User) لنقل ترخيصك التجريبي إلى الترخيص التجاري. بمجرد أن يحفظ المسؤول اسم المستخدم الخاص بك، سيتم دمجك بالكامل في مجموعة التراخيص التجارية. بعد الترحيل أو إنشاء مستخدم جديد، يمكنك تسجيل الدخول مرة أخرى لبدء استخدام ترخيصك التجاري.</p>
                  <ul className="protocol-points lang-en">
                    <li>
                      If the user already exists or is on trial, select
                      <strong>Migrate User</strong>
                      .
                    </li>
                    <li>Save the username to move that user into the commercial license pool.</li>
                    <li>After migration or new-user creation, log in again to start using the commercial license.</li>
                  </ul>
                  <p className="protocol-note lang-en">
                    <strong>Note:</strong>
                    The user becomes part of the commercial pool and can access licensed workflows.
                  </p>
                  <ul className="protocol-points lang-ar">
                    <li>
                      إذا كان المستخدم موجودًا بالفعل أو يستخدم نسخة تجريبية، اختر
                      <strong>Migrate User</strong>
                      .
                    </li>
                    <li>احفظ اسم المستخدم لنقله إلى مجموعة التراخيص التجارية.</li>
                    <li>بعد الترحيل أو إنشاء المستخدم، سجّل الدخول مرة أخرى لبدء استخدام الترخيص التجاري.</li>
                  </ul>
                  <p className="protocol-note lang-ar">
                    <strong>النتيجة:</strong>
                    يصبح المستخدم جزءًا من المجموعة التجارية ويمكنه الوصول إلى سير العمل المرخّص.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div id="page4" className="page">
            <style>{`
              #page4 .preonboarding-intro {
                display: grid;
                grid-template-columns: minmax(0, 1.1fr) minmax(280px, 0.9fr);
                gap: 28px;
                align-items: stretch;
                margin-bottom: 28px;
              }
              #page4 .preonboarding-copy {
                border: 1px solid var(--border-color);
                background: #fff;
                padding: 28px;
              }
              #page4 .preonboarding-copy h1 { margin-bottom: 12px; }
              #page4 .preonboarding-copy p {
                color: var(--text-muted);
                font-size: 1.05rem;
                line-height: 1.65;
                margin: 0;
                max-width: 760px;
              }
              #page4 .setup-status {
                border: 1px solid var(--border-color);
                background: #f8fafc;
                padding: 28px;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                gap: 18px;
              }
              #page4 .setup-status strong {
                display: block;
                color: var(--secondary-color);
                font-size: 1.1rem;
                margin-bottom: 6px;
              }
              #page4 .setup-status span {
                color: var(--text-muted);
                font-size: 0.95rem;
                line-height: 1.5;
              }
              #page4 .setup-status-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                border: 1px solid var(--border-color);
                background: #fff;
              }
              #page4 .setup-status-cell {
                padding: 14px;
                border-right: 1px solid var(--border-color);
              }
              #page4 .setup-status-cell:last-child { border-right: 0; }
              #page4 .setup-status-cell b {
                display: block;
                color: var(--primary-color);
                font-family: var(--font-display);
                font-size: 2rem;
                line-height: 1;
                letter-spacing: 0;
              }
              #page4 .setup-status-cell small {
                color: var(--text-muted);
                font-size: 0.78rem;
                font-weight: 700;
                text-transform: uppercase;
              }
              #page4 .preonboarding-checklist-grid {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                border: 1px solid var(--border-color);
                margin-bottom: 24px;
                background: #fff;
              }
              #page4 .checklist-item {
                display: grid;
                grid-template-columns: 1fr;
                margin: 0;
                border-width: 0 1px 1px 0;
                min-width: 0;
              }
              #page4 .checklist-item:nth-child(3n) { border-right: 0; }
              #page4 .checklist-item:nth-last-child(-n+3) { border-bottom: 0; }
              #page4 .checklist-item.locked {
                opacity: 1;
                background: var(--bg-card);
                border-color: var(--border-color);
              }
              #page4 .checklist-header {
                min-height: 190px;
                position: relative;
                padding: 26px 86px 28px 26px;
                align-items: flex-start;
                border: 0;
                transition: background 0.2s ease;
              }
              #page4 .checklist-header:hover {
                background: #fff8f4;
              }
              #page4 .checklist-header-left {
                min-width: 0;
                flex: 1;
                display: block;
              }
              #page4 .setup-task-icon {
                display: block;
                color: var(--primary-color);
                font-size: 1.55rem;
                line-height: 1;
                margin-bottom: 22px;
              }
              #page4 .setup-task-index {
                position: absolute;
                right: 26px;
                top: 26px;
                color: var(--text-muted);
                font-size: 0.82rem;
                font-weight: 800;
                letter-spacing: 0.04em;
              }
              #page4 .check-box {
                position: absolute;
                right: 26px;
                bottom: 26px;
                transform: none;
                background: #fff;
                width: 30px;
                height: 30px;
                border-radius: 0;
                border: 2px solid var(--border-color);
                box-shadow: 0 1px 0 rgba(15, 23, 42, 0.04);
              }
              #page4 .check-box:active { transform: scale(0.9); }
              #page4 .check-box:hover {
                border-color: var(--success-color);
                background: #f8fff9;
              }
              #page4 .check-box:checked {
                transform: scale(1);
                background-color: var(--success-color);
                border-color: var(--success-color);
              }
              #page4 .check-box:checked::after {
                left: 9px;
                top: 4px;
                width: 7px;
                height: 14px;
                border-color: #fff;
                border-width: 0 3px 3px 0;
              }
              #page4 .check-box:focus-visible {
                outline: 3px solid rgba(22, 163, 74, 0.2);
                outline-offset: 3px;
              }
              #page4 .accordion-chevron {
                position: absolute;
                right: 66px;
                bottom: 28px;
                top: auto;
                transform: none;
              }
              #page4 .checklist-item.is-open .accordion-chevron {
                transform: rotate(180deg);
              }
              #page4 .item-title {
                display: flex;
                align-items: center;
                gap: 10px;
                flex-wrap: wrap;
                padding-right: 0;
              }
              #page4 .item-title > span {
                color: var(--secondary-color);
                font-size: 1.12rem;
                line-height: 1.3;
                font-weight: 800;
              }
              #page4 .item-title::after {
                content: "Optional guide";
                color: var(--text-muted);
                background: #f1f5f9;
                border: 1px solid var(--border-color);
                padding: 3px 8px;
                font-size: 0.72rem;
                font-weight: 800;
                text-transform: uppercase;
              }
              .ar-active #page4 .item-title::after { content: "دليل اختياري"; }
              #page4 .checklist-item.is-open:not(.completed) {
                box-shadow: none;
                border-color: var(--primary-color);
                background: #fff8f4;
              }
              #page4 .checklist-item.is-open .checklist-header {
                min-height: 190px;
                border-bottom: 0;
              }
              #page4 .checklist-item.completed {
                border-color: rgba(22, 163, 74, 0.35);
                background: #f8fff9;
              }
              #page4 .accordion-body {
                background: #fff;
                border-top: 0;
              }
              #page4 .preonboarding-detail-panel {
                display: none;
                border: 1px solid var(--border-color);
                border-top: 4px solid var(--primary-color);
                background: #fff;
                margin-top: 24px;
              }
              #page4 .preonboarding-detail-panel.active {
                display: block;
              }
              #page4 .preonboarding-detail-panel .accordion-body {
                display: block !important;
                padding: 26px;
                border-top: 0;
                animation: slideDownFade 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
              }
              #page4 .download-box {
                box-shadow: none;
                border: 1px solid var(--border-color);
              }
              @media (max-width: 980px) {
                #page4 .preonboarding-intro { grid-template-columns: 1fr; }
                #page4 .preonboarding-checklist-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
                #page4 .checklist-item:nth-child(3n) { border-right: 1px solid var(--border-color); }
                #page4 .checklist-item:nth-child(2n) { border-right: 0; }
                #page4 .checklist-item:nth-last-child(-n+3) { border-bottom: 1px solid var(--border-color); }
                #page4 .checklist-item:nth-last-child(-n+2) { border-bottom: 0; }
              }
              @media (max-width: 640px) {
                #page4 .preonboarding-copy,
                #page4 .setup-status { padding: 20px; }
                #page4 .preonboarding-checklist-grid { grid-template-columns: 1fr; }
                #page4 .checklist-item,
                #page4 .checklist-item:nth-child(2n),
                #page4 .checklist-item:nth-child(3n) {
                  border-right: 0;
                  border-bottom: 1px solid var(--border-color);
                }
                #page4 .checklist-item:last-child { border-bottom: 0; }
                #page4 .setup-status-grid { grid-template-columns: 1fr; }
                #page4 .setup-status-cell {
                  border-right: 0;
                  border-bottom: 1px solid var(--border-color);
                }
                #page4 .setup-status-cell:last-child { border-bottom: 0; }
                #page4 .checklist-header {
                  min-height: 154px;
                  padding: 22px 78px 24px 22px;
                }
                #page4 .check-box {
                  right: 22px;
                  bottom: 22px;
                }
                #page4 .accordion-chevron {
                  right: 60px;
                  bottom: 24px;
                }
                #page4 .setup-task-index {
                  right: 22px;
                  top: 22px;
                }
              }
            `}</style>
            <div className="preonboarding-intro">
              <div className="preonboarding-copy">
                <h1 className="lang-en">Pre-Onboarding Setup</h1>
                <h1 className="lang-ar">تجهيز ما قبل التدريب</h1>
                <p className="lang-en">
                  Complete this like a normal account setup checklist. Open any item you need, use the action link, then tick it when done. Nothing is hidden or locked.
                </p>
                <p className="lang-ar">
                  أكمل هذه الصفحة كقائمة تجهيز عادية للحساب. افتح أي بند تحتاجه، استخدم رابط الإجراء، ثم حدده عند الانتهاء. لا توجد خطوات مخفية أو مقفلة.
                </p>
              </div>
              <div className="setup-status">
                <div>
                  <strong className="lang-en">Before the live session</strong>
                  <strong className="lang-ar">قبل الجلسة المباشرة</strong>
                  <span className="lang-en">The aim is simply to make sure the software, license and reference links are ready before onboarding.</span>
                  <span className="lang-ar">الهدف هو التأكد فقط من جاهزية البرنامج والترخيص وروابط المراجع قبل التدريب.</span>
                </div>
                <div className="setup-status-grid">
                  <div className="setup-status-cell">
                    <b>6</b>
                    <small className="lang-en">Items</small>
                    <small className="lang-ar">بنود</small>
                  </div>
                  <div className="setup-status-cell">
                    <b>15</b>
                    <small className="lang-en">Minutes</small>
                    <small className="lang-ar">دقيقة</small>
                  </div>
                  <div className="setup-status-cell">
                    <b>1</b>
                    <small className="lang-en">Session ready</small>
                    <small className="lang-ar">جاهز للجلسة</small>
                  </div>
                </div>
              </div>
            </div>
            <div className="preonboarding-checklist-grid">
            <div className="checklist-item" id="it1">
              <div className="checklist-header" onClick={() => toggleAccordion(1)}>
                <div className="checklist-header-left">
                  <i className="ph ph-download-simple setup-task-icon"></i>
                  <span className="setup-task-index">01</span>
                  <input type="checkbox" className="check-box" id="c1" onClick={(event) => event.stopPropagation()} onChange={() => markStep(1)} />
                  <span className="item-title">
                    <span className="lang-en">Install IDEA StatiCa</span>
                    <span className="lang-ar">تثبيت IDEA StatiCa</span>
                  </span>
                </div>
                <i className="ph ph-caret-down accordion-chevron"></i>
              </div>
              <div className="accordion-body">
                <div className="quick-flow lang-en">
                  <span className="quick-flow-label">Quick Setup:</span>
                  <span className="quick-flow-step">Download Installer</span>
                  <i className="ph ph-caret-right quick-flow-sep"></i>
                  <span className="quick-flow-step">Run Executable</span>
                  <i className="ph ph-caret-right quick-flow-sep"></i>
                  <span className="quick-flow-step">Launch IDEA StatiCa</span>
                </div>
                <div className="quick-flow lang-ar">
                  <span className="quick-flow-label">إعداد سريع:</span>
                  <span className="quick-flow-step">تحميل المثبت</span>
                  <i className="ph ph-caret-left quick-flow-sep"></i>
                  <span className="quick-flow-step">تشغيل الملف</span>
                  <i className="ph ph-caret-left quick-flow-sep"></i>
                  <span className="quick-flow-step">تشغيل البرنامج</span>
                </div>
                <div className="download-box">
                  <h3 className="lang-en">IDEA STATICA</h3>
                  <h3 className="lang-ar">IDEA STATICA</h3>
                  <span className="release-date lang-en">~710 MB FILE • 30-SEC DOWNLOAD • 1-MIN INSTALLATION</span>
                  <span className="release-date lang-ar">ملف ~710 ميجابايت • تنزيل 30 ثانية • تثبيت 1 دقيقة</span>
                  <p className="lang-en">Automatically detects your FEA/CAD software and activates relevant BIM links to streamline your workflow.</p>
                  <p className="lang-ar">يكتشف تلقائياً برنامج FEA/CAD الخاص بك ويفعل روابط BIM المناسبة لتبسيط سير عملك.</p>
                  <a href="https://www.ideastatica.com/product-downloads" target="_blank" className="download-btn">
                    <span className="lang-en">DOWNLOAD THE LATEST VERSION</span>
                    <span className="lang-ar">تحميل أحدث إصدار</span>
                    <i className="ph ph-arrow-right arrow-icon"></i>
                  </a>
                </div>
                <div className="details-wrapper">
                  <button className="details-toggle" onClick={(event) => toggleDetails('det1', event.currentTarget)}>
                    <i className="ph ph-caret-down"></i>
                    <span className="lang-en">View Detailed Instructions</span>
                    <span className="lang-ar">عرض التعليمات المفصلة</span>
                  </button>
                  <div className="details-content" id="det1">
                    <div className="detail-cards-grid lang-en" style={{marginBottom: "32px"}}>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 1</span>
                        <p>Go to the official IDEA StatiCa download page.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 2</span>
                        <p>
                          Download the latest available version of the software
                          <a href="https://www.ideastatica.com/product-downloads" target="_blank" style={{color: "var(--linkedin-blue)", textDecoration: "none", fontWeight: "600"}}>(Direct Link)</a>
                          .
                        </p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 3</span>
                        <p>Open the installer file once the download is complete.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 4</span>
                        <p>Follow the on-screen installation instructions.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 5</span>
                        <p>After installation, launch the software to confirm it is working correctly.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 6</span>
                        <p>
                          Check that your workstation meets the
                          <a href="javascript:void(0);" onClick={openSysReqFaq} style={{color: "var(--linkedin-blue)", textDecoration: "underline", fontWeight: "600"}}>recommended hardware requirements</a>
                          to ensure smooth and optimal performance.
                        </p>
                      </div>
                    </div>
                    <div className="detail-cards-grid lang-ar" style={{marginBottom: "32px"}}>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 1</span>
                        <p>اذهب إلى صفحة التحميل الرسمية لبرنامج IDEA StatiCa.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 2</span>
                        <p>
                          قم بتحميل أحدث إصدار متوفر من البرنامج
                          <a href="https://www.ideastatica.com/product-downloads" target="_blank" style={{color: "var(--linkedin-blue)", textDecoration: "none", fontWeight: "600"}}>(رابط مباشر)</a>
                          .
                        </p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 3</span>
                        <p>افتح ملف التثبيت بمجرد اكتمال التحميل.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 4</span>
                        <p>اتبع تعليمات التثبيت التي تظهر على الشاشة.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 5</span>
                        <p>بعد التثبيت، قم بتشغيل البرنامج للتأكد من أنه يعمل بشكل صحيح.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 6</span>
                        <p>
                          تحقق من أن جهازك يلبي
                          <a href="javascript:void(0);" onClick={openSysReqFaq} style={{color: "var(--linkedin-blue)", textDecoration: "underline", fontWeight: "600"}}>متطلبات الأجهزة الموصى بها</a>
                          لضمان أداء سلس ومثالي.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="checklist-item" id="it2">
              <div className="checklist-header" onClick={() => toggleAccordion(2)}>
                <div className="checklist-header-left">
                  <i className="ph ph-lock-key setup-task-icon"></i>
                  <span className="setup-task-index">02</span>
                  <input type="checkbox" className="check-box" id="c2" onClick={(event) => event.stopPropagation()} onChange={() => markStep(2)} />
                  <span className="item-title">
                    <span className="lang-en">Reserve your products</span>
                    <span className="lang-ar">حجز المنتجات</span>
                  </span>
                </div>
                <i className="ph ph-caret-down accordion-chevron"></i>
              </div>
              <div className="accordion-body">
                <div className="quick-flow lang-en">
                  <span className="quick-flow-label">Quick Setup:</span>
                  <span className="quick-flow-step">Open App</span>
                  <i className="ph ph-caret-right quick-flow-sep"></i>
                  <span className="quick-flow-step">License Setup</span>
                  <i className="ph ph-caret-right quick-flow-sep"></i>
                  <span className="quick-flow-step">Reserve Products</span>
                </div>
                <div className="quick-flow lang-ar">
                  <span className="quick-flow-label">إعداد سريع:</span>
                  <span className="quick-flow-step">فتح التطبيق</span>
                  <i className="ph ph-caret-left quick-flow-sep"></i>
                  <span className="quick-flow-step">إعداد الترخيص</span>
                  <i className="ph ph-caret-left quick-flow-sep"></i>
                  <span className="quick-flow-step">حجز المنتجات</span>
                </div>
                <div className="download-box">
                  <h3 className="lang-en">PRODUCT SELECTION</h3>
                  <h3 className="lang-ar">تحديد المنتجات</h3>
                  <span className="release-date lang-en">SHARED POOL • STEEL &amp; CONCRETE • OFFLINE CAPABLE</span>
                  <span className="release-date lang-ar">مجموعة مشتركة • صلب وخرسانة • إمكانية العمل دون اتصال</span>
                  <p className="lang-en">How to choose which IDEA StatiCa products (e.g., Steel or Concrete) you want to reserve from the shared company license pool so that other products remain available for other users.</p>
                  <p className="lang-ar">كيفية اختيار منتجات IDEA StatiCa (مثل Steel أو Concrete) التي ترغب في حجزها من مجموعة تراخيص الشركة المشتركة بحيث تظل المنتجات الأخرى متاحة للمستخدمين الآخرين.</p>
                  <a href="https://www.ideastatica.com/support-center/how-to-set-which-products-i-take-from-the-license-pool" target="_blank" className="download-btn">
                    <span className="lang-en">READ FULL GUIDE</span>
                    <span className="lang-ar">قراءة الدليل الكامل</span>
                    <i className="ph ph-arrow-right arrow-icon"></i>
                  </a>
                </div>
                <div className="details-wrapper">
                  <button className="details-toggle" onClick={(event) => toggleDetails('det2', event.currentTarget)}>
                    <i className="ph ph-caret-down"></i>
                    <span className="lang-en">View Detailed Instructions</span>
                    <span className="lang-ar">عرض التعليمات المفصلة</span>
                  </button>
                  <div className="details-content" id="det2">
                    <div className="detail-cards-grid lang-en">
                      <div className="detail-card">
                        <span className="detail-card-step">Step 1</span>
                        <p>Open IDEA StatiCa.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 2</span>
                        <p>
                          Click the
                          <strong>License Setup</strong>
                          (lock icon) in the application.
                        </p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 3</span>
                        <p>In the License configuration window, view the list of available products.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 4</span>
                        <p>Select the products you want to use from the license pool.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 5</span>
                        <p>
                          Click
                          <strong>Reserve products</strong>
                          to assign them to your computer.
                        </p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step" style={{background: "rgba(10, 102, 194, 0.1)", color: "var(--linkedin-blue)"}}>Optional</span>
                        <p>
                          Enable
                          <em>Keep products reserved</em>
                          if you want to keep the license for offline work.
                        </p>
                      </div>
                    </div>
                    <div className="detail-cards-grid lang-ar">
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 1</span>
                        <p>افتح برنامج IDEA StatiCa.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 2</span>
                        <p>
                          انقر على
                          <strong>إعداد الترخيص</strong>
                          (أيقونة القفل) في التطبيق.
                        </p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 3</span>
                        <p>في نافذة تكوين الترخيص، اعرض قائمة المنتجات المتاحة.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 4</span>
                        <p>حدد المنتجات التي ترغب في استخدامها من مجموعة التراخيص.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 5</span>
                        <p>
                          انقر على
                          <strong>حجز المنتجات</strong>
                          (Reserve products) لتعيينها لجهاز الكمبيوتر الخاص بك.
                        </p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step" style={{background: "rgba(10, 102, 194, 0.1)", color: "var(--linkedin-blue)"}}>اختياري</span>
                        <p>
                          قم بتمكين
                          <em>الاحتفاظ بالمنتجات محجوزة</em>
                          (Keep products reserved) إذا كنت ترغب في الاحتفاظ بالترخيص للعمل دون اتصال بالإنترنت.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="checklist-item" id="it3">
              <div className="checklist-header" onClick={() => toggleAccordion(3)}>
                <div className="checklist-header-left">
                  <i className="ph ph-plugs-connected setup-task-icon"></i>
                  <span className="setup-task-index">03</span>
                  <input type="checkbox" className="check-box" id="c3" onClick={(event) => event.stopPropagation()} onChange={() => markStep(3)} />
                  <span className="item-title">
                    <span className="lang-en">Check your BIM integration</span>
                    <span className="lang-ar">التحقق من تكامل BIM</span>
                  </span>
                </div>
                <i className="ph ph-caret-down accordion-chevron"></i>
              </div>
              <div className="accordion-body">
                <div className="quick-flow lang-en">
                  <span className="quick-flow-label">Quick Setup:</span>
                  <span className="quick-flow-step">Open Integrations</span>
                  <i className="ph ph-caret-right quick-flow-sep"></i>
                  <span className="quick-flow-step">Select App</span>
                  <i className="ph ph-caret-right quick-flow-sep"></i>
                  <span className="quick-flow-step">Follow Video Guide</span>
                </div>
                <div className="quick-flow lang-ar">
                  <span className="quick-flow-label">إعداد سريع:</span>
                  <span className="quick-flow-step">فتح التكاملات</span>
                  <i className="ph ph-caret-left quick-flow-sep"></i>
                  <span className="quick-flow-step">تحديد التطبيق</span>
                  <i className="ph ph-caret-left quick-flow-sep"></i>
                  <span className="quick-flow-step">اتباع الدليل المرئي</span>
                </div>
                <div className="download-box">
                  <h3 className="lang-en">BIM INTEGRATIONS</h3>
                  <h3 className="lang-ar">تكاملات BIM</h3>
                  <span className="release-date lang-en">FEA &amp; CAD • STEEL &amp; CONCRETE • CHECKBOT</span>
                  <span className="release-date lang-ar">FEA و CAD • صلب وخرسانة • CHECKBOT</span>
                  <p className="lang-en" style={{marginBottom: "0"}}>Explore all compatible FEA and CAD software integrations. Filter by application or type, and access dedicated installation videos for your specific software.</p>
                  <p className="lang-ar">استكشف جميع تكاملات برامج FEA و CAD المتوافقة. قم بالتصفية حسب التطبيق أو النوع، واحصل على مقاطع فيديو مخصصة لتثبيت برنامجك.</p>
                  <div className="bim-filter-container" style={{marginBottom: "24px"}}>
                    <div style={{flexShrink: "0"}}>
                      <select id="bimTypeEn" className="bim-select lang-en" onChange={(event) => onBimTypeChange(event.target.value)}>
                        <option value="">-- Select software type --</option>
                        <option value="fea">FEA software</option>
                        <option value="cad">CAD software</option>
                      </select>
                      <select id="bimTypeAr" className="bim-select lang-ar" onChange={(event) => onBimTypeChange(event.target.value)}>
                        <option value="">-- حدد نوع البرنامج --</option>
                        <option value="fea">برنامج FEA</option>
                        <option value="cad">برنامج CAD</option>
                      </select>
                    </div>
                    <div className="bim-group-toggle">
                      <div className="bim-group-btn active" data-val="" onClick={(event) => setBimGroup('', event.currentTarget)}>
                        <span className="lang-en">ALL</span>
                        <span className="lang-ar">الكل</span>
                      </div>
                      <div className="bim-group-btn" data-val="steel" onClick={(event) => setBimGroup('steel', event.currentTarget)}>
                        <span className="lang-en">STEEL</span>
                        <span className="lang-ar">صلب</span>
                      </div>
                      <div className="bim-group-btn" data-val="concrete" onClick={(event) => setBimGroup('concrete', event.currentTarget)}>
                        <span className="lang-en">CONCRETE</span>
                        <span className="lang-ar">خرسانة</span>
                      </div>
                    </div>
                  </div>
                  <a href="https://www.ideastatica.com/bim-integrations" target="_blank" className="download-btn" id="bimLinkBtn" style={{marginBottom: "16px"}}>
                    <span className="lang-en">VIEW INTEGRATIONS</span>
                    <span className="lang-ar">عرض التكاملات</span>
                    <i className="ph ph-arrow-right arrow-icon"></i>
                  </a>
                  <div style={{display: "flex", gap: "14px", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", fontSize: "1.6rem", flexWrap: "wrap"}}>
                    <i className="ph ph-buildings"></i>
                    <i className="ph ph-pen-nib"></i>
                    <i className="ph ph-cube"></i>
                    <i className="ph ph-compass-tool"></i>
                    <span style={{fontSize: "0.85rem", fontWeight: "700", fontFamily: "'Lato', Arial, ArialMT, sans-serif", background: "#e2e8f0", padding: "4px 10px", borderRadius: "0", marginLeft: "4px", color: "var(--text-main)"}}>
                      <span className="lang-en">+ 20 MORE</span>
                      <span className="lang-ar">+ 20 المزيد</span>
                    </span>
                  </div>
                </div>
                <div className="details-wrapper">
                  <button className="details-toggle" onClick={(event) => toggleDetails('det3', event.currentTarget)}>
                    <i className="ph ph-caret-down"></i>
                    <span className="lang-en">View Detailed Instructions</span>
                    <span className="lang-ar">عرض التعليمات المفصلة</span>
                  </button>
                  <div className="details-content" id="det3">
                    <div className="detail-cards-grid lang-en">
                      <div className="detail-card">
                        <span className="detail-card-step">Step 1</span>
                        <p>Open the integrations page.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 2</span>
                        <p>Select the IDEA StatiCa application (Steel or Concrete) from the right panel.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 3</span>
                        <p>Filter the software type (FEA or CAD) if needed.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 4</span>
                        <p>Click the software you want to integrate.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 5</span>
                        <p>Watch the integration video and follow the provided installation steps.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step" style={{background: "rgba(243, 110, 34, 0.1)", color: "var(--primary-color)"}}>Troubleshoot</span>
                        <p>
                          If the integration (Checkbot BIM link) does not start, refer to
                          <a href="https://www.ideastatica.com/support-center/checkbot-bim-link-does-not-start" target="_blank" style={{color: "var(--linkedin-blue)", textDecoration: "underline", fontWeight: "600"}}>this support article</a>
                          .
                        </p>
                      </div>
                    </div>
                    <div className="detail-cards-grid lang-ar">
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 1</span>
                        <p>افتح صفحة التكاملات.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 2</span>
                        <p>حدد تطبيق IDEA StatiCa (صلب أو خرسانة) من اللوحة اليمنى.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 3</span>
                        <p>قم بتصفية نوع البرنامج (FEA أو CAD) إذا لزم الأمر.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 4</span>
                        <p>انقر فوق البرنامج الذي ترغب في ربطه.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 5</span>
                        <p>شاهد فيديو الربط واتبع خطوات التثبيت المقدمة.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step" style={{background: "rgba(243, 110, 34, 0.1)", color: "var(--primary-color)"}}>استكشاف الأخطاء</span>
                        <p>
                          إذا لم يبدأ الربط (Checkbot BIM link)، فراجع
                          <a href="https://www.ideastatica.com/support-center/checkbot-bim-link-does-not-start" target="_blank" style={{color: "var(--linkedin-blue)", textDecoration: "underline", fontWeight: "600"}}>مقال الدعم هذا</a>
                          .
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="checklist-item" id="it4">
              <div className="checklist-header" onClick={() => toggleAccordion(4)}>
                <div className="checklist-header-left">
                  <i className="ph ph-lifebuoy setup-task-icon"></i>
                  <span className="setup-task-index">04</span>
                  <input type="checkbox" className="check-box" id="c4" onClick={(event) => event.stopPropagation()} onChange={() => markStep(4)} />
                  <span className="item-title">
                    <span className="lang-en">Bookmark the Support Center</span>
                    <span className="lang-ar">حفظ مركز الدعم</span>
                  </span>
                </div>
                <i className="ph ph-caret-down accordion-chevron"></i>
              </div>
              <div className="accordion-body">
                <div className="quick-flow lang-en">
                  <span className="quick-flow-label">Quick Setup:</span>
                  <span className="quick-flow-step">Open Support Center</span>
                  <i className="ph ph-caret-right quick-flow-sep"></i>
                  <span className="quick-flow-step">Search Topic</span>
                  <i className="ph ph-caret-right quick-flow-sep"></i>
                  <span className="quick-flow-step">Find Solution</span>
                </div>
                <div className="quick-flow lang-ar">
                  <span className="quick-flow-label">إعداد سريع:</span>
                  <span className="quick-flow-step">فتح مركز الدعم</span>
                  <i className="ph ph-caret-left quick-flow-sep"></i>
                  <span className="quick-flow-step">البحث عن موضوع</span>
                  <i className="ph ph-caret-left quick-flow-sep"></i>
                  <span className="quick-flow-step">إيجاد الحل</span>
                </div>
                <div className="download-box">
                  <h3 className="lang-en">SUPPORT CENTER</h3>
                  <h3 className="lang-ar">مركز الدعم</h3>
                  <span className="release-date lang-en">LEARNING • DOCUMENTATION • TROUBLESHOOTING</span>
                  <span className="release-date lang-ar">التعلم • الوثائق • استكشاف الأخطاء</span>
                  <p className="lang-en">The IDEA StatiCa Support Center provides guides, tutorials, videos, technical documentation, and troubleshooting information — your go-to place for help!</p>
                  <p className="lang-ar">يوفر مركز دعم IDEA StatiCa أدلة ودروساً تعليمية ومقاطع فيديو ووثائق فنية ومعلومات حول استكشاف الأخطاء وإصلاحها — مكانك المفضل للحصول على المساعدة!</p>
                  <a href="https://www.ideastatica.com/support-center" target="_blank" className="download-btn">
                    <span className="lang-en">VISIT SUPPORT CENTER</span>
                    <span className="lang-ar">زيارة مركز الدعم</span>
                    <i className="ph ph-arrow-right arrow-icon"></i>
                  </a>
                </div>
                <div className="details-wrapper">
                  <button className="details-toggle" onClick={(event) => toggleDetails('det4', event.currentTarget)}>
                    <i className="ph ph-caret-down"></i>
                    <span className="lang-en">View Available Resources</span>
                    <span className="lang-ar">عرض الموارد المتاحة</span>
                  </button>
                  <div className="details-content" id="det4">
                    <div className="detail-cards-grid lang-en">
                      <div className="detail-card">
                        <span className="detail-card-step" style={{minWidth: "170px", textAlign: "center"}}>Getting Started</span>
                        <p>Quick guides to help new users start working with IDEA StatiCa applications.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step" style={{minWidth: "170px", textAlign: "center"}}>Tutorials</span>
                        <p>Design examples that demonstrate how to use different features of the software.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step" style={{minWidth: "170px", textAlign: "center"}}>Webinars</span>
                        <p>Registration for upcoming webinars and access to recordings of previous sessions.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step" style={{minWidth: "170px", textAlign: "center"}}>Videos</span>
                        <p>Short instructional and overview videos about IDEA StatiCa features and workflows.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step" style={{minWidth: "170px", textAlign: "center"}}>Theoretical Background</span>
                        <p>Theoretical Background, principles, and methods used in IDEA StatiCa, including the fundamentals of CBFEM and CSFM.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step" style={{minWidth: "170px", textAlign: "center"}}>Verifications</span>
                        <p>Technical papers and validation examples that verify the accuracy of IDEA StatiCa calculations.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step" style={{minWidth: "170px", textAlign: "center"}}>Knowledge Base</span>
                        <p>A collection of help articles, tips, and explanations of software features.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step" style={{minWidth: "170px", textAlign: "center"}}>FAQ</span>
                        <p>Frequently asked questions about common topics related to IDEA StatiCa applications and methods.</p>
                      </div>
                    </div>
                    <div className="detail-cards-grid lang-ar">
                      <div className="detail-card">
                        <span className="detail-card-step" style={{minWidth: "170px", textAlign: "center"}}>دليل البدء</span>
                        <p>أدلة سريعة لمساعدة المستخدمين الجدد على بدء العمل مع تطبيقات IDEA StatiCa.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step" style={{minWidth: "170px", textAlign: "center"}}>الدروس التعليمية</span>
                        <p>أمثلة تصميمية توضح كيفية استخدام الميزات المختلفة للبرنامج.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step" style={{minWidth: "170px", textAlign: "center"}}>الندوات</span>
                        <p>التسجيل للندوات القادمة والوصول إلى تسجيلات الجلسات السابقة.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step" style={{minWidth: "170px", textAlign: "center"}}>الفيديو</span>
                        <p>مقاطع فيديو تعليمية وعامة قصيرة حول ميزات وسير عمل IDEA StatiCa.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step" style={{minWidth: "170px", textAlign: "center"}}>الخلفية النظرية</span>
                        <p>الخلفية النظرية والمبادئ والطرق المستخدمة في IDEA StatiCa, بما في ذلك أساسيات CBFEM و CSFM.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step" style={{minWidth: "170px", textAlign: "center"}}>التحققات</span>
                        <p>أوراق فنية وأمثلة تحقق تثبت دقة حسابات IDEA StatiCa.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step" style={{minWidth: "170px", textAlign: "center"}}>قاعدة المعرفة</span>
                        <p>مجموعة من مقالات المساعدة والنصائح وشروحات لميزات البرنامج.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step" style={{minWidth: "170px", textAlign: "center"}}>الأسئلة الشائعة</span>
                        <p>الأسئلة الشائعة حول المواضيع المتكررة المتعلقة بتطبيقات وطرق IDEA StatiCa.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="checklist-item" id="it5">
              <div className="checklist-header" onClick={() => toggleAccordion(5)}>
                <div className="checklist-header-left">
                  <i className="ph ph-cube-focus setup-task-icon"></i>
                  <span className="setup-task-index">05</span>
                  <input type="checkbox" className="check-box" id="c5" onClick={(event) => event.stopPropagation()} onChange={() => markStep(5)} />
                  <span className="item-title">
                    <span className="lang-en">Try IDEA StatiCa Viewer</span>
                    <span className="lang-ar">تجربة عارض IDEA StatiCa</span>
                  </span>
                </div>
                <i className="ph ph-caret-down accordion-chevron"></i>
              </div>
              <div className="accordion-body">
                <div className="quick-flow lang-en">
                  <span className="quick-flow-label">Quick Setup:</span>
                  <span className="quick-flow-step">Open Viewer</span>
                  <i className="ph ph-caret-right quick-flow-sep"></i>
                  <span className="quick-flow-step">Upload File</span>
                  <i className="ph ph-caret-right quick-flow-sep"></i>
                  <span className="quick-flow-step">Inspect Model</span>
                </div>
                <div className="quick-flow lang-ar">
                  <span className="quick-flow-label">إعداد سريع:</span>
                  <span className="quick-flow-step">فتح العارض</span>
                  <i className="ph ph-caret-left quick-flow-sep"></i>
                  <span className="quick-flow-step">رفع الملف</span>
                  <i className="ph ph-caret-left quick-flow-sep"></i>
                  <span className="quick-flow-step">فحص النموذج</span>
                </div>
                <div className="download-box">
                  <h3 className="lang-en">IDEA STATICA VIEWER</h3>
                  <h3 className="lang-ar">عارض IDEA STATICA</h3>
                  <span className="release-date lang-en">BROWSER-BASED • COLLABORATION • NO INSTALL NEEDED</span>
                  <span className="release-date lang-ar">يعتمد على المتصفح • تعاون • لا يحتاج لتثبيت</span>
                  <p className="lang-en">A web browser tool where you can view all details of a connection and transfer the design intent to colleagues, even without having the full IDEA StatiCa application installed.</p>
                  <p className="lang-ar">أداة متصفح ويب حيث يمكنك عرض جميع تفاصيل الوصلة ونقل هدف التصميم إلى الزملاء، حتى بدون تثبيت تطبيق IDEA StatiCa الكامل.</p>
                  <a href="https://viewer.ideastatica.com/" target="_blank" className="download-btn">
                    <span className="lang-en">OPEN VIEWER</span>
                    <span className="lang-ar">فتح العارض</span>
                    <i className="ph ph-arrow-right arrow-icon"></i>
                  </a>
                </div>
                <div className="details-wrapper">
                  <button className="details-toggle" onClick={(event) => toggleDetails('det5', event.currentTarget)}>
                    <i className="ph ph-caret-down"></i>
                    <span className="lang-en">View Detailed Instructions</span>
                    <span className="lang-ar">عرض التعليمات المفصلة</span>
                  </button>
                  <div className="details-content" id="det5">
                    <div className="detail-cards-grid lang-en">
                      <div className="detail-card">
                        <span className="detail-card-step">Step 1</span>
                        <p>
                          Open the IDEA StatiCa Viewer website:
                          <a href="https://viewer.ideastatica.com/" target="_blank" style={{color: "var(--linkedin-blue)", textDecoration: "none", fontWeight: "600"}}>viewer.ideastatica.com</a>
                          using your license credentials.
                        </p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 2</span>
                        <p>
                          Upload the
                          <strong>.ideaCon</strong>
                          project file you want to view.
                        </p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 3</span>
                        <p>View the model, results, and design details directly in the browser.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 4</span>
                        <p>Use the navigation tools to rotate, zoom, and inspect the model.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 5</span>
                        <p>Share the file or a generated link with colleagues for collaborative review.</p>
                      </div>
                    </div>
                    <div className="detail-cards-grid lang-ar">
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 1</span>
                        <p>
                          افتح موقع عارض IDEA StatiCa:
                          <a href="https://viewer.ideastatica.com/" target="_blank" style={{color: "var(--linkedin-blue)", textDecoration: "none", fontWeight: "600"}}>viewer.ideastatica.com</a>
                          باستخدام بيانات اعتماد الترخيص الخاصة بك.
                        </p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 2</span>
                        <p>
                          قم برفع ملف مشروع
                          <strong>.ideaCon</strong>
                          الذي تريد عرضه.
                        </p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 3</span>
                        <p>اعرض النموذج والنتائج وتفاصيل التصميم مباشرة في المتصفح.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 4</span>
                        <p>استخدم أدوات التنقل لتدوير النموذج وتكبيره وفحصه.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 5</span>
                        <p>شارك الملف أو الرابط الذي تم إنشاؤه مع الزملاء للمراجعة التعاونية.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="checklist-item" id="it6">
              <div className="checklist-header" onClick={() => toggleAccordion(6)}>
                <div className="checklist-header-left">
                  <i className="ph ph-books setup-task-icon"></i>
                  <span className="setup-task-index">06</span>
                  <input type="checkbox" className="check-box" id="c6" onClick={(event) => event.stopPropagation()} onChange={finalValidate} />
                  <span className="item-title">
                    <span className="lang-en">Explore the Connection Library</span>
                    <span className="lang-ar">استكشاف مكتبة الوصلات</span>
                  </span>
                </div>
                <i className="ph ph-caret-down accordion-chevron"></i>
              </div>
              <div className="accordion-body">
                <div className="quick-flow lang-en">
                  <span className="quick-flow-label">Quick Setup:</span>
                  <span className="quick-flow-step">Open Library</span>
                  <i className="ph ph-caret-right quick-flow-sep"></i>
                  <span className="quick-flow-step">Search Geometry</span>
                  <i className="ph ph-caret-right quick-flow-sep"></i>
                  <span className="quick-flow-step">Use Template</span>
                </div>
                <div className="quick-flow lang-ar">
                  <span className="quick-flow-label">إعداد سريع:</span>
                  <span className="quick-flow-step">فتح المكتبة</span>
                  <i className="ph ph-caret-left quick-flow-sep"></i>
                  <span className="quick-flow-step">البحث عن الشكل الهندسي</span>
                  <i className="ph ph-caret-left quick-flow-sep"></i>
                  <span className="quick-flow-step">استخدام القالب</span>
                </div>
                <div className="download-box">
                  <h3 className="lang-en">CONNECTION LIBRARY</h3>
                  <h3 className="lang-ar">مكتبة الوصلات</h3>
                  <span className="release-date lang-en">CLOUD DATABASE • TEMPLATES • DESIGN IDEAS</span>
                  <span className="release-date lang-ar">قاعدة بيانات سحابية • قوالب • أفكار تصميمية</span>
                  <p className="lang-en">The world’s largest cloud database of steel connection designs that you can browse, download, and use as templates in your own projects — helping you find design ideas and solutions quickly without starting from scratch.</p>
                  <p className="lang-ar">أكبر قاعدة بيانات سحابية في العالم لتصميمات الوصلات الفولاذية التي يمكنك تصفحها وتحميلها واستخدامها كقوالب في مشاريعك الخاصة — مما يساعدك في العثور على أفكار وحلول تصميمية بسرعة دون البدء من الصفر.</p>
                  <a href="https://connectionlibrary.ideastatica.com/" target="_blank" className="download-btn">
                    <span className="lang-en">OPEN LIBRARY</span>
                    <span className="lang-ar">فتح المكتبة</span>
                    <i className="ph ph-arrow-right arrow-icon"></i>
                  </a>
                </div>
                <div className="details-wrapper">
                  <button className="details-toggle" onClick={(event) => toggleDetails('det6', event.currentTarget)}>
                    <i className="ph ph-caret-down"></i>
                    <span className="lang-en">View Detailed Instructions</span>
                    <span className="lang-ar">عرض التعليمات المفصلة</span>
                  </button>
                  <div className="details-content" id="det6">
                    <div className="detail-cards-grid lang-en">
                      <div className="detail-card">
                        <span className="detail-card-step">Step 1</span>
                        <p>Open the Connection Library website in your browser.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 2</span>
                        <p>Define the geometry or parameters of the connection you are looking for.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 3</span>
                        <p>Browse the database results to find connection designs that match your criteria.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 4</span>
                        <p>Sign in to your account to access connection details.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">Step 5</span>
                        <p>View, download, or open the selected connection model in Viewer or IDEA StatiCa desktop.</p>
                      </div>
                    </div>
                    <div className="detail-cards-grid lang-ar">
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 1</span>
                        <p>افتح موقع مكتبة الوصلات في متصفحك.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 2</span>
                        <p>حدد الشكل الهندسي أو المعلمات للوصلة التي تبحث عنها.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 3</span>
                        <p>تصفح نتائج قاعدة البيانات للعثور على تصميمات وصلات تطابق معاييرك.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 4</span>
                        <p>قم بتسجيل الدخول إلى حسابك للوصول إلى تفاصيل الوصلة.</p>
                      </div>
                      <div className="detail-card">
                        <span className="detail-card-step">الخطوة 5</span>
                        <p>اعرض أو حمل أو افتح نموذج الوصلة المحدد في العارض أو تطبيق سطح المكتب IDEA StatiCa.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </div>
            <div id="preonboardingDetailPanel" className="preonboarding-detail-panel" aria-live="polite"></div>
          </div>
          <div id="page5" className="page">
            <div className="premium-schedule">
              <div style={{width: "64px", height: "64px", background: "rgba(243,110,34,0.1)", color: "var(--primary-color)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px auto"}}>
                <i className="ph-fill ph-check-circle" style={{fontSize: "2.5rem"}}></i>
              </div>
              <h1 className="lang-en">All Set!</h1>
              <h1 className="lang-ar">جاهزون تماماً!</h1>
              <p className="lang-en">We invite you to register for the nearest available slot.</p>
              <p className="lang-ar">ندعوكم للتسجيل في أقرب موعد متاح.</p>
              <button type="button" className="cta-btn" onClick={openScheduleModal}>
                <span className="lang-en">SCHEDULE MY ONBOARDING</span>
                <span className="lang-ar">جدولة جلسة الإعداد الخاصة بي</span>
              </button>
              <div className="quick-access-wrapper">
                <div className="doc-library-header" style={{marginBottom: "20px"}}>
                  <h3 className="lang-en">Quick Access Links</h3>
                  <h3 className="lang-ar">روابط الوصول السريع</h3>
                </div>
                <div className="quick-access-grid">
                  <a href="https://www.ideastatica.com/product-downloads" target="_blank" className="quick-link-btn">
                    <span className="lang-en">Official Downloads</span>
                    <span className="lang-ar">التحميلات الرسمية</span>
                    <i className="ph ph-arrow-square-out"></i>
                  </a>
                  <a href="https://www.ideastatica.com/support-center/how-to-set-which-products-i-take-from-the-license-pool" target="_blank" className="quick-link-btn">
                    <span className="lang-en">Licence Pool Guide</span>
                    <span className="lang-ar">دليل مجموعة التراخيص</span>
                    <i className="ph ph-arrow-square-out"></i>
                  </a>
                  <a href="https://www.ideastatica.com/bim-integrations" target="_blank" className="quick-link-btn">
                    <span className="lang-en">BIM Integrations</span>
                    <span className="lang-ar">تكاملات BIM</span>
                    <i className="ph ph-arrow-square-out"></i>
                  </a>
                  <a href="https://www.ideastatica.com/support-center/checkbot-bim-link-does-not-start" target="_blank" className="quick-link-btn">
                    <span className="lang-en">Checkbot Troubleshoot</span>
                    <span className="lang-ar">استكشاف أخطاء Checkbot</span>
                    <i className="ph ph-arrow-square-out"></i>
                  </a>
                  <a href="https://www.ideastatica.com/support-center" target="_blank" className="quick-link-btn">
                    <span className="lang-en">Support Center</span>
                    <span className="lang-ar">مركز الدعم</span>
                    <i className="ph ph-arrow-square-out"></i>
                  </a>
                  <a href="https://viewer.ideastatica.com/" target="_blank" className="quick-link-btn">
                    <span className="lang-en">IDEA StatiCa Viewer</span>
                    <span className="lang-ar">عارض IDEA StatiCa</span>
                    <i className="ph ph-arrow-square-out"></i>
                  </a>
                  <a href="https://connectionlibrary.ideastatica.com/" target="_blank" className="quick-link-btn">
                    <span className="lang-en">Connection Library</span>
                    <span className="lang-ar">مكتبة الوصلات</span>
                    <i className="ph ph-arrow-square-out"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </main>
        <div className="support-contact-box" id="supportContactBox">
          <div className="support-contact-content">
            <div className="support-contact-icon">
              <i className="ph-fill ph-headset"></i>
            </div>
            <div className="support-contact-text">
              <p className="lang-en">
                For any technical or license-related questions about IDEA StatiCa, you can reach out directly via email:
                <a href="mailto:SUPPORT@GSDIDEA.AE" className="support-contact-email">SUPPORT@GSDIDEA.AE</a>
                . 
                    This is the fastest way to get help with software issues, licensing, or technical queries.
              </p>
              <p className="lang-ar">
                لأي أسئلة فنية أو متعلقة بالتراخيص حول IDEA StatiCa، يمكنك التواصل مباشرة عبر البريد الإلكتروني:
                <a href="mailto:SUPPORT@GSDIDEA.AE" className="support-contact-email">SUPPORT@GSDIDEA.AE</a>
                . 
                    هذه هي أسرع وسيلة للحصول على المساعدة في مشاكل البرنامج أو التراخيص أو الاستفسارات الفنية.
              </p>
            </div>
          </div>
        </div>
        <footer className="footer-actions">
          <button className="btn btn-back" id="backBtn" onClick={() => goPage(-1)} style={{visibility: "hidden"}}>
            <i className="ph ph-caret-left"></i>
            <span className="lang-en">Back</span>
            <span className="lang-ar">السابق</span>
          </button>
          <button className="btn btn-next" id="nextBtn" onClick={() => goPage(1)} style={{display: "inline-flex"}}>
            <span id="nextBtnStartText">
              <span className="lang-en">Start my onboarding</span>
              <span className="lang-ar">ابدأ رحلة الإعداد</span>
            </span>
            <span id="nextBtnStandardText" style={{display: "none"}}>
              <span className="lang-en">Next</span>
              <span className="lang-ar">التالي</span>
            </span>
            <i className="ph ph-caret-right"></i>
          </button>
        </footer>
      </div>
      <div className="faq-box" id="faqBox">
        <div className="faq-group active" id="faq-group-1">
          <h2 className="lang-en">Overview FAQs</h2>
          <h2 className="lang-ar">الأسئلة الشائعة حول النظرة العامة</h2>
          <div className="faq-list">
            <div className="faq-item">
              <div className="faq-question" onClick={(event) => toggleFaq(event.currentTarget)}>
                <i className="ph ph-caret-right faq-icon"></i>
                <span className="lang-en">What is the purpose of this portal?</span>
                <span className="lang-ar">ما هو الغرض من هذه البوابة؟</span>
              </div>
              <div className="faq-answer">
                <span className="lang-en">To securely guide you and your team through the technical setup and licensing before our strategic kickoff call.</span>
                <span className="lang-ar">لإرشادك وفريقك بأمان عبر الإعداد الفني والترخيص قبل مكالمة الانطلاق الاستراتيجية الخاصة بنا.</span>
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question" onClick={(event) => toggleFaq(event.currentTarget)}>
                <i className="ph ph-caret-right faq-icon"></i>
                <span className="lang-en">How long will this take?</span>
                <span className="lang-ar">كم من الوقت سيستغرق هذا؟</span>
              </div>
              <div className="faq-answer">
                <span className="lang-en">Usually less than 15 minutes to complete all required steps. You can complete them at your own pace.</span>
                <span className="lang-ar">عادة أقل من 15 دقيقة لإكمال جميع الخطوات المطلوبة. يمكنك إكمالها بالسرعة التي تناسبك.</span>
              </div>
            </div>
          </div>
        </div>
        <div className="faq-group" id="faq-group-2">
          <h2 className="lang-en">COMMUNITY FAQs</h2>
          <h2 className="lang-ar">الأسئلة الشائعة حول الشبكة</h2>
          <div className="faq-list">
            <div className="faq-item">
              <div className="faq-question" onClick={(event) => toggleFaq(event.currentTarget)}>
                <i className="ph ph-caret-right faq-icon"></i>
                <span className="lang-en">Is the LinkedIn group public?</span>
                <span className="lang-ar">هل مجموعة LinkedIn عامة؟</span>
              </div>
              <div className="faq-answer">
                <span className="lang-en">No, it is an exclusive invite-only group reserved for enterprise clients and engineering leaders.</span>
                <span className="lang-ar">لا، إنها مجموعة حصرية للمدعوين فقط مخصصة لعملاء المؤسسات والقادة الهندسيين.</span>
              </div>
            </div>
          </div>
        </div>
        <div className="faq-group" id="faq-group-3">
          <h2 className="lang-en">Workspace FAQs</h2>
          <h2 className="lang-ar">الأسئلة الشائعة حول مساحة العمل</h2>
          <div className="faq-list">
            <div className="faq-item">
              <div className="faq-question" onClick={(event) => toggleFaq(event.currentTarget)}>
                <i className="ph ph-caret-right faq-icon"></i>
                <span className="lang-en">
                  I cannot find the activation email. What should I do?
                </span>
                <span className="lang-ar">لا يمكنني العثور على بريد التفعيل الإلكتروني. ماذا يجب أن أفعل؟</span>
              </div>
              <div className="faq-answer">
                <span className="lang-en">
                  Please check your spam or junk folder. If you still cannot find it, please email us at support@gsdidea.ae
, and we will assist you.
                </span>
                <span className="lang-ar">يرجى التحقق من مجلد البريد غير المرغوب فيه. إذا كنت لا تزال غير قادر على العثور عليه، يرجى مراسلتنا عبر support@gsdidea.ae وسنساعدك.</span>
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question" onClick={(event) => toggleFaq(event.currentTarget)}>
                <i className="ph ph-caret-right faq-icon"></i>
                <span className="lang-en">
                  I could not find the Admin username in the email. What should I do?
                </span>
                <span className="lang-ar">أريد أن تتم إضافتي كمستخدم مسؤول. ماذا يجب أن أفعل؟</span>
              </div>
              <div className="faq-answer">
                <span className="lang-en">
                  Please email us at support@gsdidea.ae
 using your company email address. We will provide the Admin details or add you directly to the license pool.
                </span>
                <span className="lang-ar">يرجى مراسلتنا على support@gsdidea.ae باستخدام بريدك الإلكتروني الرسمي، وسنساعدك في إضافتك كمسؤول.</span>
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question" onClick={(event) => toggleFaq(event.currentTarget)}>
                <i className="ph ph-caret-right faq-icon"></i>
                <span className="lang-en">
                  I want to be added as an Admin user. What should I do?
                </span>
                <span className="lang-ar">لا يمكنني العثور على بريد التفعيل الإلكتروني.</span>
              </div>
              <div className="faq-answer">
                <span className="lang-en">
                  Please email us at support@gsdidea.ae
 using your official email ID, and we will assist you in getting added as an Admin.
                </span>
                <span className="lang-ar">تأكد من أن مسؤول تكنولوجيا المعلومات قد أضاف بريدك الإلكتروني وتحقق من مجلد البريد العشوائي.</span>
              </div>
            </div>
          </div>
        </div>
        <div className="faq-group" id="faq-group-4">
          <h2 className="lang-en">Implementation FAQs</h2>
          <h2 className="lang-ar">الأسئلة الشائعة حول التنفيذ</h2>
          <div className="faq-list">
            <div className="faq-item">
              <div className="faq-question" onClick={(event) => toggleFaq(event.currentTarget)}>
                <i className="ph ph-caret-right faq-icon"></i>
                <span className="lang-en">Do I need IT admin rights to install?</span>
                <span className="lang-ar">هل أحتاج إلى صلاحيات المسؤول للتثبيت؟</span>
              </div>
              <div className="faq-answer">
                <span className="lang-en">Yes, installing IDEA StatiCa and BIM links requires local administrator privileges.</span>
                <span className="lang-ar">نعم، يتطلب تثبيت IDEA StatiCa وروابط BIM صلاحيات مسؤول محلي.</span>
              </div>
            </div>
            <div className="faq-item" id="faq-sys-req">
              <div className="faq-question" onClick={(event) => toggleFaq(event.currentTarget)}>
                <i className="ph ph-caret-right faq-icon"></i>
                <span className="lang-en">What are the system requirements for IDEA StatiCa?</span>
                <span className="lang-ar">ما هي متطلبات النظام لبرنامج IDEA StatiCa؟</span>
              </div>
              <div className="faq-answer">
                <div className="lang-en">
                  <ul style={{paddingLeft: "20px", marginTop: "8px", lineHeight: "1.7"}}>
                    <li style={{marginBottom: "8px"}}>
                      <strong>Operating system:</strong>
                      Minimum: Windows 10 64-bit | Recommended: Windows 11 64-bit.
                    </li>
                    <li style={{marginBottom: "8px"}}>
                      <strong>Processor:</strong>
                      Recommended: Intel Core i7 or AMD Ryzen 7.
                    </li>
                    <li style={{marginBottom: "8px"}}>
                      <strong>RAM:</strong>
                      Minimum: 16 GB | Recommended: 32 GB.
                    </li>
                    <li>
                      <strong>Hard disk:</strong>
                      Installation space: 3 GB.
                    </li>
                  </ul>
                </div>
                <div className="lang-ar">
                  <ul style={{paddingRight: "20px", marginTop: "8px", lineHeight: "1.7"}}>
                    <li style={{marginBottom: "8px"}}>
                      <strong>نظام التشغيل:</strong>
                      الحد الأدنى: Windows 10 | الموصى به: Windows 11.
                    </li>
                    <li style={{marginBottom: "8px"}}>
                      <strong>الذاكرة العشوائية (RAM):</strong>
                      الحد الأدنى: 16 جيجابايت | الموصى به: 32 جيجابايت.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question" onClick={(event) => toggleFaq(event.currentTarget)}>
                <i className="ph ph-caret-right faq-icon"></i>
                <span className="lang-en">I am confused about where to begin with connection design. What should I do?</span>
                <span className="lang-ar">أنا محتار من أين أبدأ بتصميم الوصلات. ماذا يجب أن أفعل؟</span>
              </div>
              <div className="faq-answer">
                <span className="lang-en">
                  Please start with this beginner-friendly tutorial:
                  <br />
                  <a href="https://www.ideastatica.com/support-center/beam-to-column-connection-design-en" target="_blank" className="inline-link">Beam to Column Connection Design</a>
                </span>
                <span className="lang-ar">
                  Please start with this beginner-friendly tutorial:
                  <br />
                  <a href="https://www.ideastatica.com/support-center/beam-to-column-connection-design-en" target="_blank" className="inline-link">تصميم وصلة العارضة بالعمود</a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    <div className={`email-modal-overlay ${langRef.current}-active`} id="emailModalOverlay" dir={langRef.current === "ar" ? "rtl" : "ltr"} onClick={closeEmailModalFromOverlay}>
      <div className="email-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="emailModalTitle">
        <button className="email-modal-close" type="button" onClick={closeEmailModal} aria-label="Close">✕</button>
        <div className="email-collection-box email-collection-modal">
          <h2 id="emailModalTitle" className="lang-en">Verify your workspace email</h2>
          <h2 id="emailModalTitleAr" className="lang-ar">تحقق من بريد مساحة العمل</h2>
          <label htmlFor="userEmailInput" className="lang-en">Enter your registered official email ID to proceed:</label>
          <label htmlFor="userEmailInput" className="lang-ar">أدخل بريدك الإلكتروني الرسمي المسجل للمتابعة:</label>
          <input
            type="email"
            id="userEmailInput"
            className="email-input"
            placeholder="engineer@company.com"
            required
            onKeyDown={(event) => {
              if (event.key === "Enter") completeEmailGate();
            }}
            onChange={(event) => {
              saveProgress({ email: event.target.value.trim() });
              setEmailStatus("idle");
            }}
          />
          <p id="emailStatus" className="email-status" aria-live="polite"></p>
          <p className="lang-en" style={{fontSize: "0.8rem", color: "#888", marginTop: "8px"}}>*We use this to verify your workspace allocation and ensure smooth access to the platform.</p>
          <p className="lang-ar" style={{fontSize: "0.8rem", color: "#888", marginTop: "8px"}}>*نستخدم هذا للتحقق من تخصيص مساحة العمل الخاصة بك وضمان الوصول السلس إلى المنصة.</p>
          <div className="email-modal-actions">
            <button type="button" className="btn btn-back" onClick={closeEmailModal}>
              <span className="lang-en">Cancel</span>
              <span className="lang-ar">إلغاء</span>
            </button>
            <button type="button" className="btn btn-next" onClick={completeEmailGate}>
              <span className="lang-en">Continue</span>
              <span className="lang-ar">متابعة</span>
              <i className="ph ph-caret-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
    <div className={`schedule-modal-overlay ${langRef.current}-active`} id="scheduleModalOverlay" dir={langRef.current === "ar" ? "rtl" : "ltr"} onClick={closeScheduleModalFromOverlay}>
      <div className="schedule-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="scheduleModalTitle">
        <button className="schedule-modal-close" type="button" onClick={closeScheduleModal} aria-label="Close">✕</button>
        <div className="schedule-modal-header">
          <h2 id="scheduleModalTitle" className="lang-en">Choose your onboarding session</h2>
          <h2 id="scheduleModalTitleAr" className="lang-ar">اختر جلسة الإعداد الخاصة بك</h2>
          <p className="lang-en">Pick the topic that fits your team. The calendar highlights the available dates.</p>
          <p className="lang-ar">اختر الموضوع الأنسب لفريقك. يوضح التقويم المواعيد المتاحة.</p>
        </div>
        <div className="schedule-modal-body">
          <div className="schedule-session-list">
            {ONBOARDING_SESSIONS.length > 0 ? (
              ONBOARDING_SESSIONS.map((session) => (
                <article
                  className="schedule-session-card"
                  id={`session-${session.date}`}
                  role="link"
                  tabIndex="0"
                  onClick={() => openSessionRegistration(session.demioUrl)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openSessionRegistration(session.demioUrl);
                    }
                  }}
                  key={`${session.date}-${session.time}`}
                >
                  <div>
                    <strong>
                      <span className="lang-en">{formatSessionDate(session.date, "en")}</span>
                      <span className="lang-ar">{formatSessionDate(session.date, "ar")}</span>
                    </strong>
                    <span className="schedule-session-title">{session.title}</span>
                    <small>{session.time} • {session.format} • {session.capacity}</small>
                  </div>
                  <span className="schedule-session-action">
                    <span className="lang-en">Register</span>
                    <span className="lang-ar">تسجيل</span>
                    <i className="ph ph-arrow-square-out"></i>
                  </span>
                </article>
              ))
            ) : (
              <p className="schedule-empty">
                <span className="lang-en">No onboarding slots are published yet.</span>
                <span className="lang-ar">لم يتم نشر مواعيد جلسات الإعداد بعد.</span>
              </p>
            )}
          </div>
          <div className="schedule-calendar-panel">
            <div className="calendar-toolbar">
              <button
                type="button"
                className="calendar-nav-btn"
                onClick={() => setCalendarMonth((current) => new Date(current.getFullYear(), current.getMonth() - 1, 1))}
                aria-label="Previous month"
              >
                <i className="ph ph-caret-left"></i>
              </button>
              <h3>
                <span className="lang-en">{monthLabelEn}</span>
                <span className="lang-ar">{monthLabelAr}</span>
              </h3>
              <button
                type="button"
                className="calendar-nav-btn"
                onClick={() => setCalendarMonth((current) => new Date(current.getFullYear(), current.getMonth() + 1, 1))}
                aria-label="Next month"
              >
                <i className="ph ph-caret-right"></i>
              </button>
            </div>
            <div className="schedule-calendar">
              {weekDays.map((day) => (
                <div className="calendar-weekday" key={day.en}>
                  <span className="lang-en">{day.en}</span>
                  <span className="lang-ar">{day.ar}</span>
                </div>
              ))}
              {calendarDays.map((dateKey, index) => {
                const session = dateKey ? sessionsByDate.get(dateKey) : null;
                const dayNumber = dateKey ? parseLocalDate(dateKey).getDate() : "";
                if (!dateKey) return <div className="calendar-day empty" key={`empty-${index}`}></div>;

                return session ? (
                  <button className="calendar-day available" type="button" onClick={() => focusScheduleSession(dateKey)} key={dateKey}>
                    <span className="calendar-day-number">{dayNumber}</span>
                    <span className="calendar-day-time">{session.time}</span>
                    <span className="calendar-day-capacity">{session.capacity}</span>
                  </button>
                ) : (
                  <div className="calendar-day" key={dateKey}>
                    <span className="calendar-day-number">{dayNumber}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="lightbox-overlay" id="lightboxOverlay" onClick={closeLightbox}>
      <div className="lightbox-dialog">
        <button className="lightbox-close" type="button" onClick={closeLightbox}>✕</button>
        <img id="lightboxImage" className="lightbox-image" src="" alt="Expanded preview" />
      </div>
    </div>
    </>
  );
}
