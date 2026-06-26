import pandas as pd
import asyncio
from prisma import Prisma

async def seed_data():
    db = Prisma()
    await db.connect()
    
    # Membaca data dari Excel yang sudah berlabel
    file_path = 'data/Hasil_Scraping_UHO_Berlabel.xlsx'
    try:
        df = pd.read_excel(file_path)
    except Exception as e:
        print(f"Error reading file: {e}")
        await db.disconnect()
        return

    df = df.rename(columns={
        'Nama Tempat': 'nama_tempat',
        'Nama Pengguna': 'nama_pengguna',
        'Rating': 'rating',
        'Ulasan': 'teks_ulasan',
        'Sentimen': 'hasil_sentimen',
    })
    
    print(f"Memulai seeding {len(df)} data...")
    
    # Batch insert atau loop
    for _, row in df.iterrows():
        await db.ulasankampus.create(
            data={
                "namaTempat": str(row['nama_tempat']),
                "namaPengguna": str(row['nama_pengguna']),
                "rating": int(row['rating']),
                "teksUlasan": str(row['teks_ulasan']),
                "hasilSentimen": str(row['hasil_sentimen']),
            }
        )
    
    print("Seeding selesai!")
    await db.disconnect()

if __name__ == "__main__":
    asyncio.run(seed_data())
