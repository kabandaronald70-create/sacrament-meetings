import { getMeetings } from "@/lib/meetings-db";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const date = searchParams.get("date");

  // Pass the date to the DB function so it filters correctly
  const meetings = await getMeetings(date ?? undefined);

  return Response.json(meetings);
}
