import { MapPin, Mail, Phone } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="bg-[#1f1f1f] text-white py-2.5">
      <div className="container mx-auto max-w-[1180px] px-4">
        <div className="flex justify-between items-center gap-4 flex-wrap text-sm">
          <div className="flex gap-4 flex-wrap items-center">
            <span className="flex items-center gap-1.5">
              <MapPin size={14} />
              Via Lama 30, 09041 Dolianova (CA)
            </span>
            <a href="mailto:info@sennaporte.it" className="flex items-center gap-1.5 hover:text-[#9b7a3d] transition-colors">
              <Mail size={14} />
              info@sennaporte.it
            </a>
          </div>
          <div className="flex gap-4 flex-wrap items-center">
            <a href="tel:+393896379304" className="flex items-center gap-1.5 hover:text-[#9b7a3d] transition-colors">
              <Phone size={14} />
              +39 389 637 9304
            </a>
            <a href="tel:+393485188461" className="flex items-center gap-1.5 hover:text-[#9b7a3d] transition-colors">
              <Phone size={14} />
              +39 348 518 8461
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
