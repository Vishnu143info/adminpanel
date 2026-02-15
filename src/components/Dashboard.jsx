import React from "react";
import { 
  LayoutDashboard, ShoppingBag, Users, BarChart3, 
  Settings, Bell, Search, ArrowUpRight, ArrowDownRight,
  Package, DollarSign, Zap, AlertCircle, CheckCircle2
} from 'lucide-react';

const AdminDashboard = () => {
  // Sample Data for the Stats
  const metrics = {
    totalRevenue: "₹8,42,000",
    totalCustomers: "1,248",
    totalProducts: "452",
    lowStock: 14,
    highStock: 320
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc] font-sans text-slate-900">
      
     
      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 p-8">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Dashboard Overview</h1>
            <p className="text-slate-500 font-medium">Monitoring your business vitals in real-time.</p>
          </div>
          <div className="flex items-center gap-3">
             <button className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-50 transition-all">Download Report</button>
             <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all">+ Add Product</button>
          </div>
        </header>

        {/* --- MAIN KPI SECTION --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <KpiCard 
            title="Total Revenue" 
            value={metrics.totalRevenue} 
            change="+18.4%" 
            up={true} 
            icon={<DollarSign className="text-emerald-600" />} 
            color="bg-emerald-50"
          />
          <KpiCard 
            title="Total Customers" 
            value={metrics.totalCustomers} 
            change="+124 this month" 
            up={true} 
            icon={<Users className="text-blue-600" />} 
            color="bg-blue-50"
          />
          <KpiCard 
            title="Total Products" 
            value={metrics.totalProducts} 
            change="Across 12 categories" 
            up={true} 
            icon={<Package className="text-indigo-600" />} 
            color="bg-indigo-50"
          />
        </div>

        {/* --- STOCK HEALTH SECTION --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Stock Summary Card */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h3 className="text-xl font-black mb-6 flex items-center gap-2">
              Stock Status <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
            </h3>
            
            <div className="space-y-8">
              {/* High Stock Indicator */}
              <div className="flex items-center justify-between p-6 bg-emerald-50/50 border border-emerald-100 rounded-3xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-black text-emerald-800 uppercase tracking-widest">High Stock</p>
                    <p className="text-xs text-emerald-600 font-medium">Optimal availability</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-black text-emerald-700">{metrics.highStock}</p>
                  <p className="text-[10px] font-bold text-emerald-500 uppercase">Items</p>
                </div>
              </div>

              {/* Low Stock Indicator */}
              <div className="flex items-center justify-between p-6 bg-rose-50/50 border border-rose-100 rounded-3xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-rose-600 shadow-sm">
                    <AlertCircle size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-black text-rose-800 uppercase tracking-widest">Low Stock</p>
                    <p className="text-xs text-rose-600 font-medium">Restock suggested</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-black text-rose-700">{metrics.lowStock}</p>
                  <p className="text-[10px] font-bold text-rose-500 uppercase">Critical</p>
                </div>
              </div>
            </div>
          </div>

          {/* Visualization Placeholder */}
          <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-black mb-2">Inventory Health</h3>
              <p className="text-slate-400 text-sm font-medium">Comparison of high vs low stock ratios</p>
            </div>
            
            <div className="py-8">
               <div className="flex justify-between items-end gap-4 h-32">
                  <div className="flex-1 bg-emerald-500 rounded-2xl" style={{height: '90%'}}></div>
                  <div className="flex-1 bg-rose-500 rounded-2xl" style={{height: '15%'}}></div>
                  <div className="flex-1 bg-slate-800 rounded-2xl" style={{height: '40%'}}></div>
               </div>
               <div className="flex justify-between mt-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                  <span>Available</span>
                  <span>Critical</span>
                  <span>Pending</span>
               </div>
            </div>

            <div className="bg-slate-800 p-4 rounded-2xl flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300 tracking-wide">Automatic Restocking</span>
              <div className="w-10 h-5 bg-indigo-500 rounded-full relative">
                <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full shadow-sm"></div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

// Reusable Components
const NavItem = ({ icon, label, active = false }) => (
  <div className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${
    active ? 'bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-200' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
  }`}>
    {icon}
    <span className="text-sm">{label}</span>
  </div>
);

const KpiCard = ({ title, value, change, up, icon, color }) => (
  <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center`}>
        {React.cloneElement(icon, { size: 28 })}
      </div>
      <div className={`flex items-center gap-1 text-xs font-bold ${up ? 'text-emerald-600' : 'text-rose-600'}`}>
        {up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {change}
      </div>
    </div>
    <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">{title}</p>
    <p className="text-3xl font-black text-slate-900 tracking-tight">{value}</p>
  </div>
);

export default AdminDashboard;