"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [allCars, setAllCars] = useState([]);
  const [cat, setCat] = useState("All");
  const [selected, setSelected] = useState(null);
  const [mainImg, setMainImg] = useState(0);
  const [showUpload, setShowUpload] = useState(false);
  const [showCat, setShowCat] = useState(false);

  // === UPLOAD FORM - IN ORDER HE WANTS ===
  const [name, setName] = useState("");       // 1. Name
  const [brand, setBrand] = useState("");     // 2. Brand
  const [price, setPrice] = useState("");     // 3. Price
  const [uploadCat, setUploadCat] = useState(""); // 4. Category - TYPE IT
  const [desc, setDesc] = useState("");       // 5. Description
  const [pickedImages, setPickedImages] = useState([]); // 6. Pictures

  // Load saved cars
  useEffect(() => {
    const saved = localStorage.getItem("my-shop-cars");
    if (saved) setAllCars(JSON.parse(saved));
  }, []);

  useEffect(() => {
    if (allCars.length > 0) localStorage.setItem("my-shop-cars", JSON.stringify(allCars));
  }, [allCars]);

  // === DYNAMIC CATEGORIES - FROM WHAT HE TYPED ===
  // If he types Toyota, Benz, BMW, Jetto -> those become buttons
  const dynamicCategories = ["All", ...new Set(allCars.map(c => c.category).filter(Boolean))];

  const filtered = cat === "All" ? allCars : allCars.filter(c => c.category === cat);

  // === PICK MULTIPLE IMAGES FROM PHONE / FOLDER ===
  const handlePickImages = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 5) return alert("Max 5 pictures");
    const readers = files.map((file) => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(file);
      });
    });
    Promise.all(readers).then((imgs) => setPickedImages(imgs));
  };

  const doUpload = () => {
    if (!name || !price) return alert("Fill Name and Price");
    if (!uploadCat) return alert("Please type Category e.g Toyota, Benz, BMW, Jetto");
    if (pickedImages.length === 0) return alert("Please pick at least 1 picture");
    const newCar = {
      id: Date.now(),
      name: name.trim(),
      brand: brand || "2024",
      price: Number(price),
      category: uploadCat.trim(), // <-- what he typed becomes the category
      desc: desc || "Clean car, ready for delivery.",
      images: pickedImages,
      img: pickedImages[0],
    };
    setAllCars([newCar, ...allCars]);
    setShowUpload(false);
    setName(""); setBrand(""); setPrice(""); setUploadCat(""); setDesc(""); setPickedImages([]);
    setCat(newCar.category); // auto show the new category
    alert(`Car Added to ${newCar.category} ✅`);
  };

  // === DETAILS PAGE ===
  if (selected) {
    return (
      <div className="min-h-screen bg-[#f8f9ff] p-4">
        <button onClick={() => setSelected(null)} className="bg-white px-4 py-2 rounded-full shadow text-sm font-bold mb-4">← Back</button>
        <div className="max-w-5xl mx-auto bg-white rounded-[24px] p-4 shadow">
          <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full font-bold">{selected.category}</span>
          <h1 className="text-3xl font-extrabold mt-2">{selected.name}</h1>
          <p className="text-gray-500 text-sm">{selected.brand} • {selected.category}</p>
          <img src={selected.images[mainImg]} className="w-full h-[350px] md:h-[450px] object-cover rounded-[20px] mt-4" />
          <div className="flex gap-2 mt-3 overflow-x-auto">
            {selected.images.map((im, i) => (
              <img key={i} src={im} onClick={() => setMainImg(i)} className={`w-24 h-20 object-cover rounded-xl cursor-pointer border-4 ${mainImg === i ? "border-blue-600" : "border-transparent opacity-60"}`} />
            ))}
          </div>
          <p className="mt-4 text-gray-600">{selected.desc}</p>
          <div className="bg-blue-600 text-white rounded-2xl p-5 mt-4 flex justify-between items-center">
            <p className="text-3xl font-extrabold">${selected.price.toLocaleString()}</p>
            <button className="bg-white text-blue-700 px-6 py-3 rounded-full font-bold">Buy Now →</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9ff]">
      {/* NAVBAR */}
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
        <button onClick={() => setShowUpload(true)} className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold">+ Upload Car</button>
      </nav>

      {/* HERO */}
      <div className="relative mx-3 md:mx-6 mt-3 rounded-[24px] overflow-hidden h-[420px] bg-blue-600">
        <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400" className="absolute inset-0 w-full h-full object-cover opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
        <div className="relative p-8 md:p-12 pt-20 text-white max-w-xl">
          <h1 className="text-4xl md:text-6xl font-extrabold">The future is <span className="text-blue-400">electric</span></h1>
          <p className="text-gray-200 mt-3">Browse cars by brand - Toyota, Benz, BMW, Jetto, Nissan and more.</p>
          <button onClick={() => window.scrollTo(0, 600)} className="bg-blue-600 px-6 py-3 rounded-full font-bold text-sm mt-6">Browse cars →</button>
        </div>
      </div>

      {/* CATEGORY LINK BUTTONS - AUTO CREATED FROM UPLOADS */}
      <div className="px-4 md:px-10 mt-6">
        <p className="text-xs font-bold tracking-widest text-gray-400 mb-2">BROWSE BY CATEGORY</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {dynamicCategories.map(c => (
            <button key={c} onClick={() => setCat(c)} className={`px-5 py-2.5 rounded-full font-bold text-sm whitespace-nowrap ${cat === c ? "bg-black text-white" : "bg-white shadow-sm"}`}>{c}</button>
          ))}
        </div>
        {dynamicCategories.length === 1 && <p className="text-xs text-gray-400 mt-2">Categories will appear here after you upload cars - e.g Toyota, Benz, BMW, Jetto</p>}
      </div>

      {/* STORE */}
      <div className="px-4 md:px-10 mt-4 pb-10">
        <h2 className="text-2xl font-extrabold">{cat === "All" ? "All Cars" : `${cat} Cars`} ({filtered.length})</h2>
        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center mt-4 shadow-sm">
            <p className="text-5xl">🚗</p>
            <h3 className="font-bold text-xl mt-3">No cars yet</h3>
            <p className="text-gray-500 text-sm">Click Upload Car to add your first car.</p>
            <button onClick={() => setShowUpload(true)} className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold mt-4">+ Upload First Car</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
            {filtered.map(car => (
              <div key={car.id} onClick={() => { setSelected(car); setMainImg(0); }} className="bg-white rounded-[20px] overflow-hidden shadow-sm cursor-pointer">
                <div className="relative"><img src={car.img} className="w-full h-56 object-cover" /><span className="absolute top-3 left-3 bg-white px-2 py-1 rounded-full text-[11px] font-bold">{car.category}</span></div>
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

      {/* UPLOAD - ORDER: NAME, BRAND, PRICE, CATEGORY (TYPE), DESC, PICTURES */}
      {showUpload && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 my-8">
            <h3 className="text-xl font-bold">Upload Your Car</h3>
            <p className="text-xs text-gray-500 mt-1">Type the category - it will become a link button</p>

            <p className="text-xs font-bold mt-4 text-gray-500">1. CAR NAME</p>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g Corolla, C300, X5, Jetto X70" className="w-full border p-3 rounded-xl mt-1 outline-none" />

            <p className="text-xs font-bold mt-3 text-gray-500">2. BRAND / YEAR</p>
            <input value={brand} onChange={e => setBrand(e.target.value)} placeholder="e.g 2024 Toyota" className="w-full border p-3 rounded-xl mt-1 outline-none" />

            <p className="text-xs font-bold mt-3 text-gray-500">3. PRICE</p>
            <input value={price} onChange={e => setPrice(e.target.value)} type="number" placeholder="e.g 25000" className="w-full border p-3 rounded-xl mt-1 outline-none" />

            <p className="text-xs font-bold mt-3 text-gray-500">4. CATEGORY - TYPE IT</p>
            <input value={uploadCat} onChange={e => setUploadCat(e.target.value)} placeholder="Type e.g Sedan, SUV, Electric, Pickup, Coupe" className="w-full border-2 border-blue-200 p-3 rounded-xl mt-1 outline-none bg-blue-50" />
            <p className="text-[11px] text-blue-600 mt-1">Example: If you type “Jetto”, a Jetto button will appear on the website.</p>

            <p className="text-xs font-bold mt-3 text-gray-500">5. DESCRIPTION</p>
            <input value={desc} onChange={e => setDesc(e.target.value)} placeholder="e.g Clean, low mileage, full options" className="w-full border p-3 rounded-xl mt-1 outline-none" />

            <p className="text-xs font-bold mt-3 text-gray-500">6. PICTURES (up to 5)</p>
            <div className="mt-1 border-2 border-dashed border-blue-300 rounded-2xl p-4 text-center bg-blue-50">
              <label className="block bg-blue-600 text-white py-3 rounded-xl font-bold cursor-pointer">
                📸 Choose Pictures
                <input type="file" accept="image/*" multiple onChange={handlePickImages} className="hidden" />
              </label>
              <p className="text-xs mt-2 text-gray-500">{pickedImages.length === 0 ? "No pictures picked yet" : `${pickedImages.length} pictures picked ✅`}</p>
            </div>
            {pickedImages.length > 0 && (
              <div className="flex gap-2 mt-3 overflow-x-auto">
                {pickedImages.map((im, i) => <img key={i} src={im} className="w-20 h-16 object-cover rounded-lg" />)}
              </div>
            )}

            <div className="flex gap-2 mt-5">
              <button onClick={doUpload} className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold">Add to Store</button>
              <button onClick={() => setShowUpload(false)} className="flex-1 bg-gray-200 py-3 rounded-xl font-bold">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* === FOOTAGE / GALLERY - DOWN THE WEBSITE === */}
      <div className="px-4 md:px-10 pb-10">
        <h2 className="text-2xl font-extrabold">Our Showroom Footage 🎥</h2>
        <p className="text-gray-500 text-sm">See our cars in action</p>

        {/* VIDEO */}
        <div className="mt-4 rounded-[24px] overflow-hidden bg-black">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-[280px] md:h-[400px] object-cover"
            src="https://videos.pexels.com/video-files/5309381/5309381-hd_1920_1080_25fps.mp4"
          />
        </div>

        {/* PICTURE STRIP - 4 FOOTAGES */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
          <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800" className="w-full h-40 object-cover rounded-2xl" />
          <img src="https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800" className="w-full h-40 object-cover rounded-2xl" />
          <img src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800" className="w-full h-40 object-cover rounded-2xl" />
          <img src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800" className="w-full h-40 object-cover rounded-2xl" />
        </div>

        {/* CONTACT FOOTER */}
        <div className="bg-black text-white rounded-[24px] p-6 mt-4 text-center">
          <h3 className="text-xl font-bold">TASLIM AUTOS</h3>
          <p className="text-gray-400 text-sm mt-1">Sukuta, Gambia • Call / WhatsApp to Buy</p>
          <button className="bg-blue-600 px-6 py-3 rounded-full font-bold mt-3">Chat on WhatsApp →</button>
        </div>
      </div>
    </div>
  );
}