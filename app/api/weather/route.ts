
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const adm4 = searchParams.get("adm4");

  if (!adm4) {
    return NextResponse.json(
      { message: "Kode ADM4 wajib diisi" },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(
      `https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4=${encodeURIComponent(adm4)}`
    );

    if (!response.ok) {
      return NextResponse.json(
        { message: "Gagal mengambil data BMKG" },
        { status: response.status }
      );
    }

    const data = await response.json();

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { message: "Terjadi kesalahan saat menghubungi BMKG" },
      { status: 500 }
    );
  }
}
