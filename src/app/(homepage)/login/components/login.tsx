// // 'use client';
// // import { useState } from "react";
// // import Image from "next/image";

// // // import dashboardPics from "@/dashboard-pics.svg";
// // // import logo from "@/side-logo.svg";

// // export default function Login() {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [licenceKey, setLicenceKey] = useState("");
// //   const [isExpired, setIsExpired] = useState(false);
// //   const [renewEnabled, setRenewEnabled] = useState(false);

// //   const handleLogin = () => {
// //     console.log("Login clicked", { email, password });

// //     // Dummy validation
// //     if (!email || !password) {
// //       alert("Please enter email and password");
// //       return;
// //     }

// //     // Fake expired case demo
// //     if (email === "expired@test.com") {
// //       setIsExpired(true);
// //       return;
// //     }

// //     alert("Login Successful");
// //   };

// //   const applyLicence = () => {
// //     alert("Licence Applied Successfully");
// //     setRenewEnabled(false);
// //   };

// //   return (
// //     <div className="min-h-screen flex">
      
// //       {/* LEFT SECTION */}
// //       <div className="hidden lg:flex w-1/2 bg-gray-900 text-white flex-col justify-center items-center relative p-10">
// //         <h2 className="text-3xl font-bold text-center max-w-md mb-6">
// //           Take your operations to the next level with AI-powered data analysis.
// //         </h2>

// //         <Image
// //   src="/dashboard-pics.svg"
// //   alt="dashboard"
// //  width={700}
// //   height={400}
// //   className="rounded-xl shadow-lg object-contain"
// // />
// //       </div>

// //       {/* RIGHT SECTION */}
// //       <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-50 p-6">
// //         <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

// //           {/* Logo */}
// //           <div className="flex justify-center mb-6">
// //             {/* <Image src="/images/side-logo.svg" alt="logo" className="h-10 w-auto" /> */}
// //           </div>

// //           {!renewEnabled ? (
// //             <>
// //               <h2 className="text-2xl font-semibold mb-6 text-center">
// //                 Log In
// //               </h2>

// //               {/* Email */}
// //               <div className="mb-4">
// //                 <label className="block mb-2 text-sm font-medium">
// //                   Email
// //                 </label>
// //                 <input
// //                   type="email"
// //                   className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
// //                   placeholder="Enter Email"
// //                   value={email}
// //                   onChange={(e) => setEmail(e.target.value)}
// //                 />
// //               </div>

// //               {/* Password */}
// //               <div className="mb-4">
// //                 <label className="block mb-2 text-sm font-medium">
// //                   Password
// //                 </label>
// //                 <input
// //                   type="password"
// //                   className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
// //                   placeholder="Enter Password"
// //                   value={password}
// //                   onChange={(e) => setPassword(e.target.value)}
// //                 />
// //               </div>

// //               {/* Forgot */}
// //               <div className="text-right text-sm mb-4">
// //                 <button className="text-blue-600 hover:underline">
// //                   Forgot Password?
// //                 </button>
// //               </div>

// //               {/* Login Button */}
// //               <button
// //                 onClick={handleLogin}
// //                 className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
// //               >
// //                 Log In →
// //               </button>

// //               {/* Signup */}
// //               <div className="text-center mt-6 text-sm">
// //                 Don’t have an account?
// //                 <button className="text-blue-600 ml-1 hover:underline">
// //                   Sign Up
// //                 </button>
// //               </div>

// //               {/* Licence expired */}
// //               {isExpired && (
// //                 <div className="text-center mt-4 text-red-500 text-sm">
// //                   Licence Expired
// //                   <button
// //                     onClick={() => setRenewEnabled(true)}
// //                     className="ml-2 text-blue-600 underline"
// //                   >
// //                     Renew
// //                   </button>
// //                 </div>
// //               )}
// //             </>
// //           ) : (
// //             <>
// //               <h2 className="text-2xl font-semibold mb-6 text-center">
// //                 Renew Licence
// //               </h2>

