import React, { useState, useEffect } from "react";
import { 
  Lock, Users, DollarSign, Percent, FolderCheck, Check, Trash2, 
  ChevronRight, ChevronLeft, Plus, MessageSquare, Send, Mail, CheckSquare, Save, X, Eye,
  BarChart2, TrendingUp, Share2, Compass, Award, AlertCircle
} from "lucide-react";

export default function CrmAdminPanel() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [leads, setLeads] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [selectedLead, setSelectedLead] = useState<any | null>(null);
  const [automationLog, setAutomationLog] = useState<string>("");

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  // CRM Tabs: "leads" | "analytics" | "partners"
  const [crmActiveTab, setCrmActiveTab] = useState<"leads" | "analytics" | "partners">("leads");

  // Fetch applications from the Express server database
  const fetchLeads = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/applications");
      if (res.ok) {
        const data = await res.json();
        setLeads(data);
      }
    } catch (err) {
      console.error("Failed to load CRM leads:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchLeads();
    }
  }, [isLoggedIn]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "admin" && password === "niyyah2026") {
      setIsLoggedIn(true);
      setLoginError("");
    } else {
      setLoginError("Неверный логин куратора или пароль. Попробуйте еще раз.");
    }
  };

  // Update lead status or documents checklist
  const updateLeadOnServer = async (leadId: string, updatedFields: any) => {
    try {
      const response = await fetch(`/api/applications/${leadId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedFields),
      });

      if (response.ok) {
        const data = await response.json();
        // Update local state
        setLeads((prev) => prev.map((l) => (l.id === leadId ? data.lead : l)));
        if (selectedLead && selectedLead.id === leadId) {
          setSelectedLead(data.lead);
        }
      }
    } catch (err) {
      console.error("Error updating lead:", err);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    if (!confirm("Вы уверены, что хотите удалить эту заявку?")) return;

    try {
      const response = await fetch(`/api/applications/${leadId}`, {
        method: "DELETE",
      });
      if (response.ok) {
        setLeads((prev) => prev.filter((l) => l.id !== leadId));
        if (selectedLead && selectedLead.id === leadId) {
          setSelectedLead(null);
        }
      }
    } catch (err) {
      console.error("Error deleting lead:", err);
    }
  };

  // Kanban status columns
  const COLUMNS = ["Новая заявка", "Связались", "Думает", "Оплатил", "Виза", "Завершено"];

  // Analytics Calculations
  const totalLeads = leads.length;
  const totalPaidCount = leads.filter((l) => l.paid).length;
  const totalPassengers = leads.reduce((sum, l) => sum + (l.guestsCount || 1), 0);
  const paidPercentage = totalLeads > 0 ? Math.round((totalPaidCount / totalLeads) * 100) : 0;

  // Search/Filter matching
  const filteredLeads = leads.filter((l) => {
    const nameMatch = l.name ? l.name.toLowerCase().includes(searchTerm.toLowerCase()) : false;
    const cityMatch = l.city ? l.city.toLowerCase().includes(searchTerm.toLowerCase()) : false;
    const phoneMatch = l.phone ? l.phone.includes(searchTerm) : false;
    
    const matchesSearch = nameMatch || cityMatch || phoneMatch;
    const matchesStatus = filterStatus === "All" || l.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Analytics Channel Sources Breakdown
  const sourceStats = {
    WhatsApp: leads.filter(l => l.source === "WhatsApp" || l.source?.toLowerCase().includes("whatsapp")).length,
    Telegram: leads.filter(l => l.source === "Telegram" || l.source?.toLowerCase().includes("telegram")).length,
    Instagram: leads.filter(l => l.source === "Instagram" || l.source?.toLowerCase().includes("instagram")).length,
    YouTube: leads.filter(l => l.source === "YouTube" || l.source?.toLowerCase().includes("youtube")).length,
    Website: leads.filter(l => l.source === "Сайт" || l.source === "Форма заявки" || l.source === "Умра-тест").length,
    Chat: leads.filter(l => l.source === "Чат-ассистент" || l.source === "ИИ-Помощник").length,
  };

  // Partners data simulation
  const partnersList = [
    { name: "Брат Акрам (Бишкек)", refCode: "akram", invitedCount: 5, totalPaid: 3, pendingPayout: "$150", completedPayouts: "$300" },
    { name: "Сестра Алия (Ош)", refCode: "aliya", invitedCount: 3, totalPaid: 2, pendingPayout: "$100", completedPayouts: "$150" },
    { name: "Брат Ибрагим (Алматы)", refCode: "ibrahim", invitedCount: 8, totalPaid: 5, pendingPayout: "$250", completedPayouts: "$500" }
  ];

  // Simulated Messaging Automations
  const triggerSimulatedAutomation = (lead: any, channel: "WhatsApp" | "Telegram" | "Email", type: string) => {
    let msg = "";
    if (type === "welcome") {
      msg = `Ассаляму алейкум, ${lead.name}! Вас приветствует руководитель групп Умры Камчыбек. Баракаллах за ваше намерение совершить паломничество! Мы высылаем вам памятку и программу поездки...`;
    } else if (type === "docs") {
      msg = `Уважаемый(а) ${lead.name}, для оформления Умра-визы, пожалуйста, пришлите четкое фото вашего загранпаспорта (первая страница) сюда в чат или на почту. Джазакаллаху хайран!`;
    } else if (type === "visa_ready") {
      msg = `Альхамдулиллях, ${lead.name}! Ваша Умра-виза в Саудовскую Аравию готова и одобрена Министерством Хаджа! Мы загрузили её в ваш Личный Кабинет.`;
    }

    setAutomationLog(`[Инициализация отправки в ${channel}]...\nОтправлено пользователю: ${lead.name} (${channel === "Email" ? "Почта" : lead.phone})\n\nСодержимое: "${msg}"\n\n[СТАТУС: УСПЕШНО ДОСТАВЛЕНО ПОЛУЧАТЕЛЮ] ✅`);
    setTimeout(() => setAutomationLog(""), 6000);
  };

  if (!isLoggedIn) {
    return (
      <div className="bg-neutral-900 text-white rounded-3xl p-6 sm:p-10 border border-neutral-800 max-w-md mx-auto shadow-2xl relative overflow-hidden" id="crm-login-container">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center text-neutral-950 mx-auto mb-3 shadow-lg border border-amber-400/30">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="font-sans font-black text-xl sm:text-2xl text-white">Вход для куратора группы</h3>
          <p className="text-xs text-neutral-400 mt-1">
            Панель координации и мониторинга группы «Umrah Niyyah»
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-[10px] font-mono font-bold uppercase text-emerald-400 mb-1.5">Логин координатора</label>
            <input 
              type="text"
              required
              placeholder="Логин куратора (admin)"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-black/40 border border-neutral-800 focus:border-amber-500 rounded-xl py-3 px-4 text-xs font-semibold text-white outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono font-bold uppercase text-emerald-400 mb-1.5">Пароль куратора</label>
            <input 
              type="password"
              required
              placeholder="Пароль куратора (niyyah2026)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/40 border border-neutral-800 focus:border-amber-500 rounded-xl py-3 px-4 text-xs font-semibold text-white outline-none transition-all"
            />
          </div>

          {loginError && (
            <p className="text-xs font-bold text-red-400 text-center">
              {loginError}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-neutral-950 font-black py-3.5 rounded-xl text-xs sm:text-sm tracking-wider uppercase shadow-md transition-all cursor-pointer"
          >
            Войти в Панель управления (CRM)
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="bg-neutral-900 text-white rounded-3xl p-6 sm:p-8 border border-neutral-800 max-w-7xl mx-auto shadow-xl" id="crm-workspace-container">
      
      {/* Workspace Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-neutral-800 pb-5 mb-6 gap-4">
        <div>
          <span className="text-amber-400 text-xs font-mono font-bold uppercase tracking-wider block mb-1">
            Панель мониторинга группы • CRM куратора
          </span>
          <h3 className="font-sans font-black text-2xl sm:text-3xl text-white">
            Кураторская CRM «Umrah Niyyah»
          </h3>
          <p className="text-neutral-400 text-xs mt-1">
            Координация заявок паломников, проверка статуса загранпаспортов и Умра-виз, аналитика рекламных каналов.
          </p>
        </div>

        {/* Top Control Buttons & CRM Navigation */}
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          {[
            { id: "leads", label: "📋 Лиды & Канбан", icon: Users },
            { id: "analytics", label: "📊 Аналитика Каналов", icon: BarChart2 },
            { id: "partners", label: "🤝 Кабинет Партнеров", icon: Share2 }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setCrmActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all border cursor-pointer ${
                  crmActiveTab === tab.id 
                    ? "bg-amber-500 text-neutral-950 border-amber-400" 
                    : "bg-neutral-800 hover:bg-neutral-700 text-neutral-300 border-neutral-700"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}

          <button 
            onClick={fetchLeads}
            className="bg-neutral-800 hover:bg-neutral-700 text-white font-bold px-4 py-2 rounded-xl text-xs border border-neutral-700 transition-all cursor-pointer"
          >
            Обновить данные
          </button>
          <button 
            onClick={() => setIsLoggedIn(false)}
            className="bg-red-950/40 border border-red-900/50 hover:bg-red-900 text-red-400 font-bold px-4 py-2 rounded-xl text-xs transition-all cursor-pointer"
          >
            Выйти
          </button>
        </div>
      </div>

      {/* Core Operational Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-neutral-950/40 border border-neutral-800 rounded-2xl p-4 flex items-center gap-3">
          <div className="p-3 bg-emerald-950/60 text-emerald-400 rounded-xl border border-emerald-800/40 animate-pulse">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-neutral-500 block uppercase font-mono font-bold">Всего заявок (Лидов)</span>
            <span className="text-xl sm:text-2xl font-mono font-black text-white">{totalLeads}</span>
          </div>
        </div>

        <div className="bg-neutral-950/40 border border-neutral-800 rounded-2xl p-4 flex items-center gap-3">
          <div className="p-3 bg-amber-950/60 text-amber-400 rounded-xl border border-amber-800/40">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-neutral-500 block uppercase font-mono font-bold">Всего мест в группе</span>
            <span className="text-xl sm:text-2xl font-mono font-black text-white">{totalPassengers}</span>
          </div>
        </div>

        <div className="bg-neutral-950/40 border border-neutral-800 rounded-2xl p-4 flex items-center gap-3">
          <div className="p-3 bg-blue-950/60 text-blue-400 rounded-xl border border-blue-800/40">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-neutral-500 block uppercase font-mono font-bold">Оплачено поездок</span>
            <span className="text-xl sm:text-2xl font-mono font-black text-emerald-400">{totalPaidCount}</span>
          </div>
        </div>

        <div className="bg-neutral-950/40 border border-neutral-800 rounded-2xl p-4 flex items-center gap-3">
          <div className="p-3 bg-purple-950/60 text-purple-400 rounded-xl border border-purple-800/40">
            <Percent className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-neutral-500 block uppercase font-mono font-bold">Конверсия в оплату</span>
            <span className="text-xl sm:text-2xl font-mono font-black text-white">{paidPercentage}%</span>
          </div>
        </div>
      </div>

      {/* TAB 1: LEADS & KANBAN WORKSPACE */}
      {crmActiveTab === "leads" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-300">
          
          {/* Leads list (col-span-8) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="text"
                placeholder="Поиск паломника по имени, городу или телефону..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 bg-neutral-950 border border-neutral-800 focus:border-amber-500 rounded-xl py-2.5 px-3.5 text-xs font-semibold text-white outline-none placeholder-neutral-600"
              />
              
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="bg-neutral-950 border border-neutral-800 rounded-xl py-2.5 px-3.5 text-xs font-semibold text-neutral-300 outline-none"
              >
                <option value="All">Все статусы</option>
                {COLUMNS.map((col) => (
                  <option key={col} value={col}>{col}</option>
                ))}
              </select>
            </div>

            {/* Visual Kanban Columns Summary */}
            <div className="bg-neutral-950/20 border border-neutral-800 rounded-2xl p-4">
              <span className="text-[9px] font-mono font-bold text-neutral-500 block uppercase tracking-widest mb-3">
                БЫСТРОЕ ОТСЛЕЖИВАНИЕ ЭТАПОВ КАНБАН-ДОСКИ
              </span>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {COLUMNS.map((col) => {
                  const colLeads = leads.filter(l => l.status === col);
                  return (
                    <div key={col} className="bg-neutral-900 p-3 rounded-xl border border-neutral-800/80 flex flex-col justify-between min-h-[110px]">
                      <div>
                        <div className="flex justify-between items-center border-b border-neutral-800 pb-1 mb-2">
                          <span className="text-[10px] font-bold text-neutral-200">{col}</span>
                          <span className="bg-neutral-800 text-amber-400 font-mono text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                            {colLeads.length}
                          </span>
                        </div>
                        
                        <div className="space-y-1 max-h-[80px] overflow-y-auto">
                          {colLeads.slice(0, 3).map((lead) => (
                            <button
                              key={lead.id}
                              onClick={() => setSelectedLead(lead)}
                              className={`w-full text-left px-1.5 py-1 rounded text-[9px] truncate transition-all block ${
                                selectedLead?.id === lead.id 
                                  ? "bg-amber-400/20 text-amber-200 font-bold" 
                                  : "text-neutral-400 hover:bg-neutral-800/50"
                              }`}
                            >
                              {lead.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Main Leads Table */}
            <div className="bg-neutral-950/20 border border-neutral-800 rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-neutral-900 p-4 border-b border-neutral-800 flex justify-between items-center">
                <h4 className="text-xs font-bold uppercase text-white">Список Заявок ({filteredLeads.length})</h4>
                <span className="text-[10px] text-neutral-500 font-mono">Синхронизировано: только что</span>
              </div>

              {isLoading ? (
                <div className="p-8 text-center text-neutral-400">Загрузка данных...</div>
              ) : filteredLeads.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-neutral-900/40 text-neutral-500 font-mono font-bold uppercase border-b border-neutral-800">
                        <th className="p-3.5">Паломник</th>
                        <th className="p-3.5">Город / Страна</th>
                        <th className="p-3.5 text-center">Кол-во</th>
                        <th className="p-3.5">Статус поезда</th>
                        <th className="p-3.5 text-center">Действие</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800/60">
                      {filteredLeads.map((lead) => (
                        <tr 
                          key={lead.id}
                          className={`hover:bg-neutral-900/20 transition-all ${selectedLead?.id === lead.id ? "bg-amber-500/5" : ""}`}
                        >
                          <td className="p-3.5">
                            <button 
                              onClick={() => setSelectedLead(lead)}
                              className="font-bold text-white hover:underline block text-left"
                            >
                              {lead.name}
                            </button>
                            <span className="text-[10px] text-neutral-500 block mt-0.5">{lead.phone}</span>
                          </td>
                          <td className="p-3.5">
                            <span className="font-semibold">{lead.city}</span>
                            <span className="text-[10px] text-neutral-500 block mt-0.5">{lead.country}</span>
                          </td>
                          <td className="p-3.5 text-center font-mono font-bold">{lead.guestsCount || 1} чел</td>
                          <td className="p-3.5">
                            <div className="flex items-center gap-2">
                              <select
                                value={lead.status}
                                onChange={(e) => updateLeadOnServer(lead.id, { status: e.target.value })}
                                className="bg-neutral-900 border border-neutral-800 rounded px-2 py-1 text-[10px] font-bold text-neutral-200 outline-none"
                              >
                                {COLUMNS.map((col) => (
                                  <option key={col} value={col}>{col}</option>
                                ))}
                              </select>

                              <label className="flex items-center gap-1 cursor-pointer">
                                <input 
                                  type="checkbox"
                                  checked={lead.paid || false}
                                  onChange={(e) => updateLeadOnServer(lead.id, { paid: e.target.checked })}
                                  className="rounded border-neutral-700 text-emerald-600 focus:ring-emerald-500"
                                />
                                <span className={`text-[10px] font-bold ${lead.paid ? "text-emerald-400" : "text-neutral-500"}`}>Оплачен</span>
                              </label>
                            </div>
                          </td>
                          <td className="p-3.5 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                onClick={() => setSelectedLead(lead)}
                                className="p-1.5 bg-neutral-800 hover:bg-neutral-700 rounded text-neutral-300"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteLead(lead.id)}
                                className="p-1.5 bg-red-950/40 hover:bg-red-900 rounded text-red-400 border border-red-900/30"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-12 text-center text-neutral-500">Нет подходящих лидов по выбранным фильтрам.</div>
              )}
            </div>

          </div>

          {/* Lead details Sidebar (col-span-4) */}
          <div className="lg:col-span-4 bg-neutral-950/40 rounded-2xl p-5 border border-neutral-800 space-y-6">
            {selectedLead ? (
              <div className="space-y-6 animate-in fade-in">
                
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-sans font-black text-white text-base leading-tight">{selectedLead.name}</h4>
                    <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[9px] px-2 py-0.5 rounded-full font-bold font-mono uppercase mt-1 inline-block">
                      Канал: {selectedLead.source || "Вебсайт"}
                    </span>
                  </div>
                  <button 
                    onClick={() => setSelectedLead(null)}
                    className="p-1.5 bg-neutral-900 rounded-full hover:bg-neutral-800 text-neutral-500"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Core Contacts */}
                <div className="space-y-2 bg-neutral-900 p-4 rounded-xl border border-neutral-800 text-xs">
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Моб. телефон:</span>
                    <span className="font-bold text-white">{selectedLead.phone}</span>
                  </div>
                  {selectedLead.whatsapp && (
                    <div className="flex justify-between">
                      <span className="text-neutral-500">WhatsApp:</span>
                      <span className="font-bold text-emerald-400">{selectedLead.whatsapp}</span>
                    </div>
                  )}
                  {selectedLead.telegram && (
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Telegram:</span>
                      <span className="font-bold text-sky-400">{selectedLead.telegram}</span>
                    </div>
                  )}
                </div>

                {/* Checklist Documents */}
                <div className="space-y-3 bg-neutral-900 p-4 rounded-xl border border-neutral-800">
                  <h5 className="text-[10px] font-mono font-bold uppercase text-neutral-400 flex items-center gap-1.5 border-b border-neutral-800 pb-1.5">
                    <FolderCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Прогресс Документов Паломника</span>
                  </h5>

                  <div className="grid grid-cols-2 gap-2 text-[10px] font-bold">
                    {[
                      { key: "passport", label: "Загранпаспорт" },
                      { key: "visa", label: "Умра-виза" },
                      { key: "tickets", label: "Авиабилеты" },
                      { key: "hotel", label: "Бронь отеля" }
                    ].map((doc) => {
                      const hasDoc = selectedLead.documents?.[doc.key];
                      return (
                        <button
                          key={doc.key}
                          onClick={() => {
                            const currentDocs = selectedLead.documents || {};
                            updateLeadOnServer(selectedLead.id, {
                              documents: {
                                ...currentDocs,
                                [doc.key]: !currentDocs[doc.key]
                              }
                            });
                          }}
                          className={`p-2 rounded-lg border text-left flex items-center gap-1.5 transition-all cursor-pointer ${
                            hasDoc 
                              ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-400 font-bold" 
                              : "bg-neutral-900 border-neutral-800/80 text-neutral-500"
                          }`}
                        >
                          <CheckSquare className="w-3.5 h-3.5" />
                          <span>{doc.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Administrator Comments */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-mono font-bold uppercase text-neutral-500">Служебные Заметки куратора Камчыбека</label>
                  <textarea
                    rows={3}
                    value={selectedLead.notes || ""}
                    onChange={(e) => updateLeadOnServer(selectedLead.id, { notes: e.target.value })}
                    placeholder="Укажите дату внесения аванса, особенности сопровождения в Каабе..."
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-amber-500 rounded-xl p-3 text-xs text-white outline-none"
                  />
                </div>

                {/* Automations Dispatch Panel */}
                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 space-y-3">
                  <span className="text-[9px] font-mono font-bold text-amber-400 block uppercase">АВТОМАТИЗАЦИЯ МГНОВЕННЫХ РАССЫЛОК</span>
                  
                  <div className="grid grid-cols-1 gap-2">
                    <button
                      onClick={() => triggerSimulatedAutomation(selectedLead, "WhatsApp", "welcome")}
                      className="bg-neutral-900 hover:bg-neutral-800/80 border border-neutral-800 text-neutral-300 text-[10px] font-bold p-2.5 rounded-lg flex items-center justify-between cursor-pointer"
                    >
                      <span>💬 Памятка & Приветствие по WhatsApp</span>
                      <Send className="w-3.5 h-3.5 text-emerald-500" />
                    </button>

                    <button
                      onClick={() => triggerSimulatedAutomation(selectedLead, "WhatsApp", "docs")}
                      className="bg-neutral-900 hover:bg-neutral-800/80 border border-neutral-800 text-neutral-300 text-[10px] font-bold p-2.5 rounded-lg flex items-center justify-between cursor-pointer"
                    >
                      <span>📄 Запросить загранпаспорт по WhatsApp</span>
                      <Send className="w-3.5 h-3.5 text-emerald-500" />
                    </button>

                    <button
                      onClick={() => triggerSimulatedAutomation(selectedLead, "Telegram", "visa_ready")}
                      className="bg-neutral-900 hover:bg-neutral-800/80 border border-neutral-800 text-neutral-300 text-[10px] font-bold p-2.5 rounded-lg flex items-center justify-between cursor-pointer"
                    >
                      <span>🕋 Шаблон: Сообщение «Умра-Виза Готова»</span>
                      <Send className="w-3.5 h-3.5 text-sky-400" />
                    </button>
                  </div>

                  {automationLog && (
                    <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-lg text-[9px] font-mono text-emerald-400 whitespace-pre-line leading-relaxed">
                      {automationLog}
                    </div>
                  )}
                </div>

              </div>
            ) : (
              <div className="text-center py-16 text-neutral-500 space-y-3">
                <Users className="w-12 h-12 text-neutral-700 mx-auto" />
                <p className="text-xs font-bold text-white">Паломник не выбран</p>
                <p className="text-[10px] text-neutral-500 leading-normal max-w-xs mx-auto">
                  Выберите анкету из списка слева, чтобы детально управлять его документами, приватными заметками и запускать моментальные шаблоны уведомлений в мессенджеры.
                </p>
              </div>
            )}
          </div>

        </div>
      )}

      {/* TAB 2: ANALYTICS DASHBOARD */}
      {crmActiveTab === "analytics" && (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Visual breakdown of lead sources (col-span-6) */}
            <div className="md:col-span-6 bg-neutral-950/20 border border-neutral-800 rounded-2xl p-6 space-y-4">
              <h4 className="font-sans font-black text-sm text-white flex items-center gap-2">
                <TrendingUp className="w-4.5 h-4.5 text-amber-400" />
                <span>Эффективность рекламных каналов (Lead Sources)</span>
              </h4>
              
              <div className="space-y-4">
                {[
                  { label: "Сайт & Форма заявки", count: sourceStats.Website, color: "bg-emerald-500" },
                  { label: "Чат-Ассистент (ИИ Помощник)", count: sourceStats.Chat, color: "bg-amber-400" },
                  { label: "Канал Telegram", count: sourceStats.Telegram, color: "bg-sky-500" },
                  { label: "WhatsApp рассылки", count: sourceStats.WhatsApp, color: "bg-emerald-600" },
                  { label: "Instagram реклама", count: sourceStats.Instagram, color: "bg-pink-500" },
                  { label: "YouTube ролики", count: sourceStats.YouTube, color: "bg-red-500" }
                ].map((src, idx) => {
                  const percent = totalLeads > 0 ? Math.round((src.count / totalLeads) * 100) : 0;
                  return (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-neutral-300">{src.label}</span>
                        <span className="font-mono text-neutral-400">{src.count} лидов ({percent}%)</span>
                      </div>
                      <div className="bg-neutral-800 h-2 rounded-full overflow-hidden">
                        <div className={`${src.color} h-full`} style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Conversion funnel stages (col-span-6) */}
            <div className="md:col-span-6 bg-neutral-950/20 border border-neutral-800 rounded-2xl p-6 space-y-4">
              <h4 className="font-sans font-black text-sm text-white flex items-center gap-2">
                <BarChart2 className="w-4.5 h-4.5 text-emerald-400" />
                <span>Конверсионная Воронка Умры (Journey Funnel)</span>
              </h4>

              <div className="space-y-3 text-xs">
                {[
                  { stage: "1. Мечта & Посещение сайта", percent: 100, label: "100% охват" },
                  { stage: "2. Прохождение самоанализа", percent: 85, label: "85% вовлечение" },
                  { stage: "3. Создание Намерения (Ният)", percent: 65, label: "65% лояльность" },
                  { stage: "4. Бронирование места / Предоплата", percent: paidPercentage, label: `${paidPercentage}% оплаты` },
                  { stage: "5. Завершение обрядов и документов", percent: Math.round(paidPercentage * 0.9), label: "Визы выданы" }
                ].map((fun, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold text-neutral-300">
                      <span>{fun.stage}</span>
                      <span>{fun.label}</span>
                    </div>
                    <div className="bg-neutral-800 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-600 h-full" style={{ width: `${fun.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB 3: PARTNERS NETWORK MANAGEMENT */}
      {crmActiveTab === "partners" && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="bg-neutral-950/20 border border-neutral-800 rounded-2xl p-6 space-y-4">
            
            <div className="flex justify-between items-center border-b border-neutral-800 pb-3 mb-4">
              <div>
                <h4 className="font-sans font-black text-sm text-white flex items-center gap-2">
                  <Share2 className="w-4.5 h-4.5 text-amber-400" />
                  <span>Партнерская Сеть «Umrah Niyyah»</span>
                </h4>
                <p className="text-[10px] text-neutral-400 mt-1">
                  Управляйте выплатами, реферальными кодами и вознаграждениями внешних партнеров (амбассадоров).
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-neutral-900 text-neutral-400 font-mono font-bold uppercase border-b border-neutral-800">
                    <th className="p-3">Партнер</th>
                    <th className="p-3">Реф. код</th>
                    <th className="p-3 text-center">Пригласил всего</th>
                    <th className="p-3 text-center">Оплачено туров</th>
                    <th className="p-3">Ожидает выплаты</th>
                    <th className="p-3">Выплачено всего</th>
                    <th className="p-3 text-center">Действие</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800">
                  {partnersList.map((partner, idx) => (
                    <tr key={idx} className="hover:bg-neutral-800/40">
                      <td className="p-3 font-bold text-white">{partner.name}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold">{partner.refCode}</td>
                      <td className="p-3 text-center font-mono font-bold">{partner.invitedCount} чел</td>
                      <td className="p-3 text-center font-mono font-bold text-emerald-400">{partner.totalPaid} чел</td>
                      <td className="p-3 font-mono font-bold text-amber-500">{partner.pendingPayout}</td>
                      <td className="p-3 font-mono font-bold text-neutral-400">{partner.completedPayouts}</td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => alert(`Выплата в размере ${partner.pendingPayout} успешно переведена партнеру!`)}
                          className="bg-emerald-950 text-emerald-400 border border-emerald-800/60 font-bold px-3 py-1.5 rounded-lg text-[10px] hover:bg-emerald-900 transition-all cursor-pointer"
                        >
                          Подтвердить выплату ✅
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
