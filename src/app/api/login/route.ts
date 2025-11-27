import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();
export async function POST(request: NextRequest) {
    const { email, password } = await request.json();
    console.log("Received login request:", { request });
    if (!email || !password) {
        return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
        where: { email }
    });

    const isPasswordValid = user && await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }
    return NextResponse.json({ message: "Login successful", user: { id: user.id, name: user.name, email: user.email } });
}
