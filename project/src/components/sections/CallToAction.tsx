import React from 'react';
import { Phone } from 'lucide-react';

const CallToAction = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-teal-500 via-teal-600 to-teal-700 flex items-center">
      <div className="container mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight px-2">
          Gata să redai strălucirea mașinii tale?
        </h2>
        <p className="text-base sm:text-lg lg:text-xl text-teal-100 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed px-4">
          Contactează-ne astăzi și beneficiază de servicii profesionale de auto detailing 
          care vor face mașina ta să arate ca nouă.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6 sm:mb-8 px-4">
          <button className="bg-white text-teal-600 hover:bg-gray-100 px-6 sm:px-8 py-3 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-2xl flex items-center justify-center space-x-3 w-full sm:w-auto sm:min-w-[200px]">
            <Phone size={20} />
            <span>Rezervă Acum</span>
          </button>
          <button className="border-3 border-white text-white hover:bg-white hover:text-teal-600 px-6 sm:px-8 py-3 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 w-full sm:w-auto sm:min-w-[200px]">
            Vezi Prețurile
          </button>
        </div>

        <div className="text-teal-100 px-4">
          <p className="text-base sm:text-lg font-medium">📞 +40 721 234 567 • 📍 București</p>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;