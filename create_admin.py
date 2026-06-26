import asyncio
import os
import bcrypt
from prisma import Prisma
from dotenv import load_dotenv

# Muat file .env dari folder backend
load_dotenv(os.path.join('backend', '.env'))

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

async def create_admin():
    db = Prisma()
    await db.connect()
    
    username = "admin"
    password = "admin123"
    
    # Cek apakah user sudah ada
    existing = await db.user.find_first(where={"username": username})
    
    if existing:
        print(f"\n[INFO] User '{username}' sudah ada di database.")
    else:
        # Buat user admin baru
        await db.user.create(
            data={
                "username": username,
                "passwordHash": hash_password(password),
                "role": "admin"
            }
        )
        print("\n" + "="*45)
        print(" BERHASIL: User Admin pertama telah dibuat! ")
        print("="*45)
        print(f" Username : {username}")
        print(f" Password : {password}")
        print("="*45)
        print("Silakan gunakan kredensial ini untuk login.\n")
    
    await db.disconnect()

if __name__ == "__main__":
    asyncio.run(create_admin())
