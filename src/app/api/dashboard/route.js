// import { NextResponse } from "next/server";
// import { auth } from "@/auth";
// import { getDashboardData } from "@/lib/dashboard-data";

// export const dynamic = "force-dynamic";

// // Compatibility route for existing dashboard clients that call /api/dashboard.
// // It returns the same null-safe payload as /api/dashboard/reviews.
// export async function GET() {
//   try {
//     const session = await auth();
//     if (!session?.user?.id) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     const data = await getDashboardData(session.user.id);
//     if (!data) {
//       return NextResponse.json({ error: "Business setup required" }, { status: 404 });
//     }

//     return NextResponse.json(data);
//   } catch (error) {
//     console.error("[/api/dashboard] failed:", error);
//     return NextResponse.json(
//       {
//         error: "Dashboard data could not be loaded",
//         detail: process.env.NODE_ENV === "development" ? error?.message : undefined,
//       },
//       { status: 500 }
//     );
//   }
// }


import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getDashboardData } from "@/lib/dashboard-data";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const data =
      await getDashboardData(
        session.user.id
      );

    if (!data) {
      return NextResponse.json(
        {
          error:
            "Business setup required",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json(
      data,
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "[/api/dashboard] failed:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Dashboard data could not be loaded",

        detail:
          process.env.NODE_ENV ===
          "development"
            ? error?.message
            : undefined,
      },
      {
        status: 500,
      }
    );
  }
}
