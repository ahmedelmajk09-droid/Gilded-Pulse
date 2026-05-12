
"use client";

import { useState } from "react";
import { useFinancialStore } from "@/lib/store";
import { Dashboard } from "@/components/Dashboard";
import { DebtLedger } from "@/components/DebtLedger";
import { WalletManager } from "@/components/WalletManager";
import { BillManager } from "@/components/BillManager";
import { AIAdvisor } from "@/components/AIAdvisor";
import { ForecastTool } from "@/components/ForecastTool";

export default function Home() {
  const store = useFinancialStore();
  const [activeTab, setActiveTab] = useState("home");
  
  // Native Edge-Swipe Navigation Logic
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isRightSwipe = distance < -minSwipeDistance;
    
    // Swipe from left to right (Edge back)
    // touchStart < 100 ensures it only triggers from the left edge
    if (isRightSwipe && activeTab !== "home" && touchStart < 100) {
      setActiveTab("home");
    }
  };

  if (!store.isLoaded) return (
    <div className="flex h-screen w-full items-center justify-center bg-[#020617]">
      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div 
      className="iphone-frame" 
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <div className="content-scroll">
        <div className="view-enter">
          {activeTab === "home" && <Dashboard store={store} onNavigate={setActiveTab} />}
          {activeTab === "debts" && <DebtLedger store={store} onBack={() => setActiveTab('home')} />}
          {activeTab === "wallet" && <WalletManager store={store} onBack={() => setActiveTab('home')} />}
          {activeTab === "bills" && <BillManager store={store} onBack={() => setActiveTab('home')} />}
          {activeTab === "advisor" && <AIAdvisor store={store} onBack={() => setActiveTab('home')} />}
          {activeTab === "forecast" && <ForecastTool store={store} onBack={() => setActiveTab('home')} />}
        </div>
      </div>
    </div>
  );
}
