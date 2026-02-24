import Header from './components/Header';
import Hero3D from './components/Hero3D';
import PrecisionTelemetry from './components/PrecisionTelemetry';
import MaterialDataCore from './components/MaterialDataCore';
import QuoteTerminal from './components/QuoteTerminal';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-cyan-500/30">
      <Header />
      <main>
        <Hero3D />
        <PrecisionTelemetry />
        <MaterialDataCore />
        <QuoteTerminal />
      </main>
      <Footer />
    </div>
  )
}

export default App
