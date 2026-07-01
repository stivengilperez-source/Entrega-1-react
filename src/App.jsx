import Home from './views/Home';
import { obras } from './data/obras';

export default function App() {
  return <Home obras={obras} />;
}