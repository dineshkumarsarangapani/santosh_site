import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './site/AppRoutes';
import './site/styles/tokens.css';
import './site/styles/base.css';
import './site/styles/components.css';

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
