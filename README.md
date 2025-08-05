# ADmyBRAND Insights - Analytics Dashboard

A modern, AI-powered analytics dashboard for digital marketing agencies built with Next.js 14, TypeScript, and shadcn/ui.

## 🚀 Features

### 📊 Core Analytics
- **Real-time Metrics Dashboard** - Revenue, Users, Conversions, Growth tracking
- **Interactive Data Visualizations** - Line charts, bar charts, and donut charts
- **Advanced Data Tables** - Sorting, filtering, pagination, and search
- **Export Functionality** - PDF and CSV export capabilities

### 🎨 UI/UX Excellence
- **Modern Design System** - Consistent colors, typography, and spacing
- **Dark/Light Mode** - Seamless theme switching with system preference detection
- **Responsive Design** - Optimized for desktop, tablet, and mobile
- **Smooth Animations** - Micro-interactions and loading states
- **Beautiful Loading Skeletons** - Enhanced user experience during data loading

### ⚡ Technical Features
- **Real-time Updates** - Auto-refresh data simulation every 30 seconds
- **Component Architecture** - Reusable, modular components
- **TypeScript Integration** - Full type safety and IntelliSense
- **Performance Optimized** - Lazy loading and efficient rendering

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Icons**: Lucide React
- **Theme**: next-themes

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (version 18.0 or higher)
- **npm** (version 8.0 or higher)
- A modern web browser (Chrome, Firefox, Safari, Edge)

## 🚀 Quick Start

### 1. Installation

The project dependencies should already be installed. If not, run:

```bash
npm install
```

### 2. Development Server

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### 3. Build for Production

To create a production build:

```bash
npm run build
```

### 4. Start Production Server

To start the production server:

```bash
npm start
```

## 📁 Project Structure

```
├── app/
│   ├── dashboard/
│   │   ├── analytics/          # Analytics specific pages
│   │   ├── reports/            # Reports and data tables
│   │   └── settings/           # Dashboard settings
│   ├── globals.css             # Global styles and CSS variables
│   ├── layout.tsx              # Root layout with theme provider
│   └── page.tsx                # Home page
├── components/
│   ├── dashboard/              # Dashboard-specific components
│   ├── charts/                 # Chart components (Line, Bar, Donut)
│   ├── tables/                 # Data table components
│   ├── theme/                  # Theme toggle and providers
│   └── ui/                     # shadcn/ui components
├── lib/
│   ├── data/                   # Mock data and data utilities
│   ├── types/                  # TypeScript type definitions
│   └── utils.ts                # Utility functions
├── hooks/                      # Custom React hooks
└── public/                     # Static assets
```

## 🎯 Key Pages and Features

### Dashboard Overview (`/`)
- **Metrics Cards**: Revenue, Users, Conversions, Growth percentage
- **Revenue Chart**: Interactive line chart with trend analysis
- **Traffic Sources**: Donut chart showing traffic distribution
- **Recent Activity**: Real-time activity feed

### Analytics Page (`/dashboard/analytics`)
- **Performance Metrics**: Detailed analytics with multiple chart types
- **Comparison Tools**: Period-over-period analysis
- **Custom Date Ranges**: Flexible date filtering

### Reports Page (`/dashboard/reports`)
- **Data Tables**: Comprehensive data with advanced filtering
- **Export Options**: PDF and CSV download functionality
- **Search & Sort**: Real-time table manipulation

## 🎨 Design System

### Colors
- **Primary**: Blue (#3B82F6) - Main brand color
- **Secondary**: Emerald (#10B981) - Success and growth indicators
- **Accent**: Orange (#F59E0B) - Highlights and CTAs
- **Success**: Green (#22C55E) - Positive metrics
- **Warning**: Amber (#F59E0B) - Attention indicators
- **Error**: Red (#EF4444) - Negative metrics

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)
- **Line Heights**: 150% for body text, 120% for headings

### Spacing
- **Base Unit**: 8px
- **Scale**: 8px, 16px, 24px, 32px, 48px, 64px, 96px

## 🔧 Customization

### Adding New Charts
1. Create a new component in `components/charts/`
2. Import and use Recharts components
3. Follow the existing theming patterns
4. Add TypeScript interfaces for data structure

### Modifying Theme
1. Update CSS variables in `app/globals.css`
2. Modify the theme configuration in `tailwind.config.ts`
3. Update component styles to use new theme variables

### Adding New Data Sources
1. Create data interfaces in `lib/types/`
2. Add data generation in `lib/data/`
3. Update components to consume new data structure

## 🚦 Performance Optimization

- **Lazy Loading**: Charts and heavy components are loaded on demand
- **Memoization**: React.memo and useMemo for expensive calculations
- **Code Splitting**: Automatic code splitting with Next.js
- **Image Optimization**: Next.js Image component for optimal loading

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Mobile Support

The dashboard is fully responsive and optimized for:
- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px and above

## 🔄 Real-time Features

- **Auto-refresh**: Data updates every 30 seconds
- **Live Metrics**: Simulated real-time data changes
- **WebSocket Ready**: Architecture supports real WebSocket integration

## 📊 Data Export

- **PDF Export**: Complete dashboard snapshots
- **CSV Export**: Raw data download for analysis
- **Scheduled Reports**: Future enhancement capability

## 🎭 Theme Features

- **System Preference**: Automatically detects user's system theme
- **Manual Toggle**: Easy switching between light and dark modes
- **Persistent Storage**: Theme preference saved in localStorage
- **Smooth Transitions**: Animated theme switching

## 🛡️ Security Considerations

- **Client-side Only**: No sensitive data exposure
- **Mock Data**: All data is simulated for demonstration
- **Type Safety**: Full TypeScript coverage prevents runtime errors

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For questions or support, please contact the development team or create an issue in the repository.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**ADmyBRAND Insights** - Empowering digital marketing agencies with beautiful, actionable analytics.

## Dashboard Cards & Their Purposes

### 1. Traffic Sources Card
- **Purpose:** Visualizes the distribution of website traffic sources (e.g., Organic Search, Paid Advertising, Social Media, Direct Traffic) using a pie chart.
- **Use:** Helps identify which channels are driving the most visitors and how each source is trending.

### 2. User Growth Card
- **Purpose:** Displays a line chart of user registrations over time.
- **Use:** Tracks user acquisition trends and growth rate.

### 3. Revenue Card
- **Purpose:** Shows total revenue and a bar chart of monthly revenue.
- **Use:** Monitors financial performance and identifies revenue trends.

### 4. Engagement Card
- **Purpose:** Visualizes average session duration and engagement metrics with a donut chart.
- **Use:** Measures user engagement quality and session activity.

### 5. Conversion Rate Card
- **Purpose:** Displays the current conversion rate and a trend chart.
- **Use:** Tracks the effectiveness of marketing and product changes.

### 6. Top Pages Card
- **Purpose:** Lists the most visited pages with a horizontal bar chart.
- **Use:** Identifies popular content and helps optimize site structure.

### 7. Demographics Card
- **Purpose:** Shows user demographics (age, gender, location) with pie and bar charts.
- **Use:** Understands audience composition for targeted marketing.

---

## Setup Requirements

- Node.js (v18 or higher)
- npm (v9 or higher)

---

## Installation

```bash
npm install
npm run dev
```
## Sample Output

<img width="1857" height="930" alt="Screenshot 2025-08-05 193142" src="https://github.com/user-attachments/assets/fcb720c1-be30-4aa8-b43d-715cf75d5a9b" />
<img width="1855" height="929" alt="Screenshot 2025-08-05 193212" src="https://github.com/user-attachments/assets/05b8c32e-c4c2-4fd9-a3ed-c416624c6922" />
<img width="1860" height="925" alt="Screenshot 2025-08-05 193238" src="https://github.com/user-attachments/assets/54768361-d057-4671-b77a-f8a7799f7b2a" />
<img width="1858" height="941" alt="Screenshot 2025-08-05 193304" src="https://github.com/user-attachments/assets/faa34b3f-ca5d-44e1-b396-1fb76f6633ce" />
<img width="1862" height="938" alt="Screenshot 2025-08-05 193326" src="https://github.com/user-attachments/assets/0a9f27c6-42b6-4efc-bda6-487b2d2da773" />
<img width="1856" height="928" alt="Screenshot 2025-08-05 193110" src="https://github.com/user-attachments/assets/7a56e69d-bacf-44fd-bbd1-2b4a5c95b254" />
