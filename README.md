# NexaSight Analytics Dashboard

A comprehensive, modern analytics dashboard built with React, Redux, and Material-UI. This application provides real-time data visualization, interactive charts, and detailed analytics to help you make data-driven decisions.

## 🚀 Features

### Core Features
- **Real-Time Analytics**: Get instant access to your business metrics with live data updates
- **Interactive Charts**: Multiple chart types including Bar, Line, Pie, and Area charts
- **Data Visualization**: Beautiful and responsive data visualizations with Recharts
- **User Authentication**: Secure login/signup system with localStorage persistence
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Fully responsive layout that works on all devices

### Dashboard Features
- **Overview Analytics**: Comprehensive overview of product performance
- **Performance Metrics**: Detailed performance analysis with conversion rates and revenue tracking
- **Trend Analysis**: Track engagement scores, growth rates, and popularity indices
- **Distribution View**: Visual distribution of data with interactive pie charts
- **Product Table**: Filterable product table with category, engagement score, and rating filters
- **Statistics Cards**: Key metrics displayed in beautiful gradient cards

### Additional Features
- **About Page**: Learn more about the dashboard and its features
- **Contact Page**: Contact form and information
- **Professional UI**: Modern gradient designs with smooth animations
- **Google Sans Font**: Clean and professional typography throughout

## 🛠️ Technology Stack

- **Frontend Framework**: React 18
- **State Management**: Redux Toolkit
- **UI Library**: Material-UI (MUI)
- **Charts**: Recharts
- **Styling**: Material-UI styled components, CSS
- **Build Tool**: Vite
- **Language**: TypeScript/JavaScript

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Dashboard APP"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🎯 Usage

### Getting Started

1. **Sign Up**: Create a new account by clicking "Sign Up" on the login page
2. **Login**: Use your credentials to access the dashboard
3. **Explore**: Navigate through different tabs to view various analytics

### Dashboard Navigation

- **Overview Analytics**: View product overview with swipes, purchases, and returns
- **Performance Metrics**: Analyze conversion rates, revenue, and profit margins
- **Trend Analysis**: Track engagement scores and growth trends
- **Distribution View**: See data distribution through pie charts

### Product Table

Filter products by:
- **Category**: Filter by product category
- **Engagement Score**: Filter by engagement score ranges
- **Rating**: Filter by product ratings

## 📁 Project Structure

```
Dashboard APP/
├── public/
│   └── products.json          # Product data
├── src/
│   ├── components/
│   │   ├── About.jsx           # About page component
│   │   ├── Charts.jsx          # Reusable chart component
│   │   ├── Contact.jsx         # Contact page component
│   │   ├── Dashboard.jsx       # Main dashboard component
│   │   ├── Footer.jsx          # Footer component
│   │   ├── Login.jsx           # Login page component
│   │   ├── Navbar.jsx          # Navigation bar component
│   │   ├── PerformanceCharts.jsx  # Performance charts
│   │   ├── ProductTable.jsx   # Product table with filters
│   │   ├── Signup.jsx          # Signup page component
│   │   ├── StatsCards.jsx      # Statistics cards
│   │   ├── TrendCharts.jsx     # Trend analysis charts
│   │   └── WelcomeSection.jsx  # Welcome message component
│   ├── context/
│   │   └── AuthContext.jsx     # Authentication context
│   ├── redux/
│   │   ├── hooks.ts            # Redux hooks
│   │   ├── productsSlice.js    # Products Redux slice
│   │   └── store.ts            # Redux store configuration
│   ├── api/
│   │   └── products.js         # API functions
│   ├── theme.js                # Material-UI theme configuration
│   ├── App.tsx                 # Main App component
│   ├── main.tsx                # Application entry point
│   └── index.css               # Global styles
├── package.json
└── README.md
```

## 🎨 Features in Detail

### Authentication System
- User registration with username, email, and password
- Secure login with validation
- User data persisted in localStorage
- Welcome message with user's name

### Data Visualization
- **Bar Charts**: Compare multiple metrics side by side
- **Line Charts**: Track trends over time
- **Pie Charts**: Visualize data distribution with numbered slices
- **Area Charts**: Show cumulative data with gradients

### Statistics Cards
- Average Engagement Score
- Total Purchases
- Total Swipes
- Average Rating
- Total Sales Amount (in Rupees)

### Product Management
- View all products in a filterable table
- Filter by category, engagement score, and rating
- Real-time filter updates
- Responsive table design

## 🌈 Color Scheme

The application uses a modern gradient color palette:
- Primary: `#667eea` to `#764ba2`
- Secondary: `#f093fb` to `#f5576c`
- Accent: `#43e97b` to `#38f9d7`
- Additional: `#4facfe`, `#fa709a`, `#fee140`

## 📱 Responsive Design

The dashboard is fully responsive and optimized for:
- Desktop (1920px and above)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🔒 Security Notes

- User credentials are stored in localStorage (client-side only)
- In production, implement proper backend authentication
- Passwords should be hashed before storage
- Use HTTPS for all API communications

## 🚧 Future Enhancements

- [ ] Backend API integration
- [ ] Real-time data updates via WebSocket
- [ ] Export data to CSV/PDF
- [ ] Advanced filtering options
- [ ] User role management
- [ ] Email notifications
- [ ] Data refresh intervals
- [ ] Custom date range selection

## 📝 Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint

## 👤 Author

**Ankita Swain**

- Email: ankitaswains2501@gmail.com
- Phone: xxxxxxxxxx
- Location: Bengaluru, Karnataka, India

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Material-UI for the component library
- Recharts for chart visualization
- React and Redux communities for excellent documentation

## 📞 Support

For support, email ankitaswains2501@gmail.com or use the Contact page in the application.

---

**Dashboard Designed & Developed by Ankita Swain**
