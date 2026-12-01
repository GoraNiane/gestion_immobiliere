import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, FileText } from 'lucide-react';
import CarteQuittance from '../components/CarteQuittance';

// Page Portail Mobile Locataire + Aperçu Quittance (identique à la maquette 2)
export default function PortailLocataire() {
  const [modePaye, setModePaye] = useState(null);

  const listeQuittances = [
    {
      id: 1,
      numero: 'QUI-2026-0142',
      periode: 'novembre 2026',
      proprietaire_nom: 'Pape Diagne',
      proprietaire_adresse: 'Dakar, Sénégal',
      locataire_nom: 'Awa Diop',
      bien_titre: 'Studio Mermoz',
      montant_loyer: 150000,
      montant_charges: 10000,
      montant_paye: 160000,
      reste_du: 0,
      mode_paiement: 'Wave',
      date_paiement: '03/11/2026',
    },
    {
      id: 2,
      numero: 'QUI-2026-0118',
      periode: 'octobre 2026',
      proprietaire_nom: 'Pape Diagne',
      proprietaire_adresse: 'Dakar, Sénégal',
      locataire_nom: 'Awa Diop',
      bien_titre: 'Studio Mermoz',
      montant_loyer: 150000,
      montant_charges: 10000,
      montant_paye: 160000,
      reste_du: 0,
      mode_paiement: 'Wave',
      date_paiement: '03/10/2026',
    },
    {
      id: 3,
      numero: 'QUI-2026-0094',
      periode: 'septembre 2026',
      proprietaire_nom: 'Pape Diagne',
      proprietaire_adresse: 'Dakar, Sénégal',
      locataire_nom: 'Awa Diop',
      bien_titre: 'Studio Mermoz',
      montant_loyer: 150000,
      montant_charges: 10000,
      montant_paye: 160000,
      reste_du: 0,
      mode_paiement: 'Orange Money',
      date_paiement: '04/09/2026',
    },
  ];

  const [quittanceActive, setQuittanceActive] = useState(listeQuittances[0]);

  // Simule un paiement Wave ou Orange Money et génère instantanément la quittance de décembre
  function simulerPaiementMobile(operateur) {
    setModePaye(operateur);
    setQuittanceActive({
      id: Date.now(),
      numero: 'QUI-2026-0155',
      periode: 'décembre 2026',
      proprietaire_nom: 'Pape Diagne',
      proprietaire_adresse: 'Dakar, Sénégal',
      locataire_nom: 'Awa Diop',
      bien_titre: 'Studio Mermoz',
      montant_loyer: 150000,
      montant_charges: 10000,
      montant_paye: 160000,
      reste_du: 0,
      mode_paiement: operateur,
      date_paiement: new Date().toLocaleDateString('fr-FR'),
    });
  }

  return (
    <div className="min-h-screen bg-[#0f172a] py-8 px-4 flex flex-col items-center justify-center">
      <div className="w-full max-w-5xl mb-6 flex items-center justify-between text-white text-sm">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-slate-300 hover:text-white">
          <ArrowLeft className="w-4 h-4" />
          Retour au Tableau de bord
        </Link>
        <span className="text-xs text-slate-400">Espace Locataire & Quittance</span>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Quittance à gauche */}
        <div className="lg:col-span-7">
          <CarteQuittance quittance={quittanceActive} />
        </div>

        {/* Téléphone du locataire à droite */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-[330px] rounded-[38px] border-[8px] border-[#1e293b] bg-[#f8fafc] shadow-2xl overflow-hidden">
            <div className="bg-[#1b263b] text-white px-6 pt-7 pb-6">
              <span className="text-xs text-[#74d2f7] block">Bonjour</span>
              <h1 className="text-xl font-extrabold mt-0.5">Awa Diop</h1>
            </div>

            <div className="p-5 space-y-5">
              {/* Carte loyer à payer */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3.5">
                <p className="text-xs text-slate-500">Loyer de décembre, à payer avant le 5</p>

                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-extrabold text-[#1b263b]">160 000</span>
                  <span className="text-xs font-semibold text-slate-500">FCFA</span>
                </div>

                {modePaye ? (
                  <div className="p-3 rounded-xl bg-[#e2f8ee] text-[#147a42] text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Payé par {modePaye} ! Quittance prête.</span>
                  </div>
                ) : (
                  <div className="space-y-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => simulerPaiementMobile('Wave')}
                      className="w-full py-3 rounded-xl bg-[#74d2f7] text-[#0f172a] font-bold text-sm"
                    >
                      Payer avec Wave
                    </button>
                    <button
                      type="button"
                      onClick={() => simulerPaiementMobile('Orange Money')}
                      className="w-full py-3 rounded-xl bg-[#ff7900] text-[#0f172a] font-bold text-sm leading-tight"
                    >
                      Payer avec Orange
                      <br />
                      Money
                    </button>
                  </div>
                )}
              </div>

              {/* Mes quittances */}
              <div className="space-y-2.5">
                <h2 className="text-xs font-extrabold text-[#1b263b] px-1">Mes quittances</h2>
                {listeQuittances.map((q) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setQuittanceActive(q)}
                    className="w-full bg-white hover:bg-slate-50 rounded-xl px-4 py-3.5 border border-slate-200 flex items-center justify-between text-sm font-medium text-[#1b263b]"
                  >
                    <span className="capitalize">{q.periode}</span>
                    <FileText className="w-4 h-4 text-[#14a37f]" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
