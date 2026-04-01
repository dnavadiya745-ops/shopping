// import React from "react";
// import { Heart, ShoppingBag, ArrowUpRight } from "lucide-react";

// export default function MusicUI() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#cfd6dc] to-[#e4e8ec] flex items-center justify-center p-6">

//       <div className="w-[1250px] bg-[#f4f6f8]/80 backdrop-blur-xl rounded-[40px] shadow-2xl p-6">

//         {/* HEADER */}
//         <div className="flex items-center justify-between mb-6">

//           {/* LOGO */}
//           <div className="flex items-center gap-2">
//             <img
//               src="https://cdn-icons-png.flaticon.com/512/565/565547.png"
//               className="w-6"
//             />
//             <span className="font-semibold">nitec.</span>
//           </div>

//           <div className="flex items-center gap-4">
//             <input
//               placeholder="Search products..."
//               className="w-80 px-5 py-2 rounded-full bg-white outline-none"
//             />

//             <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center">
//               C
//             </div>

//             <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow">
//               <ShoppingBag size={18} />
//             </div>

//             <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow">
//               <Heart size={18} className="text-red-500" />
//             </div>

//             <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-full shadow">
//               <img
//                 src="https://i.pravatar.cc/40"
//                 className="w-7 h-7 rounded-full"
//               />
//               <span className="text-sm">Ryman Alex</span>
//             </div>
//           </div>
//         </div>

//         {/* MAIN GRID */}
//         <div className="grid grid-cols-3 gap-6">

//           {/* LEFT HERO */}
//           <div className="col-span-2 bg-[#f8fafc] rounded-3xl p-8 relative overflow-hidden">

//             <p className="text-gray-400 text-sm">Music is Classic</p>

//             <h2 className="text-5xl font-bold mt-3 leading-tight">
//               Sequoia Inspiring <br /> Musico.
//             </h2>

//             <div className="flex items-center gap-6 mt-6">
//               <span className="text-5xl text-gray-200 font-bold">01</span>

//               <div>
//                 <p className="font-semibold">Clear Sounds</p>
//                 <p className="text-sm text-gray-500">
//                   Making your dream music come true stay with Sequioa Sounds!
//                 </p>
//               </div>
//             </div>

//             <button className="mt-6 bg-lime-300 px-6 py-3 rounded-full flex items-center gap-2 shadow">
//               View All Products <ArrowUpRight size={16} />
//             </button>

//             {/* ✅ HEADPHONE (FIXED IMAGE) */}
//             <img
//               src="https://g.sdlcdn.com/imgs/k/w/k/OLIVEOPS-P9-Black-Headphones-Bluetooth-SDL667028692-1-d56ed.jpeg?trim=10&w=544&h=640&sharp=7"
//               className="absolute right-10 top-10 w-[280px] object-contain drop-shadow-2xl"
//             />

//             {/* FLOATING DOTS */}
//             <div className="absolute w-2 h-2 bg-blue-500 rounded-full top-10 left-1/2"></div>
//             <div className="absolute w-3 h-3 bg-gray-400 rounded-full bottom-10 right-20"></div>
//           </div>

//           {/* RIGHT SIDE */}
//           <div className="flex flex-col gap-5">

//             {/* COLORS */}
//             <div className="bg-white p-4 rounded-2xl">
//               <p className="text-sm font-medium mb-2">Popular Colors</p>
//               <div className="flex gap-3">
//                 <span className="w-5 h-5 bg-blue-500 rounded-full"></span>
//                 <span className="w-5 h-5 bg-orange-400 rounded-full"></span>
//                 <span className="w-5 h-5 bg-green-400 rounded-full"></span>
//                 <span className="w-5 h-5 bg-red-400 rounded-full"></span>
//                 <span className="w-5 h-5 bg-cyan-400 rounded-full"></span>
//               </div>
//             </div>

//             {/* ✅ EARBUD (FIXED POSITION) */}
//             <div className="bg-white p-4 rounded-2xl relative">
//               <p className="text-sm font-semibold">New Gen X-Bud</p>
//               <img
//                 src="https://static0.pocketlintimages.com/wordpress/wp-content/uploads/wm/2024/10/galaxy-buds-3-pro-header.jpg?w=1600&h=1200&fit=crop"
//                 className="w-full h-28 object-contain mt-2"
//               />
//               <ArrowUpRight className="absolute top-3 right-3" size={16} />
//             </div>

//             {/* ✅ VR (FIXED POSITION) */}
//             <div className="bg-white p-4 rounded-2xl">
//               <img
//                 src="https://m.media-amazon.com/images/I/41W9Cnjg18L._AC_._AC_SR400,400_SCLZZZZZZZ_SY400_SX400_.jpg"
//                 className="w-full h-40 object-contain"
//               />
//               <p className="text-sm font-semibold mt-2">
//                 Light Grey Surface Headphone
//               </p>
//               <p className="text-xs text-gray-500">Boosted with bass</p>
//             </div>
//           </div>
//         </div>

//         {/* BOTTOM */}
//         <div className="grid grid-cols-3 gap-4 mt-6">

//           <div className="bg-white p-4 rounded-2xl">
//             <p className="font-medium">More Products</p>
//             <div className="flex gap-2 mt-3">
//               <img src="https://picsum.photos/40?1" className="w-10 rounded" />
//               <img src="https://picsum.photos/40?2" className="w-10 rounded" />
//               <img src="https://picsum.photos/40?3" className="w-10 rounded" />
//             </div>
//           </div>

//           <div className="bg-white p-4 rounded-2xl text-center">
//             <p className="text-xl font-bold">5m+</p>
//             <p className="text-xs text-gray-500">Downloads</p>
//           </div>

//           <div className="bg-white p-4 rounded-2xl">
//             <p className="text-xs text-gray-400">Popular</p>
//             <p className="text-sm font-semibold">
//               Listening Has Been Released
//             </p>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }