
import { NextResponse } from "next/server";

const locations = [
  // Balikpapan Timur
  { name: "Manggar", adm4: "64.71.01.1001", district: "Balikpapan Timur" },
  { name: "Lamaru", adm4: "64.71.01.1002", district: "Balikpapan Timur" },
  { name: "Teritip", adm4: "64.71.01.1003", district: "Balikpapan Timur" },
  { name: "Manggar Baru", adm4: "64.71.01.1004", district: "Balikpapan Timur" },

  // Balikpapan Barat
  { name: "Baru Ilir", adm4: "64.71.02.1001", district: "Balikpapan Barat" },
  { name: "Baru Tengah", adm4: "64.71.02.1002", district: "Balikpapan Barat" },
  { name: "Baru Ulu", adm4: "64.71.02.1003", district: "Balikpapan Barat" },
  { name: "Kariangau", adm4: "64.71.02.1004", district: "Balikpapan Barat" },
  { name: "Margo Mulyo", adm4: "64.71.02.1005", district: "Balikpapan Barat" },
  { name: "Marga Sari", adm4: "64.71.02.1006", district: "Balikpapan Barat" },

  // Balikpapan Utara
  { name: "Batu Ampar", adm4: "64.71.03.1001", district: "Balikpapan Utara" },
  { name: "Gunungsamarinda", adm4: "64.71.03.1002", district: "Balikpapan Utara" },
  { name: "Karang Joang", adm4: "64.71.03.1003", district: "Balikpapan Utara" },
  { name: "Muararapak", adm4: "64.71.03.1004", district: "Balikpapan Utara" },
  { name: "Gunungsamarinda Baru", adm4: "64.71.03.1005", district: "Balikpapan Utara" },
  { name: "Graha Indah", adm4: "64.71.03.1006", district: "Balikpapan Utara" },

  // Balikpapan Tengah
  { name: "Gunungsari Ulu", adm4: "64.71.04.1001", district: "Balikpapan Tengah" },
  { name: "Gunungsari Ilir", adm4: "64.71.04.1002", district: "Balikpapan Tengah" },
  { name: "Karang Rejo", adm4: "64.71.04.1003", district: "Balikpapan Tengah" },
  { name: "Karang Jati", adm4: "64.71.04.1004", district: "Balikpapan Tengah" },
  { name: "Mekar Sari", adm4: "64.71.04.1005", district: "Balikpapan Tengah" },
  { name: "Sumber Rejo", adm4: "64.71.04.1006", district: "Balikpapan Tengah" },

  // Balikpapan Selatan
  { name: "Sepinggan", adm4: "64.71.05.1002", district: "Balikpapan Selatan" },
  { name: "Gunungbahagia", adm4: "64.71.05.1006", district: "Balikpapan Selatan" },
  { name: "Sepinggan Baru", adm4: "64.71.05.1008", district: "Balikpapan Selatan" },
  { name: "Sepinggan Raya", adm4: "64.71.05.1009", district: "Balikpapan Selatan" },
  { name: "Sungainangka", adm4: "64.71.05.1010", district: "Balikpapan Selatan" },
  { name: "Damai Baru", adm4: "64.71.05.1011", district: "Balikpapan Selatan" },
  { name: "Damai Bahagia", adm4: "64.71.05.1012", district: "Balikpapan Selatan" },

  // Balikpapan Kota
  { name: "Prapatan", adm4: "64.71.06.1001", district: "Balikpapan Kota" },
  { name: "Telaga Sari", adm4: "64.71.06.1002", district: "Balikpapan Kota" },
  { name: "Klandasan Ulu", adm4: "64.71.06.1003", district: "Balikpapan Kota" },
  { name: "Klandasan Ilir", adm4: "64.71.06.1004", district: "Balikpapan Kota" },
  { name: "Damai", adm4: "64.71.06.1005", district: "Balikpapan Kota" },
];

export async function GET() {
  return NextResponse.json(locations);
}
