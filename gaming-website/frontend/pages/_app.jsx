import { ThemeProvider } from 'next-themes';
import { Toaster } from 'react-hot-toast';
import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <Component {...pageProps} />
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            backdropFilter: 'blur(10px)',
            background: 'rgba(255,255,255,0.95)',
          }
        }}
      />
    </ThemeProvider>
  );
}