// //               <div className="mb-4">
// //                 <label className="block mb-2 text-sm font-medium">
// //                   Email
// //                 </label>
// //                 <input
// //                   type="email"
// //                   className="w-full px-4 py-3 border rounded-lg"
// //                   placeholder="Enter Email"
// //                   onChange={(e) => setEmail(e.target.value)}
// //                 />
// //               </div>

// //               <div className="mb-6">
// //                 <label className="block mb-2 text-sm font-medium">
// //                   Licence Key
// //                 </label>
// //                 <input
// //                   type="text"
// //                   className="w-full px-4 py-3 border rounded-lg"
// //                   placeholder="Enter Licence Key"
// //                   onChange={(e) => setLicenceKey(e.target.value)}
// //                 />
// //               </div>

// //               <button
// //                 onClick={applyLicence}
// //                 className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
// //               >
// //                 Apply →
// //               </button>
// //             </>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // "use client";

// // import { useState } from "react";
// // import Image from "next/image";
// // import axios from "axios";
// // import { useRouter } from "next/navigation";
// // import { END_POINTS } from "@/constants/EndPoints";
// // import Link from "next/link";
// // import { motion } from "framer-motion";
// // import { redirectByRole } from "@/lib/roleRedirect";

// // export default function Login() {
// //   const router = useRouter();

// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [licenceKey, setLicenceKey] = useState("");
// //   const [isExpired, setIsExpired] = useState(false);
// //   const [renewEnabled, setRenewEnabled] = useState(false);
// //   const [loginSpinner, setLoginSpinner] = useState(false);

// //   const handleLogin = () => {
// //     if (!email || !password) {
// //       alert("Please enter email and password");
// //       return;
// //     }

// //     setLoginSpinner(true);

// //     const body = "Basic " + btoa(email + ":" + password);

// //     axios
// //       .post(END_POINTS.LOGIN_API, body, {
// //         headers: { "Content-Type": "text/plain" },
// //       })
// //       .then((res) => {
// //         const data = { ...(res.data as any), isLoggedIn: true };

// //         localStorage.setItem("currentUser", JSON.stringify(data));

// //         // Redirect after login
// //         router.push(redirectByRole(data.role));

// //         setLoginSpinner(false);
// //       })
// //       .catch((err) => {
// //         setLoginSpinner(false);

// //         if (err?.response?.status === 403) {
// //           setIsExpired(true);
// //         } else {
// //           alert(
// //             err?.response?.data?.message ||
// //               "Incorrect Email or Password"
// //           );
// //         }
// //       });
// //   };

// //   const applyLicence = () => {
// //     if (!email || !licenceKey) {
// //       alert("Enter email and licence key");
// //       return;
// //     }

// //     alert("Licence Applied Successfully");
// //     setRenewEnabled(false);
// //     setIsExpired(false);
// //   };

// //  return (
// //   <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-50">

// //     <div className="w-full max-w-md bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-gray-100">

// //       {!renewEnabled ? (
// //         <>
// //           {/* Logo */}
// //           <div className="flex justify-center mb-8">
// //             <Link href="/">
// //               <motion.div
// //                 whileHover={{ scale: 1.03 }}
// //                 whileTap={{ scale: 0.97 }}
// //               >
// //                 <Image
// //                   src="/side-logo.svg"
// //                   alt="Autoload.AI"
// //                   width={180}
// //                   height={50}
// //                   className="h-10 w-auto"
// //                   priority
// //                 />
// //               </motion.div>
// //             </Link>
// //           </div>

// //           {/* Heading */}
// //           <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
// //             Welcome Back 👋
// //           </h2>

// //           {/* Email */}
// //           <div className="mb-5">
// //             <label className="block mb-2 text-sm font-medium text-gray-600">
// //               Email
// //             </label>
// //             <input
// //               type="email"
// //               className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
// //               placeholder="Enter your email"
// //               value={email}
// //               onChange={(e) => setEmail(e.target.value)}
// //             />
// //           </div>

