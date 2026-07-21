import { ConfigProvider, LanguageProvider } from '@/providers';
import { LANGUAGES, translations } from '@/config';
import Stories from './components/Stories/Stories';
import './App.css';

// Clear any stored language that is no longer in the supported list so
// LanguageProvider doesn't read a stale locale and display raw keys.
const validCodes = new Set(LANGUAGES.map((l) => l.code));
try {
    const stored = localStorage.getItem('language');
    if (stored && !validCodes.has(stored)) localStorage.removeItem('language');
} catch { /* ignore */ }

export default function App() {
    return (
        <ConfigProvider>
            <LanguageProvider defaultLocale="ti" translations={translations}>
                <Stories />
            </LanguageProvider>
        </ConfigProvider>
    );
}
