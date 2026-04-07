import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './components/ui/theme-provider.jsx'
import Footer from './components/footer.jsx'
import { BrowserRouter } from 'react-router-dom'
import SocialLinks from './components/social-links.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <BrowserRouter>
        <App />
      <SocialLinks/>
      </BrowserRouter>
      <Footer />
    </ThemeProvider>
  </StrictMode>
)