// //           {/* Password */}
// //           <div className="mb-4">
// //             <label className="block mb-2 text-sm font-medium text-gray-600">
// //               Password
// //             </label>
// //             <input
// //               type="password"
// //               className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
// //               placeholder="Enter your password"
// //               value={password}
// //               onChange={(e) => setPassword(e.target.value)}
// //             />
// //           </div>

// //           {/* Forgot */}
// //           <div className="text-right text-sm mb-6">
// //             <button className="text-blue-600 hover:underline">
// //               Forgot Password?
// //             </button>
// //           </div>

// //           {/* Login Button */}
// //           <button
// //             onClick={handleLogin}
// //             disabled={loginSpinner}
// //             className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition duration-200 shadow-md disabled:bg-gray-400"
// //           >
// //             {loginSpinner ? "Logging in..." : "Login →"}
// //           </button>
// //           {/* Signup */}
// //           <div className="text-center mt-6 text-sm">
// //             Don’t have an account?
// //             <Link href="/signup">
// //               <button className="text-blue-600 ml-1 hover:underline">
// //                 Sign Up
// //               </button>
// //             </Link>
// //           </div>

// //           {/* Licence expired */}
// //           {isExpired && (
// //             <div className="text-center mt-5 text-red-500 text-sm">
// //               Licence Expired
// //               <button
// //                 onClick={() => setRenewEnabled(true)}
// //                 className="ml-2 text-blue-600 underline"
// //               >
// //                 Renew
// //               </button>
// //             </div>
// //           )}
// //         </>
// //       ) : (
// //         <>
// //           <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
// //             Renew Licence 🔑
// //           </h2>

// //           <div className="mb-5">
// //             <label className="block mb-2 text-sm font-medium text-gray-600">
// //               Email
// //             </label>
// //             <input
// //               type="email"
// //               className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
// //               value={email}
// //               onChange={(e) => setEmail(e.target.value)}
// //             />
// //           </div>

// //           <div className="mb-6">
// //             <label className="block mb-2 text-sm font-medium text-gray-600">
// //               Licence Key
// //             </label>
// //             <input
// //               type="text"
// //               className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
// //               value={licenceKey}
// //               onChange={(e) => setLicenceKey(e.target.value)}
// //             />
// //           </div>

// //           <button
// //             onClick={applyLicence}
// //             className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition shadow-md"
// //           >
// //             Apply →
// //           </button>
// //         </>
// //       )}
// //     </div>
// //   </div>
// // );
// // }

// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import axios from "axios";
// import { useRouter } from "next/navigation";
// import { END_POINTS } from "@/constants/EndPoints";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import { redirectByRole } from "@/lib/roleRedirect";

// export default function Login() {
//   const router = useRouter();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [licenceKey, setLicenceKey] = useState("");
//   const [isExpired, setIsExpired] = useState(false);
//   const [renewEnabled, setRenewEnabled] = useState(false);
//   const [loginSpinner, setLoginSpinner] = useState(false);

//   const handleLogin = () => {
//     if (!email || !password) {
//       alert("Please enter email and password");
//       return;
//     }

//     setLoginSpinner(true);

//     const body = "Basic " + btoa(email + ":" + password);

//     axios
//       .post(END_POINTS.LOGIN_API, body, {
//         headers: { "Content-Type": "text/plain" },
//       })
//       .then((res) => {
//         const data = { ...(res.data as any), isLoggedIn: true };

//         localStorage.setItem("currentUser", JSON.stringify(data));

//         // Redirect after login
//         router.push(redirectByRole(data.role));

//         setLoginSpinner(false);
//       })
//       .catch((err) => {
//         setLoginSpinner(false);

//         if (err?.response?.status === 403) {
//           setIsExpired(true);
//         } else {
//           alert(
//             err?.response?.data?.message ||
//               "Incorrect Email or Password"
//           );
//         }
//       });
//   };

//   const applyLicence = () => {
//     if (!email || !licenceKey) {
//       alert("Enter email and licence key");
//       return;
//     }

