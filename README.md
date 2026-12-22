# BloodBridge 🩸

### Every Drop Connects a Life.

BloodBridge is a blood donation platform that connects blood donors with people
who urgently need blood. It provides a user-friendly platform to search for
donors, manage donation requests, and support blood donation activities.

## 🌐 Live Website

https://bloodbridge-connects.vercel.app/

## 🎯 Project Purpose

The main goal of BloodBridge is to make blood donation easier, faster, and more
accessible. It helps people find suitable blood donors based on blood group and
location while providing an organized platform for managing donation requests.

## ✨ Key Features

- User registration and login using Better Auth.
- Role-based dashboards for Admin, Donor, and Volunteer.
- Donor registration with profile image, blood group, district, and upazila.
- Create, view, update, and manage blood donation requests.
- Search donors by blood group, district, and upazila.
- Donation status management: Pending, In Progress, Done, and Canceled.
- Admin user management with role and account status controls.
- Funding system with Stripe payment integration.
- Dashboard statistics with interactive charts.
- Export donor search results as PDF.
- AI-powered chatbot for blood donation-related questions.
- Responsive design for mobile, tablet, and desktop.
- Smooth UI animations using Motion.

## 🛠️ Technologies Used

### Frontend

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React
- Sonner

### Authentication & API

- Better Auth
- JWT
- Fetch API

### Additional Packages

- Motion
- Recharts
- jsPDF
- jspdf-autotable

### External Services

- ImageBB – Profile image hosting
- Stripe – Payment integration
- Gemini API – AI chatbot

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/tarekcodes62/bloodbridge-client.git
```

### 2. Navigate to the project directory

```bash
cd bloodbridge-client
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory and add:

```env
NEXT_PUBLIC_BETTER_AUTH_URL=your_backend_url
NEXT_PUBLIC_API_URL=your_backend_api_url
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
```

Replace the placeholder values with your actual configuration.

### 5. Run the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## 📁 Project Structure

```text
src/
├── app/
│   ├── dashboard/
│   ├── donation-requests/
│   ├── funding/
│   ├── search/
│   └── page.tsx
│
├── components/
│   ├── home/
│   ├── dashboard/
│   ├── shared/
│   └── ui/
│
├── lib/
│   ├── api/
│   ├── auth/
│   └── utils/
│
├── types/
└── styles/
```

## 🔐 Security

- Better Auth handles user authentication.
- JWT protects private API endpoints.
- Role-based authorization controls dashboard access.
- Environment variables protect application configuration.

## 👨‍💻 Developer

**Tarek Rahman**

- GitHub: https://github.com/tarekcodes62
- Portfolio: https://tarek-rahman.vercel.app/
- LinkedIn: https://linkedin.com/in/tarek-rahman1/

---

**BloodBridge — Every Drop Connects a Life.** 🩸
