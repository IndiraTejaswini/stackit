import Navbar from "./Navbar";
import Grainient from "../effects/Grainient";

function Layout({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col">

      {/* Animated Background */}
      <div className="fixed inset-0 -z-20">
        <Grainient
          color1="#e3d2e2"
          color2="#9e93ca"
          color3="#c7bfcf"
          timeSpeed={0.25}
          colorBalance={0}
          warpStrength={1}
          warpFrequency={5}
          warpSpeed={2}
          warpAmplitude={50}
          blendAngle={0}
          blendSoftness={0.05}
          rotationAmount={500}
          noiseScale={2}
          grainAmount={0.1}
          grainScale={2}
          grainAnimated={false}
          contrast={1.5}
          gamma={1}
          saturation={1}
          centerX={0}
          centerY={0}
          zoom={0.9}
        />
      </div>

      {/* Background glass blur layer */}
      <div className="fixed inset-0 bg-white/15 backdrop-blur-[2px] -z-10"></div>

      {/* Main content wrapper */}
      <div className="w-full flex-1 flex flex-col">
        <Navbar />

        {/* Page Content Panel */}
        <main className="relative z-10 max-w-7xl mx-auto px-6 pt-8 pb-16 flex-1 w-full">
          {children}
        </main>
      </div>

    </div>
  );
}

export default Layout;