//     alert("Licence Applied Successfully");
//     setRenewEnabled(false);
//     setIsExpired(false);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[var(--background)] bg-mesh p-4 transition-colors duration-300">
//       {/* Card Container using Theme Card & Border Tokens */}
//       <div className="w-full max-w-md bg-[var(--db-bg-card)] backdrop-blur-md p-8 sm:p-10 rounded-3xl shadow-2xl border border-[var(--db-border)] transition-all duration-300">
//         {!renewEnabled ? (
//           <>
//             {/* Logo */}
//             <div className="flex justify-center mb-8">
//               <Link href="/">
//                 <motion.div
//                   whileHover={{ scale: 1.03 }}
//                   whileTap={{ scale: 0.97 }}
//                 >
//                   <Image
//                     src="/side-logo.svg"
//                     alt="Autoload.AI"
//                     width={180}
//                     height={50}
//                     className="h-10 w-auto"
//                     priority
//                   />
//                 </motion.div>
//               </Link>
//             </div>

//             {/* Heading */}
//             <h2 className="text-2xl font-semibold text-center mb-6 text-[var(--db-text-main)]">
//               Welcome Back 👋
//             </h2>

//             {/* Email */}
//             <div className="mb-5">
//               <label className="block mb-2 text-sm font-medium text-[var(--db-text-muted)]">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 className="w-full px-4 py-3 bg-[var(--background-alt)] border border-[var(--db-border)] text-[var(--db-text-main)] placeholder-[var(--foreground-muted)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition"
//                 placeholder="Enter your email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//               />
//             </div>

//             {/* Password */}
//             <div className="mb-4">
//               <label className="block mb-2 text-sm font-medium text-[var(--db-text-muted)]">
//                 Password
//               </label>
//               <input
//                 type="password"
//                 className="w-full px-4 py-3 bg-[var(--background-alt)] border border-[var(--db-border)] text-[var(--db-text-main)] placeholder-[var(--foreground-muted)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition"
//                 placeholder="Enter your password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//               />
//             </div>

//             {/* Forgot */}
//             <div className="text-right text-sm mb-6">
//               <button className="text-[var(--primary)] hover:underline font-medium transition-colors">
//                 Forgot Password?
//               </button>
//             </div>

//             {/* Login Button */}
//             <button
//               onClick={handleLogin}
//               disabled={loginSpinner}
//               className="w-full bg-[var(--gradient-primary)] text-white font-medium py-3 rounded-xl hover:opacity-90 transition duration-200 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {loginSpinner ? "Logging in..." : "Login →"}
//             </button>

//             {/* Signup */}
//             <div className="text-center mt-6 text-sm text-[var(--db-text-muted)]">
//               Don’t have an account?
//               <Link href="/signup">
//                 <button className="text-[var(--primary)] ml-1 font-medium hover:underline">
//                   Sign Up
//                 </button>
//               </Link>
//             </div>

//             {/* Licence expired */}
//             {isExpired && (
//               <div className="text-center mt-5 text-[var(--accent-red)] text-sm">
//                 Licence Expired
//                 <button
//                   onClick={() => setRenewEnabled(true)}
//                   className="ml-2 text-[var(--primary)] font-medium underline"
//                 >
//                   Renew
//                 </button>
//               </div>
//             )}
//           </>
//         ) : (
//           <>
//             <h2 className="text-2xl font-semibold mb-6 text-center text-[var(--db-text-main)]">
//               Renew Licence 🔑
//             </h2>

//             <div className="mb-5">
//               <label className="block mb-2 text-sm font-medium text-[var(--db-text-muted)]">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 className="w-full px-4 py-3 bg-[var(--background-alt)] border border-[var(--db-border)] text-[var(--db-text-main)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//               />
//             </div>

//             <div className="mb-6">
//               <label className="block mb-2 text-sm font-medium text-[var(--db-text-muted)]">
//                 Licence Key
//               </label>
//               <input
//                 type="text"
//                 className="w-full px-4 py-3 bg-[var(--background-alt)] border border-[var(--db-border)] text-[var(--db-text-main)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition"
//                 value={licenceKey}
//                 onChange={(e) => setLicenceKey(e.target.value)}
//               />
//             </div>

