import React, { useState, useEffect } from "react";
import { RefreshCw } from 'lucide-react'; // Added for the auto-generate icon

const AddProduct = () => {
  const [products, setProducts] = useState([]);
  const [productId, setProductId] = useState(""); // New state for ID
  const [name, setName] = useState("");
  const [variantType, setVariantType] = useState("");
  const [variantValue, setVariantValue] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  useEffect(() => {
    const savedProducts = localStorage.getItem("products");
    if (savedProducts) setProducts(JSON.parse(savedProducts));
  }, []);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  // Function to generate a random ID
  const generateId = () => {
    const random = Math.floor(1000 + Math.random() * 9000);
    setProductId(`PRD-${random}`);
  };

  const handleAdd = () => {
    if (!productId || !name || !variantType || !variantValue || !price || !stock) {
      alert("Please fill all fields, including Product ID!");
      return;
    }
    const newProduct = {
      id: productId, // Using the manual/generated ID
      internalId: Date.now().toString(),
      name,
      variants: [{ type: variantType, value: Number(variantValue), price: Number(price), stock: Number(stock) }],
    };
    setProducts([newProduct, ...products]);
    resetForm();
    alert("Product synced to inventory.");
  };

  const resetForm = () => {
    setProductId(""); setName(""); setVariantType(""); setVariantValue(""); setPrice(""); setStock("");
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-white overflow-hidden">
      
      {/* LEFT PANEL */}
      <div className="w-full md:w-[40%] bg-[#0f172a] p-10 md:p-16 flex flex-col justify-between text-white relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-500 rounded-full blur-[120px]"></div>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-xl">P</div>
            <span className="text-xl font-bold tracking-tight">STOCKMASTER</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Inventory <br /> 
            <span className="text-blue-500">Simplified.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-sm">
            Add your latest products to the global catalog with real-time stock tracking.
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-6 pt-10 border-t border-gray-800">
          <div>
            <p className="text-3xl font-bold">{products.length}</p>
            <p className="text-sm text-gray-500 uppercase tracking-widest">Total Items</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-green-400">Live</p>
            <p className="text-sm text-gray-500 uppercase tracking-widest">System Status</p>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-full md:w-[60%] h-full bg-gray-50 p-10 md:p-24 flex items-center justify-center">
        <div className="w-full max-w-2xl">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Product Details</h2>
            <p className="text-gray-500">Complete the information below to register your item.</p>
          </div>

          <div className="space-y-8">
            
            {/* PRODUCT ID & NAME ROW */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Product ID */}
                <div className="group md:col-span-1">
                    <label className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 group-focus-within:text-blue-600 transition-colors">
                        Product ID
                        <button onClick={generateId} className="text-blue-500 hover:text-blue-700 flex items-center gap-1 normal-case tracking-normal">
                            <RefreshCw size={12} /> Auto
                        </button>
                    </label>
                    <input
                        type="text"
                        value={productId}
                        onChange={(e) => setProductId(e.target.value)}
                        placeholder="PRD-XXXX"
                        className="w-full bg-transparent border-b-2 border-gray-200 py-3 text-lg font-mono outline-none focus:border-blue-600 transition-all placeholder:text-gray-300"
                    />
                </div>

                {/* Product Name */}
                <div className="group md:col-span-2">
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 group-focus-within:text-blue-600 transition-colors">
                        Product Name
                    </label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter formal product title..."
                        className="w-full bg-transparent border-b-2 border-gray-200 py-3 text-lg outline-none focus:border-blue-600 transition-all placeholder:text-gray-300"
                    />
                </div>
            </div>

            {/* UNIT & VALUE ROW */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="group">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 group-focus-within:text-blue-600 transition-colors">
                  Unit Type
                </label>
                <select
                  value={variantType}
                  onChange={(e) => setVariantType(e.target.value)}
                  className="w-full bg-transparent border-b-2 border-gray-200 py-3 text-lg outline-none focus:border-blue-600 transition-all cursor-pointer"
                >
                  <option value="">Select Unit</option>
                  <option value="gram">Grams (g)</option>
                  <option value="liter">Liters (L)</option>
                  <option value="piece">Pieces (pc)</option>
                </select>
              </div>

              <div className="group">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 group-focus-within:text-blue-600 transition-colors">
                  Value Amount
                </label>
                <input
                  type="number"
                  value={variantValue}
                  onChange={(e) => setVariantValue(e.target.value)}
                  placeholder="0"
                  className="w-full bg-transparent border-b-2 border-gray-200 py-3 text-lg outline-none focus:border-blue-600 transition-all"
                />
              </div>
            </div>

            {/* PRICE & STOCK ROW */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="group">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 group-focus-within:text-blue-600 transition-colors">
                  Unit Price (₹)
                </label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-transparent border-b-2 border-gray-200 py-3 text-lg outline-none focus:border-blue-600 transition-all"
                />
              </div>

              <div className="group">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 group-focus-within:text-blue-600 transition-colors">
                  Available Stock
                </label>
                <input
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  placeholder="0"
                  className="w-full bg-transparent border-b-2 border-gray-200 py-3 text-lg outline-none focus:border-blue-600 transition-all"
                />
              </div>
            </div>

            {/* BUTTONS */}
            <div className="pt-10 flex items-center gap-6">
              <button
                onClick={handleAdd}
                className="px-12 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full shadow-xl shadow-blue-200 transition-all hover:-translate-y-1 active:scale-95"
              >
                Save Product
              </button>
              <button
                onClick={resetForm}
                className="text-gray-400 hover:text-red-500 font-semibold transition-colors"
              >
                Discard
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;