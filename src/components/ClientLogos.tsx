import qantasLogo from "figma:asset/e04814c911dc41056f5e7a5050dce4995d4c64e1.png";
import missionAustraliaLogo from "figma:asset/65a7d42ba71923c180444c11ce609b151bd53a05.png";
import emiLogo from "figma:asset/be674b5d7622f487a3fcdb9b2c6c814646522160.png";
import hllsLogo from "figma:asset/8b791bfb686d9e5726400c83dae200e5f3f2dd47.png";
import fcsLogo from "figma:asset/a3a4a3f5f862dee6b96cb957f5c84c6c9a895b23.png";
import gloriaJeansLogo from "figma:asset/f8687ffb516c057269198e64034b3fcd61d74d0e.png";
import wesleyMissionLogo from "figma:asset/6fa4ebb45326ce20212ca35fd95b2991f355bef2.png";
import waterForwaterLogo from "figma:asset/2b00a64f392a44df3ac900bf75e54f1432f12f9a.png";
import soundwaveTouringLogo from "figma:asset/a44c200ebe26c20fb7ccd918d1118233299c5058.png";
import providentIntegrityLogo from "figma:asset/f2c09e170b1e0d9f3f1d08c17224a37ba32d4994.png";
import planetShakersLogo from "figma:asset/7d1c7e1ab4595e30f15487f38551ec4827384e47.png";
import hillsongLogo from "figma:asset/64f6f63382abe211d742b1e67de0baa867037d2b.png";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function ClientLogos() {
  const clients = [
    "APEX",
    "VERTEX",
    "MOMENTUM",
    "CATALYST",
    "KINETIC",
    "NEXUS",
    "ELEVATION",
    "PARADIGM",
    "FRONTIER",
    "ASCENT",
    "ZENITH",
    "SUMMIT"
  ];

  return (
    <section className="py-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-sm uppercase tracking-widest text-slate-500 mb-12">
          Trusted by Industry Leaders
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {clients.map((client) => (
            <div
              key={client}
              className="flex items-center justify-center p-6 bg-white rounded-lg border border-slate-200 hover:border-slate-400 transition-colors"
            >
              {client === "APEX" ? (
                <ImageWithFallback src={qantasLogo} alt="Qantas Foundation" className="w-32 h-auto object-contain" />
              ) : client === "VERTEX" ? (
                <ImageWithFallback src={missionAustraliaLogo} alt="Mission Australia" className="w-32 h-auto object-contain" />
              ) : client === "MOMENTUM" ? (
                <ImageWithFallback src={emiLogo} alt="EMI" className="w-32 h-auto object-contain" />
              ) : client === "CATALYST" ? (
                <ImageWithFallback src={hllsLogo} alt="HLLS" className="w-32 h-auto object-contain" />
              ) : client === "KINETIC" ? (
                <ImageWithFallback src={fcsLogo} alt="FCS" className="w-32 h-auto object-contain" />
              ) : client === "NEXUS" ? (
                <ImageWithFallback src={gloriaJeansLogo} alt="Gloria Jeans" className="w-32 h-auto object-contain" />
              ) : client === "ELEVATION" ? (
                <ImageWithFallback src={wesleyMissionLogo} alt="Wesley Mission" className="w-32 h-auto object-contain" />
              ) : client === "PARADIGM" ? (
                <ImageWithFallback src={waterForwaterLogo} alt="Water Forwater" className="w-32 h-auto object-contain" />
              ) : client === "FRONTIER" ? (
                <ImageWithFallback src={soundwaveTouringLogo} alt="Soundwave Touring" className="w-32 h-auto object-contain" />
              ) : client === "ASCENT" ? (
                <ImageWithFallback src={providentIntegrityLogo} alt="Provident Integrity Distribution" className="w-32 h-auto object-contain" />
              ) : client === "ZENITH" ? (
                <ImageWithFallback src={planetShakersLogo} alt="Planet Shakers" className="w-32 h-auto object-contain" />
              ) : client === "SUMMIT" ? (
                <ImageWithFallback src={hillsongLogo} alt="Hillsong" className="w-32 h-auto object-contain" />
              ) : (
                <div className="text-xl tracking-wider text-slate-700">
                  {client}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}