//             <button
//               onClick={applyLicence}
//               className="w-full bg-[var(--gradient-primary)] text-white font-medium py-3 rounded-xl hover:opacity-90 transition shadow-md"
//             >
//               Apply →
//             </button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }



// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import axios from "axios";
// import { useRouter } from "next/navigation";
// import { END_POINTS } from "@/constants/EndPoints";
// import { ROUTES } from "@/lib/routes";
// import Link from "next/link";
// import { motion } from "framer-motion";

// export default function Login() {
//   const router = useRouter();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [licenceKey, setLicenceKey] = useState("");
//   const [isExpired, setIsExpired] = useState(false);
//   const [renewEnabled, setRenewEnabled] = useState(false);
//   const [loginSpinner, setLoginSpinner] = useState(false);

//   const handleLogin = () => {
//     if (!email || !password) {
//       alert("Please enter email and password");
//       return;
//     }

//     setLoginSpinner(true);

//     const body = "Basic " + btoa(email + ":" + password);

//     axios
//       .post(END_POINTS.LOGIN_API, body, {
//         headers: { "Content-Type": "text/plain" },
//       })
//       .then((res) => {
//         const data = { ...(res.data as any), isLoggedIn: true };

//         localStorage.setItem("currentUser", JSON.stringify(data));

//         // 🎯 DIRECT LAND ON MAIN DASHBOARD FOR ALL ROLES
//         router.push(ROUTES.MAIN_DASHBOARD);

//         setLoginSpinner(false);
//       })
//       .catch((err) => {
//         setLoginSpinner(false);

//         if (err?.response?.status === 403) {
//           setIsExpired(true);
//         } else {
//           alert(
//             err?.response?.data?.message ||
//               "Incorrect Email or Password"
//           );
//         }
//       });
//   };

//   const applyLicence = () => {
//     if (!email || !licenceKey) {
//       alert("Enter email and licence key");
//       return;
//     }

//     alert("Licence Applied Successfully");
//     setRenewEnabled(false);
//     setIsExpired(false);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[var(--background)] bg-mesh p-4 transition-colors duration-300">
//       {/* Card Container using Theme Card & Border Tokens */}
//       <div className="w-full max-w-md bg-[var(--db-bg-card)] backdrop-blur-md p-8 sm:p-10 rounded-3xl shadow-2xl border border-[var(--db-border)] transition-all duration-300">
//         {!renewEnabled ? (
//           <>
//             {/* Logo */}
//             <div className="flex justify-center mb-8">
//               <Link href="/">
//                 <motion.div
//                   whileHover={{ scale: 1.03 }}
//                   whileTap={{ scale: 0.97 }}
//                 >
//                   <Image
//                     src="/side-logo.svg"
//                     alt="Autoload.AI"
//                     width={180}
//                     height={50}
//                     className="h-10 w-auto"
//                     priority
//                   />
//                 </motion.div>
//               </Link>
//             </div>

//             {/* Heading */}
//             <h2 className="text-2xl font-semibold text-center mb-6 text-[var(--db-text-main)]">
//               Welcome Back 👋
//             </h2>

//             {/* Email */}
//             <div className="mb-5">
//               <label className="block mb-2 text-sm font-medium text-[var(--db-text-muted)]">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 className="w-full px-4 py-3 bg-[var(--background-alt)] border border-[var(--db-border)] text-[var(--db-text-main)] placeholder-[var(--foreground-muted)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition"
//                 placeholder="Enter your email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//               />
//             </div>

//             {/* Password */}
//             <div className="mb-4">
//               <label className="block mb-2 text-sm font-medium text-[var(--db-text-muted)]">
//                 Password
//               </label>
//               <input
//                 type="password"
//                 className="w-full px-4 py-3 bg-[var(--background-alt)] border border-[var(--db-border)] text-[var(--db-text-main)] placeholder-[var(--foreground-muted)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition"
//                 placeholder="Enter your password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//               />
//             </div>

