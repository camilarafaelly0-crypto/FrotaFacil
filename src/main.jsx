import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { FrotaRecursos } from './recursos/FrotaRecursos.jsx';
import './style.css';
import './recursos/temas.css';
import './recursos/recursos.css';
createRoot(document.getElementById('root')).render(<FrotaRecursos><App/></FrotaRecursos>);
