import { cookies } from "next/headers";

export async function POST(req) {

  try {

    const body = await req.json();

    const { email, password } = body;

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {

      // ✅ NEXT 16 FIX
      const cookieStore = await cookies();

      cookieStore.set("isAdmin", "true", {
        httpOnly: true,
        secure: false,
        path: "/",
        maxAge: 60 * 60 * 24,
      });

      return Response.json(
        {
          message: "Login successful",
        },
        {
          status: 200,
        }
      );

    }

    return Response.json(
      {
        message: "Invalid credentials",
      },
      {
        status: 401,
      }
    );

  } catch (err) {

    console.log(err);

    return Response.json(
      {
        message: "Something went wrong",
      },
      {
        status: 500,
      }
    );

  }

}