//             {/* Forgot */}
//             <div className="text-right text-sm mb-6">
//               <button className="text-[var(--primary)] hover:underline font-medium transition-colors">
//                 Forgot Password?
//               </button>
//             </div>

//             {/* Login Button */}
//             <button
//               onClick={handleLogin}
//               disabled={loginSpinner}
//               className="w-full bg-[var(--gradient-primary)] text-white font-medium py-3 rounded-xl hover:opacity-90 transition duration-200 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {loginSpinner ? "Logging in..." : "Login →"}
//             </button>

//             {/* Signup */}
//             <div className="text-center mt-6 text-sm text-[var(--db-text-muted)]">
//               Don’t have an account?
//               <Link href="/signup">
//                 <button className="text-[var(--primary)] ml-1 font-medium hover:underline">
//                   Sign Up
//                 </button>
//               </Link>
//             </div>

//             {/* Licence expired */}
//             {isExpired && (
//               <div className="text-center mt-5 text-[var(--accent-red)] text-sm">
//                 Licence Expired
//                 <button
//                   onClick={() => setRenewEnabled(true)}
//                   className="ml-2 text-[var(--primary)] font-medium underline"
//                 >
//                   Renew
//                 </button>
//               </div>
//             )}
//           </>
//         ) : (
//           <>
//             <h2 className="text-2xl font-semibold mb-6 text-center text-[var(--db-text-main)]">
//               Renew Licence 🔑
//             </h2>

//             <div className="mb-5">
//               <label className="block mb-2 text-sm font-medium text-[var(--db-text-muted)]">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 className="w-full px-4 py-3 bg-[var(--background-alt)] border border-[var(--db-border)] text-[var(--db-text-main)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//               />
//             </div>

//             <div className="mb-6">
//               <label className="block mb-2 text-sm font-medium text-[var(--db-text-muted)]">
//                 Licence Key
//               </label>
//               <input
//                 type="text"
//                 className="w-full px-4 py-3 bg-[var(--background-alt)] border border-[var(--db-border)] text-[var(--db-text-main)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition"
//                 value={licenceKey}
//                 onChange={(e) => setLicenceKey(e.target.value)}
//               />
//             </div>

