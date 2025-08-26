# Land Permit Management System - Frontend

A modern, responsive Next.js frontend for the Land Permit Management System.

## 🚀 Features

- **Modern UI/UX**: Built with Tailwind CSS for a beautiful, responsive design
- **Type Safety**: Full TypeScript support with proper type definitions
- **Form Handling**: React Hook Form with Zod validation
- **Real-time Updates**: Live permit status tracking and notifications
- **File Upload**: Drag & drop file upload with support for multiple formats
- **Responsive Design**: Mobile-first approach with desktop optimization
- **Authentication**: Secure login/logout with JWT token management
- **Admin Panel**: Role-based access control for administrators

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **State Management**: React hooks (useState, useEffect)
- **HTTP Client**: Native fetch API
- **Build Tool**: Vite (via Next.js)

## 📁 Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── dashboard/         # Dashboard page
│   ├── login/            # Login page
│   ├── permits/          # Permit management pages
│   └── layout.tsx        # Root layout
├── components/            # Reusable components
│   ├── forms/            # Form components
│   └── layout/           # Layout components
├── lib/                  # Utility functions
├── services/             # API service layer
├── types/                # TypeScript type definitions
└── globals.css           # Global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Backend Spring Boot application running

### Installation

1. **Clone the repository**

   ```bash
   cd frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the frontend directory:

   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8080/api
   ```

4. **Run the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### Environment Variables

| Variable              | Description          | Default                     |
| --------------------- | -------------------- | --------------------------- |
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://localhost:8080/api` |

### Backend Integration

The frontend is designed to work with the Spring Boot backend. Ensure the backend is running and accessible at the configured API URL.

## 📱 Pages & Features

### Landing Page (`/`)

- Hero section with call-to-action
- Feature overview
- Statistics display
- How it works guide

### Login (`/login`)

- User authentication form
- JWT token management
- Error handling and validation

### Dashboard (`/dashboard`)

- Permit statistics overview
- Recent permit activity
- Quick action buttons
- Status summaries

### Permits List (`/permits`)

- All user permits display
- Search and filtering
- Status-based organization
- Quick actions (view, edit)

### New Permit (`/permits/new`)

- Comprehensive application form
- File upload support
- Real-time validation
- Progress tracking

## 🎨 UI Components

### Layout Components

- **Header**: Navigation, user menu, mobile responsive
- **Layout**: Page wrapper with consistent spacing
- **Footer**: Copyright and links

### Form Components

- **PermitForm**: Main permit application form
- **FileUpload**: Drag & drop file handling
- **Validation**: Real-time form validation

### Display Components

- **PermitCard**: Individual permit display
- **StatusBadge**: Status indicators with colors
- **StatCard**: Dashboard statistics

## 🔐 Authentication

The frontend uses JWT tokens for authentication:

1. **Login**: User credentials → JWT token
2. **Storage**: Token stored in localStorage
3. **Requests**: Token included in Authorization header
4. **Expiry**: Automatic redirect to login on token expiry

## 📁 File Upload

- **Supported Formats**: PDF, DOC, DOCX, JPG, JPEG, PNG
- **Drag & Drop**: Modern file upload interface
- **Multiple Files**: Batch upload support
- **Size Limits**: Configurable file size restrictions
- **Progress**: Upload progress indicators

## 🎯 Key Features

### User Experience

- **Responsive Design**: Works on all device sizes
- **Loading States**: Smooth loading animations
- **Error Handling**: User-friendly error messages
- **Form Validation**: Real-time input validation

### Performance

- **Code Splitting**: Automatic route-based splitting
- **Optimized Images**: Next.js image optimization
- **Bundle Analysis**: Built-in performance monitoring
- **Lazy Loading**: Component-level lazy loading

### Accessibility

- **Semantic HTML**: Proper heading structure
- **ARIA Labels**: Screen reader support
- **Keyboard Navigation**: Full keyboard support
- **Color Contrast**: WCAG compliant color schemes

## 🧪 Testing

### Running Tests

```bash
npm run test
```

### Test Coverage

```bash
npm run test:coverage
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Environment Setup

Ensure all environment variables are properly configured for production.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

- Check the documentation
- Review existing issues
- Create a new issue with detailed information

## 🔄 Updates

Stay updated with the latest changes:

- Follow the repository
- Check release notes
- Review changelog

---

**Built with ❤️ using Next.js and Tailwind CSS**
