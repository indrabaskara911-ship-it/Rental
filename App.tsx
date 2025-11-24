import React, { useState, useEffect, useCallback } from 'react';
import { Page, Equipment, Customer, Review } from './types';
import { INITIAL_EQUIPMENT, INITIAL_CUSTOMERS, INITIAL_REVIEWS } from './constants';
import { getCampingAdvice, analyzeFeedback } from './services/geminiService';
import { 
  Home, 
  User, 
  ShoppingBag, 
  Settings, 
  Plus, 
  Star, 
  MapPin, 
  Phone, 
  Mail,
  Tent,
  Search,
  Send
} from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

// --- Components ---

const Navbar: React.FC<{ currentPage: Page; setPage: (page: Page) => void }> = ({ currentPage, setPage }) => {
  return (
    <nav className="sticky top-0 z-50 bg-nature-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => setPage(Page.HOME)}>
            <Tent className="h-8 w-8 text-nature-300 mr-2" />
            <span className="font-bold text-xl tracking-tight">KINETIK OUTDOORENT</span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavButton active={currentPage === Page.HOME} onClick={() => setPage(Page.HOME)} icon={<Home size={18} />}>Beranda</NavButton>
              <NavButton active={currentPage === Page.SHOP_PROFILE} onClick={() => setPage(Page.SHOP_PROFILE)} icon={<ShoppingBag size={18} />}>Profil Toko</NavButton>
              <NavButton active={currentPage === Page.CUSTOMER_PROFILE} onClick={() => setPage(Page.CUSTOMER_PROFILE)} icon={<User size={18} />}>Pelanggan</NavButton>
              <NavButton active={currentPage === Page.ADMIN} onClick={() => setPage(Page.ADMIN)} icon={<Settings size={18} />}>Admin</NavButton>
            </div>
          </div>
          <div className="md:hidden flex space-x-2">
             <button onClick={() => setPage(Page.HOME)} className={`p-2 rounded-md ${currentPage === Page.HOME ? 'bg-nature-700' : ''}`}><Home size={20} /></button>
             <button onClick={() => setPage(Page.SHOP_PROFILE)} className={`p-2 rounded-md ${currentPage === Page.SHOP_PROFILE ? 'bg-nature-700' : ''}`}><ShoppingBag size={20} /></button>
             <button onClick={() => setPage(Page.CUSTOMER_PROFILE)} className={`p-2 rounded-md ${currentPage === Page.CUSTOMER_PROFILE ? 'bg-nature-700' : ''}`}><User size={20} /></button>
             <button onClick={() => setPage(Page.ADMIN)} className={`p-2 rounded-md ${currentPage === Page.ADMIN ? 'bg-nature-700' : ''}`}><Settings size={20} /></button>
          </div>
        </div>
      </div>
    </nav>
  );
};

const NavButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode; icon: React.ReactNode }> = ({ active, onClick, children, icon }) => (
  <button
    onClick={onClick}
    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
      active
        ? 'bg-nature-900 text-white'
        : 'text-nature-100 hover:bg-nature-700 hover:text-white'
    }`}
  >
    {icon}
    {children}
  </button>
);

// --- Pages ---

const HomePage: React.FC<{ equipment: Equipment[] }> = ({ equipment }) => {
  const [advice, setAdvice] = useState<string>("");
  const [query, setQuery] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleAskAI = async () => {
    if (!query.trim()) return;
    setLoading(true);
    const result = await getCampingAdvice(query);
    setAdvice(result);
    setLoading(false);
  };

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <div className="relative bg-nature-700 py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
             <img src="https://picsum.photos/1920/1080?grayscale" alt="Camping background" className="w-full h-full object-cover" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Jelajahi Alam Tanpa Batas
          </h1>
          <p className="mt-6 text-lg leading-8 text-nature-100">
            Sewa perlengkapan camping dan pendakian berkualitas tinggi bersama KINETIK OUTDOORENT. Mudah, murah, dan terpercaya.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a href="#catalog" className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-nature-600 shadow-sm hover:bg-nature-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Lihat Katalog
            </a>
          </div>
        </div>
      </div>

      {/* AI Assistant Section */}
      <div className="max-w-4xl mx-auto px-4 mt-12">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-nature-100">
          <h2 className="text-2xl font-bold text-nature-800 flex items-center gap-2 mb-4">
            <Star className="text-yellow-400 fill-current" /> Asisten Pendaki AI
          </h2>
          <p className="text-gray-600 mb-4">Bingung mau bawa apa ke Gunung Prau? Atau butuh tips mendirikan tenda saat hujan? Tanya Asisten AI kami!</p>
          
          <div className="flex gap-2 mb-4">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Contoh: Tips mendaki untuk pemula..."
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-nature-500 outline-none"
              onKeyDown={(e) => e.key === 'Enter' && handleAskAI()}
            />
            <button 
              onClick={handleAskAI} 
              disabled={loading}
              className="bg-nature-600 text-white px-6 py-3 rounded-lg hover:bg-nature-700 disabled:opacity-50 flex items-center gap-2"
            >
              {loading ? 'Berpikir...' : <><Send size={18} /> Tanya</>}
            </button>
          </div>
          
          {advice && (
            <div className="bg-nature-50 p-4 rounded-lg border border-nature-200 animate-fade-in">
              <p className="text-nature-900 whitespace-pre-wrap">{advice}</p>
            </div>
          )}
        </div>
      </div>

      {/* Catalog Section */}
      <div id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Katalog Alat</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {equipment.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100 flex flex-col">
              <img src={item.image} alt={item.name} className="h-48 w-full object-cover" />
              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <span className="inline-flex items-center rounded-full bg-nature-100 px-2 py-1 text-xs font-medium text-nature-700">
                    {item.category}
                  </span>
                  <span className={`text-xs font-medium ${item.available ? 'text-green-600' : 'text-red-500'}`}>
                    {item.available ? 'Tersedia' : 'Disewa'}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.name}</h3>
                <p className="text-gray-500 text-sm mb-4 flex-1">{item.description}</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-lg font-bold text-nature-700">Rp {item.price.toLocaleString()}<span className="text-sm text-gray-500 font-normal">/hari</span></span>
                  <button 
                    disabled={!item.available}
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${
                      item.available 
                      ? 'bg-nature-600 text-white hover:bg-nature-700' 
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    Sewa Sekarang
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ShopProfilePage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="h-48 bg-nature-600 relative">
          <img src="https://picsum.photos/1200/400?blur=2" className="w-full h-full object-cover opacity-50" alt="Shop Header" />
          <div className="absolute bottom-0 left-0 p-8">
            <h1 className="text-4xl font-bold text-white drop-shadow-md">KINETIK OUTDOORENT</h1>
            <p className="text-nature-100 mt-2">Solusi Peralatan Outdoor Terlengkap di Subang</p>
          </div>
        </div>
        
        <div className="p-8 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Tentang Kami</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              KINETIK OUTDOORENT hadir untuk memenuhi kebutuhan petualangan Anda. 
              Kami menyediakan berbagai macam alat camping dan pendakian mulai dari tenda, carrier, hingga perlengkapan masak dengan harga terjangkau dan kondisi terawat.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-700">
                <MapPin className="text-nature-600" />
                <span>Sengon, Sukamandijaya, Ciasem, Subang</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Phone className="text-nature-600" />
                <span>+62 812-3456-7890</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Mail className="text-nature-600" />
                <span>indra@kinetikoutdoorent.com</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Jam Operasional</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-600">Senin - Jumat</span>
                <span className="font-medium text-nature-700">09:00 - 20:00</span>
              </li>
              <li className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-600">Sabtu</span>
                <span className="font-medium text-nature-700">08:00 - 21:00</span>
              </li>
              <li className="flex justify-between pb-2">
                <span className="text-gray-600">Minggu</span>
                <span className="font-medium text-nature-700">08:00 - 18:00</span>
              </li>
            </ul>
            <div className="mt-6">
              <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 overflow-hidden relative">
                <MapPin className="text-nature-600 absolute" size={32} />
                <span className="mt-8 text-xs">Lokasi di Maps (Subang)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CustomerProfilePage: React.FC = () => {
  // Mock user logged in as 'Budi Santoso' (c1)
  const user = INITIAL_CUSTOMERS[0];
  const activeRentals = [INITIAL_EQUIPMENT[0]]; // Mock rental

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="grid md:grid-cols-3 gap-8">
        {/* Sidebar Profile */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
            <div className="w-24 h-24 bg-nature-100 rounded-full mx-auto mb-4 flex items-center justify-center text-nature-700">
              <User size={40} />
            </div>
            <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
            <p className="text-sm text-gray-500 mb-4">Member sejak 2023</p>
            
            <div className="text-left space-y-3 mt-6 pt-6 border-t border-gray-100">
              <div className="text-sm">
                <span className="block text-gray-500 text-xs">Email</span>
                <span className="font-medium text-gray-800">{user.email}</span>
              </div>
              <div className="text-sm">
                <span className="block text-gray-500 text-xs">No. Telepon</span>
                <span className="font-medium text-gray-800">{user.phone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="md:col-span-2 space-y-6">
          {/* Active Rentals */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Tent size={20} className="text-nature-600" />
              Sewa Aktif
            </h3>
            {activeRentals.length > 0 ? (
              <div className="space-y-4">
                {activeRentals.map(item => (
                  <div key={item.id} className="flex gap-4 bg-nature-50 p-4 rounded-lg border border-nature-100">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
                    <div>
                      <h4 className="font-semibold text-gray-900">{item.name}</h4>
                      <p className="text-sm text-gray-600">{item.category}</p>
                      <p className="text-sm font-medium text-nature-700 mt-1">Kembali: 25 Okt 2023</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">Tidak ada sewa aktif saat ini.</p>
            )}
          </div>

          {/* History Placeholder */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
             <h3 className="text-lg font-bold text-gray-900 mb-4">Riwayat Sewa</h3>
             <p className="text-gray-500 text-sm">Menampilkan 3 transaksi terakhir.</p>
             <div className="mt-4 space-y-3">
                <div className="flex justify-between items-center border-b pb-2">
                   <span className="text-gray-800 font-medium">Paket Hemat 4 Orang</span>
                   <span className="text-sm text-gray-500">10 Jan 2023</span>
                </div>
                <div className="flex justify-between items-center border-b pb-2">
                   <span className="text-gray-800 font-medium">Carrier 60L x 2</span>
                   <span className="text-sm text-gray-500">15 Feb 2023</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminPage: React.FC<{
  customers: Customer[];
  setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>;
  reviews: Review[];
  setReviews: React.Dispatch<React.SetStateAction<Review[]>>;
}> = ({ customers, setCustomers, reviews, setReviews }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'customers' | 'reviews'>('dashboard');
  const [newCustomer, setNewCustomer] = useState({ name: '', phone: '', email: '' });
  const [newReview, setNewReview] = useState({ customerId: '', rating: 5, comment: '' });
  const [aiAnalysis, setAiAnalysis] = useState<string>("");
  const [analyzing, setAnalyzing] = useState(false);

  // --- Admin Actions ---

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    const customer: Customer = {
      id: `c${Date.now()}`,
      ...newCustomer,
      joinDate: new Date().toISOString().split('T')[0],
      activeRentals: 0
    };
    setCustomers([...customers, customer]);
    setNewCustomer({ name: '', phone: '', email: '' });
    alert("Pelanggan berhasil ditambahkan!");
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    const review: Review = {
      id: `r${Date.now()}`,
      ...newReview,
      date: new Date().toISOString().split('T')[0]
    };
    setReviews([review, ...reviews]);
    setNewReview({ customerId: '', rating: 5, comment: '' });
    alert("Penilaian berhasil disimpan!");
  };

  const handleAnalyzeReviews = async () => {
    setAnalyzing(true);
    const reviewTexts = reviews.map(r => `Rating ${r.rating}/5: ${r.comment}`);
    const result = await analyzeFeedback(reviewTexts);
    setAiAnalysis(result);
    setAnalyzing(false);
  };

  // --- Charts Data ---
  const ratingsData = [
    { name: '5 Bintang', value: reviews.filter(r => r.rating === 5).length },
    { name: '4 Bintang', value: reviews.filter(r => r.rating === 4).length },
    { name: '3 Bintang', value: reviews.filter(r => r.rating === 3).length },
    { name: '2 Bintang', value: reviews.filter(r => r.rating === 2).length },
    { name: '1 Bintang', value: reviews.filter(r => r.rating === 1).length },
  ].filter(d => d.value > 0);

  const COLORS = ['#22c55e', '#84cc16', '#eab308', '#f97316', '#ef4444'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
      <div className="flex justify-between items-end mb-8 border-b border-gray-200 pb-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500 mt-1">Selamat datang kembali, <span className="font-bold text-nature-700">Indra Baskara</span></p>
        </div>
        <div className="text-sm text-gray-500 bg-gray-50 px-3 py-1 rounded-full border border-gray-200">
          Owner Access
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Admin Sidebar Navigation */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`w-full text-left px-6 py-4 font-medium flex items-center gap-3 ${activeTab === 'dashboard' ? 'bg-nature-50 text-nature-700 border-l-4 border-nature-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <ShoppingBag size={18} /> Dashboard
            </button>
            <button 
              onClick={() => setActiveTab('customers')}
              className={`w-full text-left px-6 py-4 font-medium flex items-center gap-3 ${activeTab === 'customers' ? 'bg-nature-50 text-nature-700 border-l-4 border-nature-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <User size={18} /> Kelola Pelanggan
            </button>
            <button 
              onClick={() => setActiveTab('reviews')}
              className={`w-full text-left px-6 py-4 font-medium flex items-center gap-3 ${activeTab === 'reviews' ? 'bg-nature-50 text-nature-700 border-l-4 border-nature-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <Star size={18} /> Penilaian & Kepuasan
            </button>
          </div>
        </aside>

        {/* Admin Content Area */}
        <main className="flex-1">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                   <h3 className="text-gray-500 text-sm font-medium uppercase">Total Pelanggan</h3>
                   <p className="text-3xl font-bold text-gray-900 mt-2">{customers.length}</p>
                 </div>
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                   <h3 className="text-gray-500 text-sm font-medium uppercase">Rata-rata Rating</h3>
                   <p className="text-3xl font-bold text-gray-900 mt-2">{(reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)}</p>
                 </div>
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                   <h3 className="text-gray-500 text-sm font-medium uppercase">Ulasan Masuk</h3>
                   <p className="text-3xl font-bold text-gray-900 mt-2">{reviews.length}</p>
                 </div>
               </div>
               
               <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-80">
                 <h3 className="text-lg font-bold text-gray-900 mb-4">Distribusi Kepuasan Pelanggan</h3>
                 <ResponsiveContainer width="100%" height="100%">
                   <PieChart>
                     <Pie
                       data={ratingsData}
                       cx="50%"
                       cy="50%"
                       innerRadius={60}
                       outerRadius={80}
                       fill="#8884d8"
                       paddingAngle={5}
                       dataKey="value"
                     >
                       {ratingsData.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                       ))}
                     </Pie>
                     <Tooltip />
                   </PieChart>
                 </ResponsiveContainer>
               </div>
            </div>
          )}

          {activeTab === 'customers' && (
            <div className="space-y-8">
              {/* Form Tambah Pelanggan */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Plus className="text-nature-600" /> Tambah Pelanggan Baru
                </h3>
                <form onSubmit={handleAddCustomer} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Nama Lengkap"
                    value={newCustomer.name}
                    onChange={e => setNewCustomer({ ...newCustomer, name: e.target.value })}
                    className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-nature-500 outline-none"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="No. Telepon"
                    value={newCustomer.phone}
                    onChange={e => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                    className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-nature-500 outline-none"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email"
                    value={newCustomer.email}
                    onChange={e => setNewCustomer({ ...newCustomer, email: e.target.value })}
                    className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-nature-500 outline-none md:col-span-2"
                  />
                  <button type="submit" className="md:col-span-2 bg-nature-600 text-white py-3 rounded-lg hover:bg-nature-700 font-medium">
                    Simpan Data Pelanggan
                  </button>
                </form>
              </div>

              {/* Tabel Pelanggan */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                 <table className="w-full text-left border-collapse">
                   <thead className="bg-gray-50">
                     <tr>
                       <th className="p-4 font-semibold text-gray-600 text-sm">Nama</th>
                       <th className="p-4 font-semibold text-gray-600 text-sm">Telepon</th>
                       <th className="p-4 font-semibold text-gray-600 text-sm">Bergabung</th>
                       <th className="p-4 font-semibold text-gray-600 text-sm">Sewa Aktif</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100">
                     {customers.map(c => (
                       <tr key={c.id} className="hover:bg-gray-50">
                         <td className="p-4 text-gray-800 font-medium">{c.name}</td>
                         <td className="p-4 text-gray-600 text-sm">{c.phone}</td>
                         <td className="p-4 text-gray-600 text-sm">{c.joinDate}</td>
                         <td className="p-4 text-gray-800 text-center">
                            <span className={`px-2 py-1 rounded-full text-xs ${c.activeRentals > 0 ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                              {c.activeRentals}
                            </span>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-8">
              {/* Form Penilaian */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Input Penilaian Kepuasan (Manual)</h3>
                <form onSubmit={handleAddReview} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Pelanggan</label>
                    <select 
                      required 
                      value={newReview.customerId}
                      onChange={e => setNewReview({...newReview, customerId: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-nature-500 outline-none"
                    >
                      <option value="">Pilih Pelanggan...</option>
                      {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Rating (1-5)</label>
                    <div className="flex gap-4">
                      {[1, 2, 3, 4, 5].map(star => (
                        <label key={star} className="flex items-center cursor-pointer">
                          <input 
                            type="radio" 
                            name="rating" 
                            value={star}
                            checked={newReview.rating === star}
                            onChange={() => setNewReview({...newReview, rating: star})}
                            className="mr-2 accent-nature-600"
                          />
                          <Star size={20} className={star <= newReview.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Komentar</label>
                     <textarea
                        required
                        rows={3}
                        value={newReview.comment}
                        onChange={e => setNewReview({...newReview, comment: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-nature-500 outline-none"
                        placeholder="Tulis ulasan pelanggan..."
                     />
                  </div>
                  <button type="submit" className="w-full bg-nature-600 text-white py-3 rounded-lg hover:bg-nature-700 font-medium">
                    Simpan Penilaian
                  </button>
                </form>
              </div>

              {/* AI Analysis */}
              <div className="bg-gradient-to-r from-nature-50 to-emerald-50 p-6 rounded-xl border border-nature-100">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-nature-800 flex items-center gap-2">
                    <Search size={20} /> Analisis Sentimen AI
                  </h3>
                  <button 
                    onClick={handleAnalyzeReviews}
                    disabled={analyzing}
                    className="text-sm bg-white text-nature-700 border border-nature-200 px-4 py-2 rounded-lg hover:bg-nature-100 disabled:opacity-50"
                  >
                    {analyzing ? 'Menganalisis...' : 'Analisis Sekarang'}
                  </button>
                </div>
                {aiAnalysis ? (
                  <div className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
                    {aiAnalysis}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 italic">Klik tombol analisis untuk mendapatkan ringkasan sentimen ulasan dari AI.</p>
                )}
              </div>

              {/* Daftar Ulasan */}
              <div className="space-y-4">
                {reviews.map(r => {
                  const customerName = customers.find(c => c.id === r.customerId)?.name || 'Unknown';
                  return (
                    <div key={r.id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-bold text-gray-900">{customerName}</span>
                        <span className="text-xs text-gray-500">{r.date}</span>
                      </div>
                      <div className="flex mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} className={i < r.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
                        ))}
                      </div>
                      <p className="text-gray-600 text-sm">"{r.comment}"</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

// --- Main App ---

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  
  // Global State
  const [equipment] = useState<Equipment[]>(INITIAL_EQUIPMENT);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);

  // Render specific page content
  const renderPage = () => {
    switch (currentPage) {
      case Page.HOME:
        return <HomePage equipment={equipment} />;
      case Page.SHOP_PROFILE:
        return <ShopProfilePage />;
      case Page.CUSTOMER_PROFILE:
        return <CustomerProfilePage />;
      case Page.ADMIN:
        return (
          <AdminPage 
            customers={customers} 
            setCustomers={setCustomers}
            reviews={reviews}
            setReviews={setReviews}
          />
        );
      default:
        return <HomePage equipment={equipment} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar currentPage={currentPage} setPage={setCurrentPage} />
      <main className="animate-fade-in">
        {renderPage()}
      </main>
      <footer className="bg-nature-900 text-nature-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; 2023 KINETIK OUTDOORENT. Salam Lestari.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;