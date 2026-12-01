<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <title>Quittance {{ $quittance->numero }}</title>
    <style>
        body { font-family: DejaVu Sans, sans-serif; color: #1e293b; font-size: 13px; margin: 0; padding: 0; }
        .bandeau { background-color: #1b263b; color: white; padding: 20px 28px; }
        .contenu { padding: 28px; }
        .titre { font-size: 18px; font-weight: bold; color: #1b263b; margin-bottom: 4px; }
        .periode { color: #64748b; font-size: 12px; margin-bottom: 20px; }
        .boites { width: 100%; border-collapse: separate; border-spacing: 12px 0; margin: 0 -12px 20px -12px; }
        .boite { background-color: #f1f5f9; padding: 14px; border-radius: 8px; width: 50%; vertical-align: top; }
        .tableau { width: 100%; border-collapse: collapse; margin-top: 10px; }
        .tableau td { padding: 10px 0; border-bottom: 1px solid #e2e8f0; }
        .droite { text-align: right; }
        .total { font-weight: bold; font-size: 14px; color: #147a42; }
        .signature { margin-top: 40px; }
    </style>
</head>
<body>
    <div class="bandeau">
        <table style="width: 100%;">
            <tr>
                <td style="font-size: 18px; font-weight: bold;">ImmoGest</td>
                <td style="text-align: right; color: #74d2f7; font-size: 13px;">N° {{ $quittance->numero }}</td>
            </tr>
        </table>
    </div>

    <div class="contenu">
        <div class="titre">
            {{ $quittance->est_partiel ? 'REÇU DE PAIEMENT PARTIEL' : 'QUITTANCE DE LOYER' }}
        </div>
        <div class="periode">Période : {{ $quittance->periode }}</div>

        <table class="boites">
            <tr>
                <td class="boite">
                    <span style="font-size: 11px; color: #64748b;">Propriétaire</span><br>
                    <strong>{{ $quittance->proprietaire->nom }}</strong><br>
                    <span>{{ $quittance->proprietaire->adresse }}</span>
                </td>
                <td class="boite">
                    <span style="font-size: 11px; color: #64748b;">Locataire</span><br>
                    <strong>{{ $quittance->locataire->prenom }} {{ $quittance->locataire->nom }}</strong><br>
                    <span>{{ $quittance->loyer->bien->titre }}</span>
                </td>
            </tr>
        </table>

        <table class="tableau">
            <tr>
                <td>Loyer mensuel</td>
                <td class="droite">{{ number_format($quittance->loyer->montant_loyer, 0, ',', ' ') }} FCFA</td>
            </tr>
            <tr>
                <td>Charges</td>
                <td class="droite">{{ number_format($quittance->loyer->montant_charges, 0, ',', ' ') }} FCFA</td>
            </tr>
            <tr>
                <td><strong>Total payé</strong></td>
                <td class="droite total">{{ number_format($quittance->montant_paye, 0, ',', ' ') }} FCFA</td>
            </tr>
            <tr>
                <td style="color: #64748b;">Reste dû</td>
                <td class="droite" style="color: #64748b;">{{ number_format($quittance->reste_du, 0, ',', ' ') }} FCFA</td>
            </tr>
        </table>

        <p style="margin-top: 20px; color: #64748b; font-size: 12px;">
            Payé par {{ strtoupper($quittance->paiement->mode_paiement) }} le {{ $quittance->paiement->date_paiement }}
        </p>

        <div class="signature">
            <p style="color: #64748b; font-size: 12px;">Pour acquit</p>
            <div style="width: 150px; border-bottom: 2px solid #1b263b; margin-top: 35px;"></div>
        </div>
    </div>
</body>
</html>
