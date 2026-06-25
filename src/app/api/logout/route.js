// import { NextResponse } from "next/server";

// export async function POST() {
//   const res = NextResponse.redirect(new URL("/", process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"));

//   res.cookies.set("userId", "", {
//     path: "/",
//     expires: new Date(0),
//   });

//   return res;
// }



import { NextResponse } from "next/server";

export async function POST() {
  const res = NextResponse.redirect(new URL("/", process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"));

  res.cookies.delete("userId");
  res.cookies.delete("sessionExpiry");

  return res;
}
