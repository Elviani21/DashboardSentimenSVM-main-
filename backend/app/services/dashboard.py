from ..db import db

class DashboardService:
    async def get_stats(self, fakultas: str = None):
        """Mengambil statistik utama (KPI) untuk dashboard."""
        where_clause = {}
        if fakultas:
            where_clause["namaTempat"] = fakultas

        # Total Ulasan
        total_ulasan = await db.ulasankampus.count(where=where_clause)
        
        # Rata-rata Rating
        # Prisma Python client aggregations
        agg = await db.ulasankampus.group_by(
            by=['namaTempat'],
            avg={'rating': True},
            where=where_clause
        )
        avg_rating = agg[0]['_avg']['rating'] if agg else 0

        # Distribusi Sentimen
        sentimen_counts = await db.ulasankampus.group_by(
            by=['hasilSentimen'],
            count={'id': True},
            where=where_clause
        )
        
        sentimen_dist = {item['hasilSentimen']: item['_count']['id'] for item in sentimen_counts}
        
        return {
            "total_ulasan": total_ulasan,
            "avg_rating": round(avg_rating, 1),
            "sentimen_distribution": sentimen_dist
        }

    async def get_chart_data(self):
        """Mengambil data distribusi sentimen per fakultas untuk grafik komparasi."""
        data = await db.ulasankampus.group_by(
            by=['namaTempat', 'hasilSentimen'],
            count={'id': True}
        )
        
        # Transformasi data agar mudah dikonsumsi Recharts (format: [{fakultas: 'X', Positif: 10, Negatif: 5, ...}])
        chart_dict = {}
        for item in data:
            faks = item['namaTempat']
            sent = item['hasilSentimen']
            count = item['_count']['id']
            
            if faks not in chart_dict:
                chart_dict[faks] = {"fakultas": faks, "Positif": 0, "Negatif": 0, "Netral": 0}
            
            chart_dict[faks][sent] = count
            
        return list(chart_dict.values())

    async def get_raw_data(self, fakultas: str = None, skip: int = 0, limit: int = 10):
        """Mengambil data tabel ulasan dengan paginasi."""
        where_clause = {}
        if fakultas:
            where_clause["namaTempat"] = fakultas
            
        ulasan = await db.ulasankampus.find_many(
            where=where_clause,
            skip=skip,
            take=limit,
            order={"createdAt": "desc"}
        )
        total = await db.ulasankampus.count(where=where_clause)
        
        return {
            "data": ulasan,
            "total": total,
            "skip": skip,
            "limit": limit
        }

dashboard_service = DashboardService()
