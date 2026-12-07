"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [allCars, setAllCars] = useState([]);
  const [cat, setCat] = useState("All");
  const [selected, setSelected] = useState(null);
  const [mainImg, setMainImg] = useState(0);
  const [showUpload, setShowUpload] = useState(false);
  const [showCat, setShowCat] = useState(false);
  const [fav, setFav] = useState([]);
  const [tab, setTab] = useState("Overview");

  // UPLOAD FORM
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [uploadCat, setUploadCat] = useState("");
  const [desc, setDesc] = useState("");
  const [pickedImages, setPickedImages] = useState([]);
  // NEW DETAILS FIELDS
  const [mileage, setMileage] = useState("");
  const [transmission, setTransmission] = useState("Automatic");
  const [fuel, setFuel] = useState("Diesel");
  const [drive, setDrive] = useState("4x4 • AWD");
  const [seats, setSeats] = useState("5 Seats");
  const [color, setColor] = useState("Dark Gray");
  const [location, setLocation] = useState("Sukuta");

  // AUTH
  const [currentUser, setCurrentUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPass, setAuthPass] = useState("");

  const OWNER_EMAIL = "taslim@autos.com";
  const OWNER_PASS = "taslim123";
  const isOwner = currentUser?.isOwner === true;

  useEffect(() => {
    const saved = localStorage.getItem("my-shop-cars");
    if (saved) setAllCars(JSON.parse(saved));
    const savedUser = localStorage.getItem("taslim-user");
    if (savedUser) setCurrentUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    if (allCars.length > 0) localStorage.setItem("my-shop-cars", JSON.stringify(allCars));
  }, [allCars]);

  const doSignup = () => {
    if (!authName || !authEmail || !authPass) return alert("Fill Name, Email, Password");
    const users = JSON.parse(localStorage.getItem("taslim-users") || "[]");
    if (users.find(u => u.email === authEmail.toLowerCase())) return alert("This email already has account. Please Login.");
    const newUser = { name: authName, email: authEmail.toLowerCase(), pass: authPass, isOwner: false };
    users.push(newUser);
    localStorage.setItem("taslim-users", JSON.stringify(users));
    localStorage.setItem("taslim-user", JSON.stringify(newUser));
    setCurrentUser(newUser);
    setShowAuth(false); setAuthName(""); setAuthEmail(""); setAuthPass("");
    alert(`Welcome ${newUser.name} ✅`);
  };

  const doLogin = () => {
    if (!authEmail || !authPass) return alert("Fill Email and Password");
    if (authEmail.toLowerCase() === OWNER_EMAIL && authPass === OWNER_PASS) {
      const owner = { name: "Taslim - Owner", email: OWNER_EMAIL, isOwner: true };
      localStorage.setItem("taslim-user", JSON.stringify(owner));
      setCurrentUser(owner);
      setShowAuth(false); setAuthEmail(""); setAuthPass("");
      alert("Welcome Owner! Upload button is now visible ✅");
      return;
    }
    const users = JSON.parse(localStorage.getItem("taslim-users") || "[]");
    const found = users.find(u => u.email === authEmail.toLowerCase() && u.pass === authPass);
    if (!found) return alert("Wrong email or password. Or Sign Up first.");
    localStorage.setItem("taslim-user", JSON.stringify(found));
    setCurrentUser(found);
    setShowAuth(false); setAuthEmail(""); setAuthPass("");
    alert(`Welcome back ${found.name} ✅`);
  };

  const doLogout = () => { localStorage.removeItem("taslim-user"); setCurrentUser(null); setShowUpload(false); };

  const dynamicCategories = ["All", ...new Set(allCars.map(c => c.category).filter(Boolean))];
  const filtered = cat === "All" ? allCars : allCars.filter(c => c.category === cat);

  const handlePickImages = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 5) return alert("Max 5 pictures");
    const readers = files.map((file) => new Promise((resolve) => {
      const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.readAsDataURL(file);
    }));
    Promise.all(readers).then((imgs) => setPickedImages(imgs));
  };

  const doUpload = () => {
    if (!isOwner) return alert("Only Owner can upload");
    if (!name || !price) return alert("Fill Name and Price");
    if (!uploadCat) return alert("Please type Category");
    if (pickedImages.length === 0) return alert("Please pick at least 1 picture");
    const newCar = {
      id: Date.now(), name: name.trim(), brand: brand || "2024",
      price: Number(price), category: uploadCat.trim(),
      desc: desc || "Clean car, ready for delivery.",
      images: pickedImages, img: pickedImages[0],
      mileage: mileage || "45,000 km", transmission, fuel, drive,
      seats, color, location: location || "Sukuta",
    };
    setAllCars([newCar, ...allCars]);
    setShowUpload(false);
    setName(""); setBrand(""); setPrice(""); setUploadCat(""); setDesc(""); setPickedImages(""); setPickedImages([]); setMileage(""); setLocation("");
    setCat(newCar.category);
    alert(`Car Added to ${newCar.category} ✅`);
  };

  // ============ CAR DETAILS PAGE - LIKE YOUR SCREENSHOT ============
  if (selected) {
    const isFav = fav.includes(selected.id);
    const exterior = selected.images.slice(0, 3);
    const interior = selected.images.length > 3 ? selected.images.slice(3) : selected.images.slice(0, 3);
    const gallery = selected.images;
    const monthly = Math.round(selected.price / 50);
    return (
      <div className="min-h-screen bg-white pb-28">
        {/* TOP BAR */}
        <div className="sticky top-0 z-20 bg-white px-4 py-3 flex justify-between items-center">
          <button onClick={() => setSelected(null)} className="text-2xl font-bold">←</button>
          <h1 className="text-xl font-extrabold text-[#0A1930]">Car Details</h1>
          <div className="flex gap-4 text-2xl">
            <button onClick={() => setFav(isFav ? fav.filter(id => id !== selected.id) : [...fav, selected.id])}>{isFav ? "❤️" : "♡"}</button>
            <button onClick={() => { navigator.clipboard?.writeText(window.location.href); alert("Link copied! Share it"); }}>⤴️</button>
          </div>
        </div>

        <div className="px-4 max-w-3xl mx-auto">
          {/* MAIN IMAGE */}
          <div className="relative">
            <img src={selected.images[mainImg]} className="w-full h-[280px] md:h-[420px] object-cover rounded-[20px]" />
            <div className="flex justify-center gap-1.5 mt-2">
              {selected.images.map((_, i) => <div key={i} className={`h-1.5 rounded-full ${i === mainImg ? "w-6 bg-black" : "w-1.5 bg-gray-300"}`} />)}
            </div>
          </div>

          {/* TITLE */}
          <h1 className="text-[26px] font-extrabold text-center mt-4 text-[#0A1930]">{selected.brand} {selected.name}</h1>
          <p className="text-center text-gray-500 text-sm">📍 {selected.location || "Sukuta"} • Verified Seller • 4.8★ (128 Reviews)</p>

          {/* CHIPS */}
          <div className="flex gap-2 overflow-x-auto mt-4 pb-1">
            <span className="bg-[#F1F2F5] px-3 py-2 rounded-full text-sm font-medium whitespace-nowrap">⏱️ {selected.mileage || "45,000 km"}</span>
            <span className="bg-[#F1F2F5] px-3 py-2 rounded-full text-sm font-medium whitespace-nowrap">⚙️ {selected.transmission || "Automatic"}</span>
            <span className="bg-[#F1F2F5] px-3 py-2 rounded-full text-sm font-medium whitespace-nowrap">⛽ {selected.fuel || "Diesel"} 2.8L Turbo</span>
            <span className="bg-[#F1F2F5] px-3 py-2 rounded-full text-sm font-medium whitespace-nowrap">4x4 {selected.drive || "4x4 • AWD"}</span>
          </div>

          {/* TABS */}
          <div className="flex gap-2 overflow-x-auto mt-4 pb-1">
            {["Overview","Exterior","Interior","Engine","Specs","Gallery"].map(t => (
              <button key={t} onClick={() => { setTab(t); document.getElementById(t)?.scrollIntoView({behavior:'smooth'}); }} className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap ${tab===t ? "bg-blue-600 text-white" : "bg-[#EDEEF2] text-gray-700"}`}>{t}</button>
            ))}
          </div>

          {/* EXTERIOR */}
          <div id="Exterior" className="mt-6">
            <h2 className="text-xl font-extrabold flex gap-2">📷 Exterior Photos</h2>
            <div className="grid grid-cols-3 gap-2 mt-3">
              {exterior.map((im,i) => <img key={i} src={im} onClick={()=>setMainImg(i)} className="w-full h-24 md:h-32 object-cover rounded-xl cursor-pointer" />)}
            </div>
          </div>

          {/* INTERIOR */}
          <div id="Interior" className="mt-6">
            <h2 className="text-xl font-extrabold flex gap-2">🛋️ Interior Photos</h2>
            <div className="grid grid-cols-3 gap-2 mt-3">
              {interior.map((im,i) => <img key={i} src={im} onClick={()=>setMainImg(i)} className="w-full h-24 md:h-32 object-cover rounded-xl cursor-pointer" />)}
            </div>
          </div>

          {/* ENGINE */}
          <div id="Engine" className="mt-6">
            <h2 className="text-xl font-extrabold flex gap-2">🔧 Engine</h2>
            <div className="bg-[#F8F8F8] rounded-2xl p-4 mt-3 grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <p>✓ 2.8L 4-Cylinder Turbo {selected.fuel}</p>
                <p>✓ 204 HP • 500 Nm Torque</p>
                <p>✓ 6-Speed {selected.transmission}</p>
                <p>✓ 4x4 Drive with Low Range</p>
              </div>
              <div className="space-y-2">
                <p>🛡️ Safety: 6 Airbags</p>
                <p>☀️ Sunroof: Yes</p>
                <p>⚙️ Drivetrain: {selected.drive}</p>
                <p className="text-gray-600 mt-2">{selected.desc}</p>
              </div>
            </div>
          </div>

          {/* GALLERY / SPECS */}
          <div id="Gallery" className="mt-6">
            <h2 className="text-xl font-extrabold flex gap-2">🖼️ Gallery</h2>
            <div className="grid grid-cols-3 gap-2 mt-3">
              {gallery.map((im,i) => <img key={i} src={im} onClick={()=>setMainImg(i)} className="w-full h-24 md:h-32 object-cover rounded-xl cursor-pointer" />)}
            </div>
            <div id="Specs" className="grid grid-cols-2 gap-2 mt-3">
              <div className="bg-[#F1F2F5] rounded-xl p-3 text-sm">⛽ Fuel: {selected.fuel}<br/>👤 {selected.seats || "5 Seats"}</div>
              <div className="bg-[#F1F2F5] rounded-xl p-3 text-sm">🎨 Seats: {selected.color || "Dark Gray"}<br/>⭕ Color: {selected.color || "Dark Gray"}</div>
            </div>
          </div>

          {isOwner && <button onClick={() => { setAllCars(allCars.filter(c => c.id !== selected.id)); setSelected(null); }} className="w-full bg-red-100 text-red-600 py-3 rounded-full font-bold mt-6">Delete Car (Owner Only)</button>}
        </div>

        {/* BOTTOM STICKY PRICE + WHATSAPP - LIKE SCREENSHOT */}
        <div className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-5px_20px_rgba(0,0,0,0.1)] px-4 py-3 z-30">
          <div className="max-w-3xl mx-auto flex justify-between items-center gap-3">
            <div>
              <p className="text-xs text-gray-500">Price</p>
              <p className="text-[28px] leading-none font-extrabold text-[#0A1930]">${selected.price.toLocaleString()}</p>
              <p className="text-xs text-gray-500 mt-1">${monthly}/month financing</p>
            </div>
            <a href={`https://wa.me/2200000000?text=I want to buy ${selected.brand} ${selected.name} - $${selected.price}`} target="_blank" className="flex-1 max-w-[280px] bg-[#00C853] text-white py-3.5 rounded-xl font-bold text-center flex items-center justify-center gap-2">💬 Chat on WhatsApp</a>
          </div>
          <p className="text-center text-[11px] text-gray-400 mt-1">Tap to chat • Seller usually replies within 5 minutes</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9ff]">
      <nav className="bg-white shadow-sm px-4 md:px-10 py-3 flex justify-between items-center sticky top-0 z-20">
        <h1 className="font-extrabold text-lg">TASLIM<span className="text-blue-600">AUTOS</span></h1>
        <div className="hidden md:flex gap-6 text-sm font-medium items-center">
          <span className="cursor-pointer" onClick={() => setCat("All")}>Home</span>
          <div className="relative">
            <button onClick={() => setShowCat(!showCat)}>Categories ▼</button>
            {showCat && (
              <div className="absolute top-8 left-0 bg-white shadow-xl rounded-2xl p-2 w-48 z-30">
                {dynamicCategories.length === 1 ? <p className="px-3 py-2 text-xs text-gray-400">No categories yet - upload a car</p> : dynamicCategories.map(c => (
                  <button key={c} onClick={() => { setCat(c); setShowCat(false); }} className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-blue-50 font-medium">{c}</button>
                ))}
              </div>
            )}
          </div>
          <span>Contact</span>
        </div>
        <div className="flex gap-2 items-center">
          {isOwner && <button onClick={() => setShowUpload(true)} className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold">+ Upload Car</button>}
          {currentUser ? (<><span className="hidden sm:block text-sm font-bold">Hi, {currentUser.name.split(" ")[0]} {isOwner && "👑"}</span><button onClick={doLogout} className="bg-gray-200 px-4 py-2 rounded-full text-sm font-bold">Logout</button></>) : (<><button onClick={() => { setAuthMode("login"); setShowAuth(true); }} className="bg-gray-200 px-4 py-2 rounded-full text-sm font-bold">Login</button><button onClick={() => { setAuthMode("signup"); setShowAuth(true); }} className="bg-black text-white px-4 py-2 rounded-full text-sm font-bold">Sign Up</button></>)}
        </div>
      </nav>

      <div className="relative mx-3 md:mx-6 mt-3 rounded-[24px] overflow-hidden h-[420px] bg-blue-600">
        <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400" className="absolute inset-0 w-full h-full object-cover opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
        <div className="relative p-8 md:p-12 pt-20 text-white max-w-xl">
          <h1 className="text-4xl md:text-6xl font-extrabold">The future is <span className="text-blue-400">electric</span></h1>
          <p className="text-gray-200 mt-3">Browse cars by brand - Toyota, Benz, BMW, Jetto, Nissan and more.</p>
          <button onClick={() => window.scrollTo(0, 600)} className="bg-blue-600 px-6 py-3 rounded-full font-bold text-sm mt-6">Browse cars →</button>
        </div>
      </div>

      <div className="px-4 md:px-10 mt-6">
        <p className="text-xs font-bold tracking-widest text-gray-400 mb-2">BROWSE BY CATEGORY</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {dynamicCategories.map(c => (<button key={c} onClick={() => setCat(c)} className={`px-5 py-2.5 rounded-full font-bold text-sm whitespace-nowrap ${cat === c ? "bg-black text-white" : "bg-white shadow-sm"}`}>{c}</button>))}
        </div>
      </div>

      <div className="px-4 md:px-10 mt-4 pb-10">
        <h2 className="text-2xl font-extrabold">{cat === "All" ? "All Cars" : `${cat} Cars`} ({filtered.length})</h2>
        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center mt-4 shadow-sm">
            <p className="text-5xl">🚗</p><h3 className="font-bold text-xl mt-3">No cars yet</h3>
            <p className="text-gray-500 text-sm">{isOwner ? "Click Upload Car to add your first car." : "No cars in this category yet."}</p>
            {isOwner && <button onClick={() => setShowUpload(true)} className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold mt-4">+ Upload First Car</button>}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
            {filtered.map(car => (
              <div key={car.id} onClick={() => { setSelected(car); setMainImg(0); setTab("Overview"); }} className="bg-white rounded-[20px] overflow-hidden shadow-sm cursor-pointer">
                <div className="relative"><img src={car.img} className="w-full h-56 object-cover" /><span className="absolute top-3 left-3 bg-white px-2 py-1 rounded-full text-[11px] font-bold">{car.category}</span><span className="absolute top-3 right-3 bg-white w-8 h-8 rounded-full flex items-center justify-center">{fav.includes(car.id) ? "❤️" : "♡"}</span></div>
                <div className="p-4">
                  <p className="text-[11px] text-gray-400 font-bold">{car.brand}</p>
                  <div className="flex justify-between"><h3 className="font-bold text-lg">{car.name}</h3><p className="font-extrabold">${car.price.toLocaleString()}</p></div>
                  <p className="text-gray-500 text-sm">{car.desc.slice(0,60)}...</p>
                  <button className="w-full bg-blue-600 text-white py-2.5 rounded-full font-bold mt-3">View Details →</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showAuth && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-[70]">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6">
            <div className="flex justify-between"><h3 className="text-xl font-extrabold">{authMode === "login" ? "Login" : "Create Account"}</h3><button onClick={() => setShowAuth(false)} className="text-xl">✕</button></div>
            {authMode === "signup" && (<><p className="text-xs font-bold mt-4 text-gray-500">FULL NAME</p><input value={authName} onChange={e => setAuthName(e.target.value)} placeholder="e.g Musa Jallow" className="w-full border p-3 rounded-xl mt-1 outline-none" /></>)}
            <p className="text-xs font-bold mt-3 text-gray-500">EMAIL</p><input value={authEmail} onChange={e => setAuthEmail(e.target.value)} placeholder="e.g musa@gmail.com" className="w-full border p-3 rounded-xl mt-1 outline-none" />
            <p className="text-xs font-bold mt-3 text-gray-500">PASSWORD</p><input type="password" value={authPass} onChange={e => setAuthPass(e.target.value)} placeholder="••••••" className="w-full border p-3 rounded-xl mt-1 outline-none" />
            {authMode === "login" ? <button onClick={doLogin} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold mt-5">Login</button> : <button onClick={doSignup} className="w-full bg-black text-white py-3 rounded-xl font-bold mt-5">Sign Up</button>}
            <button onClick={() => setAuthMode(authMode === "login" ? "signup" : "login")} className="w-full text-center text-sm text-blue-600 font-bold mt-3">{authMode === "login" ? "No account? Sign Up →" : "Already have account? Login →"}</button>
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 mt-4"><p className="text-[11px] font-bold">Owner Demo:</p><p className="text-[11px] text-gray-600">Email: taslim@autos.com<br/>Pass: taslim123</p></div>
          </div>
        </div>
      )}

      {showUpload && isOwner && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 my-8">
            <h3 className="text-xl font-bold">Upload Your Car</h3>
            <p className="text-xs font-bold mt-4 text-gray-500">1. CAR NAME</p><input value={name} onChange={e => setName(e.target.value)} placeholder="e.g Hilux GR-S" className="w-full border p-3 rounded-xl mt-1 outline-none" />
            <p className="text-xs font-bold mt-3 text-gray-500">2. BRAND / YEAR</p><input value={brand} onChange={e => setBrand(e.target.value)} placeholder="e.g 2021 Toyota" className="w-full border p-3 rounded-xl mt-1 outline-none" />
            <p className="text-xs font-bold mt-3 text-gray-500">3. PRICE</p><input value={price} onChange={e => setPrice(e.target.value)} type="number" placeholder="e.g 32500" className="w-full border p-3 rounded-xl mt-1 outline-none" />
            <p className="text-xs font-bold mt-3 text-gray-500">4. CATEGORY - TYPE IT</p><input value={uploadCat} onChange={e => setUploadCat(e.target.value)} placeholder="Type e.g Toyota, Benz, Pickup" className="w-full border-2 border-blue-200 p-3 rounded-xl mt-1 outline-none bg-blue-50" />
            <p className="text-xs font-bold mt-3 text-gray-500">5. DESCRIPTION</p><input value={desc} onChange={e => setDesc(e.target.value)} placeholder="e.g Clean, low mileage" className="w-full border p-3 rounded-xl mt-1 outline-none" />
            <p className="text-xs font-bold mt-3 text-gray-500">MILEAGE</p><input value={mileage} onChange={e => setMileage(e.target.value)} placeholder="e.g 45,000 km" className="w-full border p-3 rounded-xl mt-1 outline-none" />
            <p className="text-xs font-bold mt-3 text-gray-500">LOCATION</p><input value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g Sukuta, Bakau" className="w-full border p-3 rounded-xl mt-1 outline-none" />
            <div className="grid grid-cols-2 gap-2">
              <div><p className="text-xs font-bold mt-3 text-gray-500">TRANSMISSION</p><select value={transmission} onChange={e=>setTransmission(e.target.value)} className="w-full border p-3 rounded-xl mt-1"><option>Automatic</option><option>Manual</option></select></div>
              <div><p className="text-xs font-bold mt-3 text-gray-500">FUEL</p><select value={fuel} onChange={e=>setFuel(e.target.value)} className="w-full border p-3 rounded-xl mt-1"><option>Diesel</option><option>Petrol</option><option>Electric</option><option>Hybrid</option></select></div>
            </div>
            <p className="text-xs font-bold mt-3 text-gray-500">6. PICTURES (up to 5)</p>
            <div className="mt-1 border-2 border-dashed border-blue-300 rounded-2xl p-4 text-center bg-blue-50"><label className="block bg-blue-600 text-white py-3 rounded-xl font-bold cursor-pointer">📸 Choose Pictures<input type="file" accept="image/*" multiple onChange={handlePickImages} className="hidden" /></label><p className="text-xs mt-2 text-gray-500">{pickedImages.length === 0 ? "No pictures picked yet" : `${pickedImages.length} pictures picked ✅`}</p></div>
            {pickedImages.length > 0 && <div className="flex gap-2 mt-3 overflow-x-auto">{pickedImages.map((im,i) => <img key={i} src={im} className="w-20 h-16 object-cover rounded-lg" />)}</div>}
            <div className="flex gap-2 mt-5"><button onClick={doUpload} className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold">Add to Store</button><button onClick={() => setShowUpload(false)} className="flex-1 bg-gray-200 py-3 rounded-xl font-bold">Cancel</button></div>
          </div>
        </div>
      )}

      <div className="px-4 md:px-10 pb-10">
        <h2 className="text-2xl font-extrabold">Our Showroom Footage 🎥</h2>
        <p className="text-gray-500 text-sm">See our cars in action</p>
        <div className="mt-4 rounded-[24px] overflow-hidden bg-black"><video autoPlay muted loop playsInline className="w-full h-[280px] md:h-[400px] object-cover" src="https://videos.pexels.com/video-files/5309381/5309381-hd_1920_1080_25fps.mp4" /></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
          <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800" className="w-full h-40 object-cover rounded-2xl" />
          <img src="https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800" className="w-full h-40 object-cover rounded-2xl" />
          <img src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800" className="w-full h-40 object-cover rounded-2xl" />
          <img src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800" className="w-full h-40 object-cover rounded-2xl" />
        </div>
        <div className="bg-black text-white rounded-[24px] p-6 mt-4 text-center"><h3 className="text-xl font-bold">TASLIM AUTOS</h3><p className="text-gray-400 text-sm mt-1">Sukuta, Gambia • Call / WhatsApp to Buy</p><button className="bg-blue-600 px-6 py-3 rounded-full font-bold mt-3">Chat on WhatsApp →</button></div>
      </div>
    </div>
  );
}