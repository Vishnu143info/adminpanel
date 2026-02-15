import React, { useState, useMemo } from "react";
import { 
    Search, 
    Download, 
    Users, 
    Loader, 
    Mail, 
    Phone, 
    IdCard, 
    Gift, 
    ChevronDown, 
    ChevronUp, 
    Ban, 
    CheckCircle, 
    AlertTriangle, 
    Shield, 
    Trash2 
} from 'lucide-react';

// --- Column Configuration ---
const COLUMNS = [
    { key: "name", label: "Customer Name", icon: Users, width: "w-[15%]" },
    { key: "email", label: "Email", icon: Mail, width: "w-[25%]" },
    { key: "contactNo", label: "Contact", icon: Phone, width: "w-[15%]" },
    { key: "customerId", label: "Customer ID", icon: IdCard, width: "w-[15%]" },
    { key: "referralCode", label: "Referral", icon: Gift, width: "w-[15%]" },
    { key: "isBlocked", label: "Status", icon: CheckCircle, width: "w-[10%]" }
];

// --- Main Component ---
const CustomerDirectory = () => {
    
    // 1. SAMPLE DATA (Replacing Firebase)
    const [customers, setCustomers] = useState([
        { id: "u1", name: "Amit Sharma", email: "amit.s@example.com", contactNo: "+91 98765 43210", customerId: "CUST-001", referralCode: "AMIT50", isBlocked: false },
        { id: "u2", name: "Priya Patel", email: "priya.p@wellness.com", contactNo: "+91 87654 32109", customerId: "CUST-002", referralCode: "PRIYA10", isBlocked: true },
        { id: "u3", name: "Rahul Verma", email: "rahul.v88@gmail.com", contactNo: "+91 76543 21098", customerId: "CUST-003", referralCode: "RAHUL99", isBlocked: false },
        { id: "u4", name: "Sneha Reddy", email: "sneha.reddy@corp.in", contactNo: "+91 99887 76655", customerId: "CUST-004", referralCode: "SNEHA20", isBlocked: false },
        { id: "u5", name: "Vikram Singh", email: "v.singh@outlook.com", contactNo: "+91 91234 56789", customerId: "CUST-005", referralCode: "VIKRAM5", isBlocked: false },
    ]);

    // UI States
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(false); // Set to false since data is local
    const [error, setError] = useState(null);
    const [sortField, setSortField] = useState("customerId");
    const [sortDirection, setSortDirection] = useState("desc");
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedCustomerId, setSelectedCustomerId] = useState(null);
    const [processingId, setProcessingId] = useState(null); // Local loading state for buttons

    // 2. LOCAL ACTION HANDLERS
    const toggleBlockStatus = (id) => {
        setProcessingId(id);
        // Simulate a small delay for "attractiveness"
        setTimeout(() => {
            setCustomers(prev => prev.map(cust => 
                cust.id === id ? { ...cust, isBlocked: !cust.isBlocked } : cust
            ));
            setProcessingId(null);
        }, 400);
    };

    const deleteCustomer = () => {
        setProcessingId(selectedCustomerId);
        setTimeout(() => {
            setCustomers(prev => prev.filter(cust => cust.id !== selectedCustomerId));
            setShowDeleteModal(false);
            setSelectedCustomerId(null);
            setProcessingId(null);
        }, 600);
    };

    // 3. SEARCH & SORT LOGIC
    const filteredAndSortedCustomers = useMemo(() => {
        const s = searchTerm.toLowerCase();
        const filtered = customers.filter((customer) => {
            return (
                (customer.name || "").toLowerCase().includes(s) ||
                (customer.email || "").toLowerCase().includes(s) ||
                (customer.contactNo || "").toLowerCase().includes(s) ||
                (customer.customerId || "").toLowerCase().includes(s)
            );
        });

        return filtered.sort((a, b) => {
            const aValue = a[sortField] || "";
            const bValue = b[sortField] || "";
            return sortDirection === "asc" 
                ? aValue.toString().localeCompare(bValue.toString())
                : bValue.toString().localeCompare(aValue.toString());
        });
    }, [customers, searchTerm, sortField, sortDirection]);

    // 4. HELPERS
    const handleSortClick = (field) => {
        if (sortField === field) {
            setSortDirection(sortDirection === "asc" ? "desc" : "asc");
        } else {
            setSortField(field);
            setSortDirection("asc");
        }
    };

    const SortIcon = ({ field }) => {
        if (sortField !== field) return <ChevronDown className="w-4 h-4 opacity-50" />;
        return sortDirection === "asc" ? 
            <ChevronUp className="w-4 h-4 text-indigo-600" /> : 
            <ChevronDown className="w-4 h-4 text-indigo-600" />;
    };

    const getStatusBadge = (isBlocked) => (
        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
            isBlocked ? "bg-red-500 text-white" : "bg-green-500 text-white"
        }`}>
            {isBlocked ? <><Ban className="w-3 h-3" /> Blocked</> : <><CheckCircle className="w-3 h-3" /> Active</>}
        </span>
    );

    const exportToCSV = () => {
        const headers = ["ID", "Name", "Email", "Contact", "Referral", "Status"];
        const rows = filteredAndSortedCustomers.map(c => [
            c.customerId, c.name, c.email, c.contactNo, c.referralCode, c.isBlocked ? "Blocked" : "Active"
        ]);
        const content = [headers, ...rows].map(e => e.join(",")).join("\n");
        const blob = new Blob([content], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "customers.csv";
        link.click();
    };

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            <div className="max-w-full mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                
                {/* --- HEADER --- */}
                <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row md:items-center md:justify-between bg-white">
                    <div>
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-600 rounded-lg">
                                <Users className="w-6 h-6 text-white" />
                            </div>
                            <h1 className="text-2xl font-black text-gray-900 tracking-tight">
                                Customer Directory
                            </h1>
                        </div>
                        <p className="text-gray-500 text-sm mt-1 font-medium">Manage {customers.length} registered members</p>
                    </div>

                    
                </div>

                {/* --- TABLE --- */}
                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="p-20 text-center"><Loader className="animate-spin mx-auto w-10 h-10 text-indigo-500" /></div>
                    ) : filteredAndSortedCustomers.length === 0 ? (
                        <div className="p-20 text-center text-gray-400 font-medium">No results found.</div>
                    ) : (
                        <table className="w-full table-fixed">
                            <thead className="bg-gray-50/50">
                                <tr>
                                    {COLUMNS.map(({ key, label, icon: Icon, width }) => (
                                        <th key={key} className={`p-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest cursor-pointer hover:text-indigo-600 transition-colors ${width}`} onClick={() => handleSortClick(key)}>
                                            <div className="flex items-center gap-2">
                                                <Icon className="w-3.5 h-3.5" />
                                                {label} <SortIcon field={key} />
                                            </div>
                                        </th>
                                    ))}
                                    <th className="p-4 text-center text-xs font-black text-gray-400 w-[12%] uppercase">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredAndSortedCustomers.map((customer) => (
                                    <tr key={customer.id} className={`group hover:bg-indigo-50/30 transition-all ${customer.isBlocked ? 'bg-red-50/40' : ''}`}>
                                        <td className="p-4 font-bold text-gray-800 truncate">{customer.name}</td>
                                        <td className="p-4 text-sm text-gray-600 truncate">{customer.email}</td>
                                        <td className="p-4 text-sm text-gray-500 font-medium">{customer.contactNo}</td>
                                        <td className="p-4">
                                            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-xs font-mono font-bold">
                                                {customer.customerId}
                                            </span>
                                        </td>
                                        <td className="p-4 text-sm font-bold text-indigo-600">{customer.referralCode}</td>
                                        <td className="p-4 text-center">{getStatusBadge(customer.isBlocked)}</td>
                                        <td className="p-4">
                                            <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => toggleBlockStatus(customer.id)}
                                                    className={`p-2 rounded-xl shadow-sm text-white transition-all hover:scale-110 ${customer.isBlocked ? 'bg-blue-500' : 'bg-orange-500'}`}
                                                    title={customer.isBlocked ? "Unblock" : "Block"}
                                                >
                                                    {processingId === customer.id ? <Loader className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
                                                </button>
                                                <button
                                                    onClick={() => { setSelectedCustomerId(customer.id); setShowDeleteModal(true); }}
                                                    className="p-2 rounded-xl bg-gray-900 text-white shadow-sm hover:bg-red-600 hover:scale-110 transition-all"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* --- DELETE MODAL --- */}
                {showDeleteModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
                        <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-sm p-8 text-center animate-in zoom-in-95 duration-200">
                            <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Trash2 className="w-10 h-10" />
                            </div>
                            <h2 className="text-2xl font-black text-gray-900 mb-2">Delete User?</h2>
                            <p className="text-gray-500 mb-8 font-medium">This will permanently remove the customer from the directory.</p>
                            <div className="flex flex-col gap-3">
                                <button
                                    onClick={deleteCustomer}
                                    className="w-full py-4 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 transition-all flex items-center justify-center gap-2"
                                >
                                    {processingId ? <Loader className="w-5 h-5 animate-spin" /> : "Yes, Delete Customer"}
                                </button>
                                <button
                                    onClick={() => setShowDeleteModal(false)}
                                    className="w-full py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold hover:bg-gray-200 transition-all"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CustomerDirectory;