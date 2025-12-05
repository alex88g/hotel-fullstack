# 🏨 Bookify – Hotel Booking Management System
Fullstack-projekt byggt med **ASP.NET Core 8 (Backend)** och **React + TypeScript + Vite (Frontend)**.

Bookify är en komplett administrationsplattform där personal kan hantera:

- Hotell  
- Rum  
- Bilder för både hotell och rum  
- Kunder  
- Bokningar  

Systemet följer en ren arkitektur och är uppdelat i backend & frontend med tydliga lager.

---

## 📚 Innehåll
1. Beskrivning av projektet  
2. Tekniker och språk  
3. Backend-struktur  
4. Frontend-struktur  
5. Installationer & krav  
6. Starta projektet  
7. Databasmodell  
8. API-struktur  
9. Migrations  
10. Funktioner  
11. Kontakt  

---

## 🧾 Beskrivning av projektet
Bookify är ett internt managementsystem för hotellkedjor. Administratörer kan:

✔ Skapa och redigera hotell  
✔ Lägga till bilder per hotell  
✔ Lägga till rum med kapacitet, bild och hotell-ID  
✔ Redigera rum  
✔ Ta bort rum eller hotell  
✔ Hantera kunder  
✔ Skapa och administrera bokningar  

Systemet använder en modern fullstack-arkitektur:

- **Backend:** REST API i C# / .NET 8  
- **Frontend:** React + TypeScript  
- **Databas:** SQL Server via Entity Framework Core  

---

## 🛠 Tekniker och språk

### Backend
| Teknik | Beskrivning |
|--------|-------------|
| ASP.NET Core 8 | Web API |
| C# | Backend & affärslogik |
| Entity Framework Core 8 | ORM och migrations |
| SQL Server | Databas |
| Repository Pattern | Ren dataåtkomst |
| DTOs / Response DTOs | För ren API-output |
| Mapper | Model → DTO |

---

### Frontend
| Teknik | Beskrivning |
|--------|-------------|
| React 18 + TypeScript | UI och logik |
| Vite | Dev-server |
| Axios | API-anrop |
| Tailwind CSS | Styling |
| React Icons | Ikoner |

---

## 📁 Backend-struktur

```
BookifyAPI/
│
├── Controllers/
├── Services/
├── Repositories/
├── DTOs/
├── DTOs/Responses/
├── Mappers/
├── Models/
└── Data/
```

---

## 💻 Frontend-struktur

```
src/
│
├── api/
├── components/
│   ├── HotelCard.tsx
│   ├── RoomCard.tsx
│   ├── RoomForm.tsx
│   └── ui/
├── pages/
└── App.tsx
```

---

## 🧩 Installationer & krav

Du behöver:

- Node.js 18+  
- .NET SDK 8  
- SQL Server (LocalDB räcker)

---

## 🚀 Starta projektet

### Backend
```
cd BookifyAPI
dotnet restore
dotnet ef database update
dotnet run
```

Backend körs på **http://localhost:5210**

---

### Frontend
```
cd bookify-frontend
npm install
npm run dev
```

Frontend körs på **http://localhost:5173**

---

## 🗄 Databasmodell

```
Hotel (1) ---- (M) Room ---- (M) Booking ---- (1) Customer
```

**Hotel**  
- Id  
- Name  
- ImageUrl  

**Room**  
- Id  
- Number  
- Capacity  
- HotelId  
- ImageUrl  

**Customer**  
- Id  
- FullName  

**Booking**  
- Id  
- From / To  
- RoomId  
- CustomerId  

---

## 🔌 API-struktur

### Hotels
```
GET    /api/hotels
POST   /api/hotels
PUT    /api/hotels/{id}
DELETE /api/hotels/{id}
```

### Rooms
```
GET    /api/rooms
POST   /api/rooms
PUT    /api/rooms/{id}
DELETE /api/rooms/{id}
```

---

## 🧱 Migrations

Skapa migration:

```
dotnet ef migrations add AddHotelAndRoomImageUrl
```

Uppdatera databas:

```
dotnet ef database update
```

---

## 🌟 Funktioner

### Hotel Management
- Skapa hotell  
- Redigera namn & bild  
- Ta bort hotell  
- Visa rum tillhörande hotellet  

### Room Management
- Ange rum nummer  
- Ange kapacitet  
- Koppla rum till hotell  
- Lägga till bild  
- Redigera rum  
- Ta bort rum  

### Customer Management
- Lägg till kunder  
- Lista kunder  

### Booking Management
- Boka rum  
- Ange datum  
- Koppla kund & rum  

---

## 📬 Kontakt
Skapad av **Alexander**  
Fullstack-projekt med modern arkitektur.
