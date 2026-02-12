// 'use client';
// import { useState } from "react";
// import Image from "next/image";

// // import dashboardPics from "@/dashboard-pics.svg";
// // import logo from "@/side-logo.svg";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [licenceKey, setLicenceKey] = useState("");
//   const [isExpired, setIsExpired] = useState(false);
//   const [renewEnabled, setRenewEnabled] = useState(false);

//   const handleLogin = () => {
//     console.log("Login clicked", { email, password });

//     // Dummy validation
//     if (!email || !password) {
//       alert("Please enter email and password");
//       return;
//     }

//     // Fake expired case demo
//     if (email === "expired@test.com") {
//       setIsExpired(true);
//       return;
//     }

//     alert("Login Successful");
//   };

//   const applyLicence = () => {
//     alert("Licence Applied Successfully");
//     setRenewEnabled(false);
//   };

//   return (
//     <div className="min-h-screen flex">
      
//       {/* LEFT SECTION */}
//       <div className="hidden lg:flex w-1/2 bg-gray-900 text-white flex-col justify-center items-center relative p-10">
//         <h2 className="text-3xl font-bold text-center max-w-md mb-6">
//           Take your operations to the next level with AI-powered data analysis.
//         </h2>

//         <Image
//   src="/dashboard-pics.svg"
//   alt="dashboard"
//  width={700}
//   height={400}
//   className="rounded-xl shadow-lg object-contain"
// />
//       </div>

//       {/* RIGHT SECTION */}
//       <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-50 p-6">
//         <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

//           {/* Logo */}
//           <div className="flex justify-center mb-6">
//             {/* <Image src="/images/side-logo.svg" alt="logo" className="h-10 w-auto" /> */}
//           </div>

//           {!renewEnabled ? (
//             <>
//               <h2 className="text-2xl font-semibold mb-6 text-center">
//                 Log In
//               </h2>

//               {/* Email */}
//               <div className="mb-4">
//                 <label className="block mb-2 text-sm font-medium">
//                   Email
//                 </label>
//                 <input
//                   type="email"
//                   className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
//                   placeholder="Enter Email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                 />
//               </div>

//               {/* Password */}
//               <div className="mb-4">
//                 <label className="block mb-2 text-sm font-medium">
//                   Password
//                 </label>
//                 <input
//                   type="password"
//                   className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
//                   placeholder="Enter Password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                 />
//               </div>

//               {/* Forgot */}
//               <div className="text-right text-sm mb-4">
//                 <button className="text-blue-600 hover:underline">
//                   Forgot Password?
//                 </button>
//               </div>

//               {/* Login Button */}
//               <button
//                 onClick={handleLogin}
//                 className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
//               >
//                 Log In →
//               </button>

//               {/* Signup */}
//               <div className="text-center mt-6 text-sm">
//                 Don’t have an account?
//                 <button className="text-blue-600 ml-1 hover:underline">
//                   Sign Up
//                 </button>
//               </div>

//               {/* Licence expired */}
//               {isExpired && (
//                 <div className="text-center mt-4 text-red-500 text-sm">
//                   Licence Expired
//                   <button
//                     onClick={() => setRenewEnabled(true)}
//                     className="ml-2 text-blue-600 underline"
//                   >
//                     Renew
//                   </button>
//                 </div>
//               )}
//             </>
//           ) : (
//             <>
//               <h2 className="text-2xl font-semibold mb-6 text-center">
//                 Renew Licence
//               </h2>

//               <div className="mb-4">
//                 <label className="block mb-2 text-sm font-medium">
//                   Email
//                 </label>
//                 <input
//                   type="email"
//                   className="w-full px-4 py-3 border rounded-lg"
//                   placeholder="Enter Email"
//                   onChange={(e) => setEmail(e.target.value)}
//                 />
//               </div>

//               <div className="mb-6">
//                 <label className="block mb-2 text-sm font-medium">
//                   Licence Key
//                 </label>
//                 <input
//                   type="text"
//                   className="w-full px-4 py-3 border rounded-lg"
//                   placeholder="Enter Licence Key"
//                   onChange={(e) => setLicenceKey(e.target.value)}
//                 />
//               </div>

//               <button
//                 onClick={applyLicence}
//                 className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
//               >
//                 Apply →
//               </button>
//             </>
//           )}
//         </div>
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

  const handleLogin = () => {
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
        const data = { ...(res.data as object), isLoggedIn: true };

        localStorage.setItem("currentUser", JSON.stringify(data));

        // Redirect after login
        router.push("/dashboard");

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

  const applyLicence = () => {
    if (!email || !licenceKey) {
      alert("Enter email and licence key");
      return;
    }

    alert("Licence Applied Successfully");
    setRenewEnabled(false);
    setIsExpired(false);
  };

  return (
    <div className="min-h-screen flex">
      
      {/* LEFT SECTION */}
      <div className="hidden lg:flex w-1/2 bg-gray-900 text-white flex-col justify-center items-center relative p-10">
        <h2 className="text-3xl font-bold text-center max-w-md mb-6">
          Take your operations to the next level with AI-powered data analysis.
        </h2>

        <Image
          src="/dashboard-pics.svg"
          alt="dashboard"
          width={700}
          height={400}
          className="rounded-xl shadow-lg object-contain"
        />
      </div>

      {/* RIGHT SECTION */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-50 p-6">
      
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

          {!renewEnabled ? (
            <>
              {/* <h2 className="text-2xl font-semibold mb-6 text-center">
                Log In
              </h2> */}
              <Link href="/" >
      <motion.div
        className="flex items-center"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Image
          src="/side-logo-small.svg"
          alt="Autoload.AI"
          width={140}
          height={40}
          className="h-8 w-auto"
          priority
        />
      </motion.div>
    </Link>

              {/* Email */}
              <div className="mb-4">
                <label className="block mb-2 text-sm font-medium">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="Enter Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* Password */}
              <div className="mb-4">
                <label className="block mb-2 text-sm font-medium">
                  Password
                </label>
                <input
                  type="password"
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {/* Forgot */}
              <div className="text-right text-sm mb-4">
                <button className="text-blue-600 hover:underline">
                  Forgot Password?
                </button>
              </div>

              {/* Login Button */}
              <button
                onClick={handleLogin}
                disabled={loginSpinner}
                className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition disabled:bg-gray-400"
              >
                {loginSpinner ? "Logging in..." : "Log In →"}
              </button>

              {/* Licence expired */}
              {isExpired && (
                <div className="text-center mt-4 text-red-500 text-sm">
                  Licence Expired
                  <button
                    onClick={() => setRenewEnabled(true)}
                    className="ml-2 text-blue-600 underline"
                  >
                    Renew
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              <h2 className="text-2xl font-semibold mb-6 text-center">
                Renew Licence
              </h2>

              <div className="mb-4">
                <label className="block mb-2 text-sm font-medium">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border rounded-lg"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="mb-6">
                <label className="block mb-2 text-sm font-medium">
                  Licence Key
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border rounded-lg"
                  value={licenceKey}
                  onChange={(e) => setLicenceKey(e.target.value)}
                />
              </div>

              <button
                onClick={applyLicence}
                className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
              >
                Apply →
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
