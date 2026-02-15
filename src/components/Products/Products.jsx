import React, { useState } from "react";

const ViewProduct = () => {
  const [products] = useState([
    { id: "1", name: "Premium Basmati Rice", type: "gram", value: 500, price: 60, stock: 45, icon: "https://cdn-icons-png.flaticon.com/512/5029/5029193.png" },
    { id: "2", name: "Fresh Farm Milk", type: "liter", value: 1, price: 50, stock: 8, icon: "https://cdn-icons-png.flaticon.com/512/2405/2405479.png" },
    { id: "3", name: "Organic Green Tea", type: "gram", value: 250, price: 120, stock: 15, icon: "https://cdn-icons-png.flaticon.com/512/2405/2405524.png" },
    { id: "4", name: "Whole Wheat Flour", type: "gram", value: 1000, price: 45, stock: 0, icon: "https://cdn-icons-png.flaticon.com/512/5029/5029236.png" },
  ]);

  const [selectedProduct, setSelectedProduct] = useState(null);

  const renderUnit = (type, value) => {
    const units = { gram: "g", liter: "L", length: "cm", piece: "pc" };
    return `${value}${units[type] || ""}`;
  };

  return (
    <div className="min-h-screen bg-[#fcfcfd] p-6 md:p-12 font-sans text-slate-900 relative overflow-x-hidden">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Area */}
        <header className="flex items-end justify-between mb-10">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-slate-800">Inventory</h1>
            <p className="text-slate-500 font-medium">Real-time product stock tracking</p>
          </div>
          <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-100 text-right">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] block mb-1">Catalog Size</span>
            <span className="text-2xl font-bold text-blue-600">{products.length} <span className="text-sm text-slate-400">Items</span></span>
          </div>
        </header>

        {/* The List Container */}
        <div className="space-y-4">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="group bg-white border border-slate-100 p-4 pr-6 rounded-[2rem] flex items-center justify-between hover:border-blue-400 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300"
            >
              {/* Left Side: Product Info */}
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center p-3 group-hover:bg-blue-50 transition-colors">
                  <img 
                    src={product.icon} 
                    alt={product.name} 
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-slate-800 tracking-tight">{product.name}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md uppercase tracking-wider">
                       {renderUnit(product.type, product.value)}
                    </span>
                    <span className="text-slate-300">|</span>
                    <span className="text-sm font-semibold text-slate-400 font-mono">ID: {product.id.padStart(3, '0')}</span>
                  </div>
                </div>
              </div>

              {/* Right Side: Price, Stock & Button */}
              <div className="flex items-center gap-10">
                <div className="hidden md:block text-right">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Unit Price</p>
                  <p className="font-black text-slate-900 text-lg">₹{product.price}</p>
                </div>

                <div className="min-w-[120px] text-right">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Availability</p>
                  <div className="flex items-center justify-end gap-2">
                    <span className={`text-sm font-bold ${
                      product.stock === 0 ? 'text-red-500' : 
                      product.stock < 10 ? 'text-amber-500' : 'text-emerald-500'
                    }`}>
                      {product.stock === 0 ? 'Out of Stock' : `${product.stock} Units`}
                    </span>
                    <div className={`w-2 h-2 rounded-full ${
                      product.stock === 0 ? 'bg-red-500 animate-pulse' : 
                      product.stock < 10 ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}></div>
                  </div>
                </div>

                {/* View Button */}
                <button 
                  onClick={() => setSelectedProduct(product)}
                  className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95 flex items-center gap-2"
                >
                  View Detail
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DETAILED VIEW MODAL OVERLAY */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-white h-full rounded-[2.5rem] shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-8 flex-1">
              <button 
                onClick={() => setSelectedProduct(null)}
                className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center mb-8 hover:bg-red-50 hover:text-red-500 transition-colors"
              >
                ✕
              </button>

              <div className="text-center mb-8">
                <img src={selectedProduct.icon} alt="" className="w-32 h-32 mx-auto mb-4 object-contain" />
                <h2 className="text-3xl font-black text-slate-800">{selectedProduct.name}</h2>
                <p className="text-blue-600 font-bold uppercase tracking-widest text-xs mt-2">Category: General Grains</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-10">
                <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center">
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Price</p>
                   <p className="text-2xl font-black text-slate-800 font-mono">₹{selectedProduct.price}</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center">
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Packaging</p>
                   <p className="text-2xl font-black text-slate-800">{renderUnit(selectedProduct.type, selectedProduct.value)}</p>
                </div>
              </div>

              <div className="mt-8 p-6 bg-slate-900 rounded-3xl text-white">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-bold">Current Stock Level</span>
                  <span className="text-2xl font-black">{selectedProduct.stock}</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full mt-4 overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${selectedProduct.stock > 10 ? 'bg-emerald-500' : 'bg-amber-500'}`} 
                    style={{width: `${Math.min(selectedProduct.stock, 100)}%`}}
                  ></div>
                </div>
              </div>
            </div>
            
            <div className="p-8">
              <button 
                onClick={() => setSelectedProduct(null)}
                className="w-full py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-colors"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewProduct;