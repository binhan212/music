import { Role } from "@prisma/client";
import { redirect } from "next/navigation";

import { auth } from "../../../../auth";
import { prisma } from "@/lib/prisma";

export async function requireAdmin() {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) {
    redirect("/admin/access-denied");
  }

  const user = await prisma.user.findUnique({ where: { email }, select: { id: true, role: true } });
  if (!user || user.role !== Role.ADMIN) {
    redirect("/admin/access-denied");
  }

  return user;
}