//             <button
//               onClick={applyLicence}
//               className="w-full bg-[var(--gradient-primary)] text-white font-medium py-3 rounded-xl hover:opacity-90 transition shadow-md"
//             >
//               Apply →
//             </button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import Image from "next/image";
import axios from "axios";
import { useRouter } from "next/navigation";
import { END_POINTS } from "@/constants/EndPoints";
import { ROUTES } from "@/lib/routes";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [licenceKey, setLicenceKey] = useState("");
  const [isExpired, setIsExpired] = useState(false);
  const [renewEnabled, setRenewEnabled] = useState(false);
  const [loginSpinner, setLoginSpinner] = useState(false);

  // 🎯 Form Submit Handler for Login (Enter Key Supported)
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    setLoginSpinner(true);

    const body = "Basic " + btoa(email + ":" + password);

    axios
      .post(END_POINTS.LOGIN_API, body, {
        headers: { "Content-Type": "text/plain" },
      })
      .then((res) => {
        const data = { ...(res.data as any), isLoggedIn: true };

        localStorage.setItem("currentUser", JSON.stringify(data));

        // DIRECT LAND ON MAIN DASHBOARD FOR ALL ROLES
        router.push(ROUTES.MAIN_DASHBOARD);

        setLoginSpinner(false);
      })
      .catch((err) => {
        setLoginSpinner(false);

        if (err?.response?.status === 403) {
          setIsExpired(true);
        } else {
          alert(
            err?.response?.data?.message ||
              "Incorrect Email or Password"
          );
        }
      });
  };

  // 🎯 Form Submit Handler for Renew Licence (Enter Key Supported)
  const applyLicence = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !licenceKey) {
      alert("Enter email and licence key");
      return;
    }

    alert("Licence Applied Successfully");
    setRenewEnabled(false);
    setIsExpired(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)] bg-mesh p-4 transition-colors duration-300">
      {/* Card Container */}
      <div className="w-full max-w-md bg-[var(--db-bg-card)] backdrop-blur-md p-8 sm:p-10 rounded-3xl shadow-2xl border border-[var(--db-border)] transition-all duration-300">
        {!renewEnabled ? (
          /* 🎯 FORM WRAPPER FOR LOGIN */
          <form onSubmit={handleLogin}>
            {/* Logo */}
            <div className="flex justify-center mb-8">
              <Link href="/">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Image
                    src="/images/side-logo.svg"
                    alt="Autoload.AI"
                    width={180}
                    height={50}
                    className="h-10 w-auto"
                    priority
                  />
                </motion.div>
              </Link>
            </div>

            {/* Heading */}
            <h2 className="text-2xl font-semibold text-center mb-6 text-[var(--db-text-main)]">
              Welcome Back 👋
            </h2>

            {/* Email */}
            <div className="mb-5">
              <label className="block mb-2 text-sm font-medium text-[var(--db-text-muted)]">
                Email
              </label>
              <input
                type="email"
                className="w-full px-4 py-3 bg-[var(--background-alt)] border border-[var(--db-border)] text-[var(--db-text-main)] placeholder-[var(--foreground-muted)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="block mb-2 text-sm font-medium text-[var(--db-text-muted)]">
                Password
              </label>
              <input
                type="password"
                className="w-full px-4 py-3 bg-[var(--background-alt)] border border-[var(--db-border)] text-[var(--db-text-main)] placeholder-[var(--foreground-muted)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Forgot Password */}
            <div className="text-right text-sm mb-6">
              <button
                type="button"
                className="text-[var(--primary)] hover:underline font-medium transition-colors"
              >
                Forgot Password?
              </button>
            </div>

            {/* Login Button (type="submit" enables Enter key press) */}
            <button
              type="submit"
              disabled={loginSpinner}
              className="w-full bg-[var(--gradient-primary)] text-white font-medium py-3 rounded-xl hover:opacity-90 transition duration-200 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loginSpinner ? "Logging in..." : "Login →"}
            </button>

            {/* Signup */}
            <div className="text-center mt-6 text-sm text-[var(--db-text-muted)]">
              Don’t have an account?
              <Link href="/signup">
                <button
                  type="button"
                  className="text-[var(--primary)] ml-1 font-medium hover:underline"
                >
                  Sign Up
                </button>
              </Link>
            </div>

            {/* Licence expired */}
            {isExpired && (
              <div className="text-center mt-5 text-[var(--accent-red)] text-sm">
                Licence Expired
                <button
                  type="button"
                  onClick={() => setRenewEnabled(true)}
                  className="ml-2 text-[var(--primary)] font-medium underline"
                >
                  Renew
                </button>
              </div>
            )}
          </form>
        ) : (
          /* 🎯 FORM WRAPPER FOR RENEW LICENCE */
          <form onSubmit={applyLicence}>
            <h2 className="text-2xl font-semibold mb-6 text-center text-[var(--db-text-main)]">
              Renew Licence 🔑
            </h2>

            <div className="mb-5">
              <label className="block mb-2 text-sm font-medium text-[var(--db-text-muted)]">
                Email
              </label>
              <input
                type="email"
                className="w-full px-4 py-3 bg-[var(--background-alt)] border border-[var(--db-border)] text-[var(--db-text-main)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-6">
              <label className="block mb-2 text-sm font-medium text-[var(--db-text-muted)]">
                Licence Key
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-[var(--background-alt)] border border-[var(--db-border)] text-[var(--db-text-main)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition"
                value={licenceKey}
                onChange={(e) => setLicenceKey(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[var(--gradient-primary)] text-white font-medium py-3 rounded-xl hover:opacity-90 transition shadow-md"
            >
              Apply →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}