// web/src/App.tsx
import { TaxWidget } from './components/TaxWidget';

export default function App() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0f1e',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
    }}>
      <TaxWidget />
    </div>
  );
}
