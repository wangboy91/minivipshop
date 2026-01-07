# MiniVipShop

MiniVipShop is a comprehensive e-commerce solution featuring a robust backend API and modern frontend applications for both administration and customer storefronts.

## Project Structure

- **server/**: ASP.NET Core Web API backend (MiniVipShop.API, Application, Domain, Infrastructure).
- **client/web/**: Customer-facing web application built with Vue 3.
- **client/admin/**: Administration panel built with Vue 3.
- **front-design/**: Static frontend designs and prototypes.

## Tech Stack

- **Backend**: C# .NET Core
- **Frontend**: Vue.js 3, Vite
- **Database**: PostgreSQL

## Getting Started

### Backend

Navigate to the server directory:
```bash
cd server
dotnet restore
dotnet run --project MiniVipShop.API
```

### Frontend (Web & Admin)

Navigate to the respective client directory:

```bash
cd client/web
# or
cd client/admin

npm install
npm run dev
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
