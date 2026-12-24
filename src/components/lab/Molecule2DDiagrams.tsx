import type { MolecularComponentId } from '../../types/helix';

interface Molecule2DDiagramsProps {
  componentId: MolecularComponentId;
}

/**
 * Clean 2D structural schematic diagrams for Module 02 (Molecular Explorer)
 * illustrating ring classes (bicyclic purines vs monocyclic pyrimidines),
 * 2'-deoxyribose 1'-5' carbon numbering, tetrahedral phosphate bridges,
 * and A-T (2 H-bonds) vs G-C (3 H-bonds) hydrogen-bond polarity.
 */
export function Molecule2DDiagrams({ componentId }: Molecule2DDiagramsProps) {
  if (componentId === 'adenine' || componentId === 'thymine' || componentId === 'hydrogen-bonds') {
    return (
      <div className="rounded-xl border border-[#9BCBB0]/16 bg-[#081A16] p-4">
        <div className="mb-2 flex items-center justify-between font-lab-mono text-[10px] text-[#C5AA78] uppercase">
          <span>Watson–Crick Base Pair · A = T (2 Hydrogen Bonds)</span>
          <span>C1′–C1′ Span ≈ 10.85 Å</span>
        </div>
        <svg viewBox="0 0 680 235" className="h-auto w-full" aria-label="Adenine Thymine base pair chemical schematic">
          {/* Sugar attachment Left (Adenine N9) */}
          <circle cx="48" cy="150" r="16" fill="#112D25" stroke="#4B9375" strokeWidth="1.5" />
          <text x="48" y="154" textAnchor="middle" fill="#9BCBB0" fontSize="10" fontFamily="JetBrains Mono">dR (1′)</text>
          <line x1="64" y1="150" x2="96" y2="146" stroke="#9BCBB0" strokeWidth="1.8" />

          {/* Adenine Purine: 5-ring + 6-ring */}
          <polygon
            points="96,146 126,112 166,125 166,167 126,180"
            fill="rgba(155,203,176,0.10)"
            stroke="#9BCBB0"
            strokeWidth="2"
          />
          <polygon
            points="166,125 210,102 254,125 254,167 210,190 166,167"
            fill="rgba(155,203,176,0.14)"
            stroke="#9BCBB0"
            strokeWidth="2"
          />
          {/* Exocyclic NH2 at C6 */}
          <line x1="210" y1="102" x2="210" y2="72" stroke="#9BCBB0" strokeWidth="1.8" />
          <text x="210" y="62" textAnchor="middle" fill="#F0F2E9" fontSize="10.5" fontFamily="JetBrains Mono">N6–H₂ (Donor)</text>
          <text x="262" y="138" fill="#9BCBB0" fontSize="10" fontFamily="JetBrains Mono">N1 (Acc)</text>
          <text x="184" y="150" textAnchor="middle" fill="#F0F2E9" fontSize="12" fontWeight="600" fontFamily="Manrope">ADENINE</text>
          <text x="184" y="210" textAnchor="middle" fill="#A5B5AA" fontSize="10" fontFamily="JetBrains Mono">Purine (C₅H₅N₅)</text>

          {/* 2 Hydrogen Bonds */}
          <line x1="264" y1="68" x2="418" y2="68" stroke="#C5AA78" strokeWidth="2.2" strokeDasharray="5 5" />
          <text x="341" y="57" textAnchor="middle" fill="#C5AA78" fontSize="9.5" fontFamily="JetBrains Mono">H-bond 1</text>

          <line x1="318" y1="148" x2="386" y2="148" stroke="#C5AA78" strokeWidth="2.2" strokeDasharray="5 5" />
          <text x="352" y="137" textAnchor="middle" fill="#C5AA78" fontSize="9.5" fontFamily="JetBrains Mono">H-bond 2</text>

          {/* Thymine Pyrimidine: 6-ring */}
          <polygon
            points="440,125 484,102 528,125 528,167 484,190 440,167"
            fill="rgba(197,170,120,0.14)"
            stroke="#C5AA78"
            strokeWidth="2"
          />
          <line x1="484" y1="102" x2="484" y2="72" stroke="#C5AA78" strokeWidth="1.8" />
          <text x="484" y="62" textAnchor="middle" fill="#F0F2E9" fontSize="10.5" fontFamily="JetBrains Mono">O4 (Acc)</text>
          <text x="434" y="164" textAnchor="end" fill="#C5AA78" fontSize="10" fontFamily="JetBrains Mono">N3–H (Donor)</text>

          {/* Thymine C5 Methyl */}
          <line x1="528" y1="125" x2="562" y2="104" stroke="#C5AA78" strokeWidth="1.8" />
          <text x="596" y="102" textAnchor="middle" fill="#C5AA78" fontSize="10.5" fontFamily="JetBrains Mono">–CH₃ (C5)</text>

          <text x="484" y="150" textAnchor="middle" fill="#F0F2E9" fontSize="12" fontWeight="600" fontFamily="Manrope">THYMINE</text>
          <text x="484" y="210" textAnchor="middle" fill="#A5B5AA" fontSize="10" fontFamily="JetBrains Mono">Pyrimidine (C₅H₆N₂O₂)</text>

          {/* Sugar attachment Right */}
          <line x1="528" y1="167" x2="582" y2="167" stroke="#C5AA78" strokeWidth="1.8" />
          <circle cx="600" cy="167" r="16" fill="#112D25" stroke="#4B9375" strokeWidth="1.5" />
          <text x="600" y="171" textAnchor="middle" fill="#9BCBB0" fontSize="10" fontFamily="JetBrains Mono">dR (1′)</text>
        </svg>
      </div>
    );
  }

  if (componentId === 'guanine' || componentId === 'cytosine') {
    return (
      <div className="rounded-xl border border-[#9BCBB0]/16 bg-[#081A16] p-4">
        <div className="mb-2 flex items-center justify-between font-lab-mono text-[10px] text-[#9BCBB0] uppercase">
          <span>Watson–Crick Base Pair · G ≡ C (3 Hydrogen Bonds)</span>
          <span>Elevated Thermal Stability</span>
        </div>
        <svg viewBox="0 0 640 240" className="h-auto w-full" aria-label="Guanine Cytosine base pair chemical schematic">
          <circle cx="52" cy="150" r="16" fill="#112D25" stroke="#4B9375" strokeWidth="1.5" />
          <text x="52" y="154" textAnchor="middle" fill="#9BCBB0" fontSize="10" fontFamily="JetBrains Mono">dR (1′)</text>
          <line x1="68" y1="150" x2="108" y2="146" stroke="#368363" strokeWidth="1.8" />

          {/* Guanine Purine */}
          <polygon
            points="108,146 138,112 178,125 178,167 138,180"
            fill="rgba(54,131,99,0.18)"
            stroke="#368363"
            strokeWidth="2"
          />
          <polygon
            points="178,125 222,102 266,125 266,167 222,190 178,167"
            fill="rgba(54,131,99,0.22)"
            stroke="#368363"
            strokeWidth="2"
          />
          <line x1="222" y1="102" x2="222" y2="72" stroke="#368363" strokeWidth="1.8" />
          <text x="222" y="62" textAnchor="middle" fill="#F0F2E9" fontSize="10.5" fontFamily="JetBrains Mono">O6 (Acc)</text>
          <text x="294" y="148" textAnchor="middle" fill="#9BCBB0" fontSize="10.5" fontFamily="JetBrains Mono">N1–H</text>
          <line x1="222" y1="190" x2="222" y2="212" stroke="#368363" strokeWidth="1.8" />
          <text x="222" y="226" textAnchor="middle" fill="#F0F2E9" fontSize="10.5" fontFamily="JetBrains Mono">N2–H₂ (Donor)</text>
          <text x="195" y="150" textAnchor="middle" fill="#F0F2E9" fontSize="12" fontWeight="600" fontFamily="Manrope">GUANINE</text>

          {/* 3 Hydrogen Bonds */}
          <line x1="266" y1="68" x2="380" y2="68" stroke="#9BCBB0" strokeWidth="2.2" strokeDasharray="5 5" />
          <line x1="324" y1="145" x2="394" y2="145" stroke="#9BCBB0" strokeWidth="2.2" strokeDasharray="5 5" />
          <line x1="274" y1="220" x2="388" y2="220" stroke="#9BCBB0" strokeWidth="2.2" strokeDasharray="5 5" />
          <text x="330" y="56" textAnchor="middle" fill="#9BCBB0" fontSize="9.5" fontFamily="JetBrains Mono">3 H-Bonds</text>

          {/* Cytosine Pyrimidine */}
          <polygon
            points="396,125 440,102 484,125 484,167 440,190 396,167"
            fill="rgba(220,230,220,0.12)"
            stroke="#DCE6DC"
            strokeWidth="2"
          />
          <line x1="440" y1="102" x2="440" y2="72" stroke="#DCE6DC" strokeWidth="1.8" />
          <text x="440" y="62" textAnchor="middle" fill="#F0F2E9" fontSize="10.5" fontFamily="JetBrains Mono">N4–H₂ (Donor)</text>
          <text x="382" y="160" textAnchor="end" fill="#DCE6DC" fontSize="10.5" fontFamily="JetBrains Mono">N3</text>
          <line x1="440" y1="190" x2="440" y2="212" stroke="#DCE6DC" strokeWidth="1.8" />
          <text x="440" y="226" textAnchor="middle" fill="#F0F2E9" fontSize="10.5" fontFamily="JetBrains Mono">O2 (Acc)</text>
          <text x="440" y="150" textAnchor="middle" fill="#F0F2E9" fontSize="12" fontWeight="600" fontFamily="Manrope">CYTOSINE</text>

          <line x1="484" y1="167" x2="532" y2="167" stroke="#DCE6DC" strokeWidth="1.8" />
          <circle cx="550" cy="167" r="16" fill="#112D25" stroke="#4B9375" strokeWidth="1.5" />
          <text x="550" y="171" textAnchor="middle" fill="#9BCBB0" fontSize="10" fontFamily="JetBrains Mono">dR (1′)</text>
        </svg>
      </div>
    );
  }

  // Default: Deoxyribonucleotide Anatomy (Phosphate + 2'-Deoxyribose 1'-5' + Base)
  return (
    <div className="rounded-xl border border-[#9BCBB0]/16 bg-[#081A16] p-4">
      <div className="mb-2 flex items-center justify-between font-lab-mono text-[10px] text-[#C5AA78] uppercase">
        <span>Nucleotide Modular Anatomy · Phosphate + 2′-Deoxyribose + Base</span>
        <span>3′→5′ Polarity</span>
      </div>
      <svg viewBox="0 0 640 230" className="h-auto w-full" aria-label="Deoxyribonucleotide chemical structure schematic">
        {/* Highlight boxes */}
        <rect x="28" y="34" width="142" height="154" rx="12" fill="rgba(197,170,120,0.06)" stroke="#C5AA78" strokeOpacity="0.4" strokeDasharray="4 4" />
        <text x="99" y="54" textAnchor="middle" fill="#C5AA78" fontSize="10" fontFamily="JetBrains Mono">PHOSPHATE (5′)</text>

        <rect x="190" y="34" width="236" height="172" rx="12" fill="rgba(54,131,99,0.08)" stroke="#368363" strokeOpacity="0.45" strokeDasharray="4 4" />
        <text x="308" y="54" textAnchor="middle" fill="#9BCBB0" fontSize="10" fontFamily="JetBrains Mono">2′-DEOXYRIBOSE (C₅H₁₀O₄)</text>

        <rect x="444" y="34" width="168" height="154" rx="12" fill="rgba(155,203,176,0.06)" stroke="#9BCBB0" strokeOpacity="0.4" strokeDasharray="4 4" />
        <text x="528" y="54" textAnchor="middle" fill="#F0F2E9" fontSize="10" fontFamily="JetBrains Mono">NITROGENOUS BASE</text>

        {/* Phosphate group */}
        <circle cx="99" cy="116" r="24" fill="#112D25" stroke="#C5AA78" strokeWidth="2" />
        <text x="99" y="120" textAnchor="middle" fill="#C5AA78" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono">PO₄³⁻</text>

        {/* 5' CH2 bond */}
        <line x1="123" y1="116" x2="218" y2="116" stroke="#C5AA78" strokeWidth="2" />
        <text x="178" y="106" textAnchor="middle" fill="#F0F2E9" fontSize="10.5" fontFamily="JetBrains Mono">5′-CH₂</text>

        {/* Furanose Pentagon */}
        <polygon
          points="308,82 368,122 345,176 271,176 248,122"
          fill="rgba(54,131,99,0.16)"
          stroke="#9BCBB0"
          strokeWidth="2.2"
        />
        <text x="308" y="99" textAnchor="middle" fill="#C5AA78" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono">O4′</text>
        <text x="235" y="126" fill="#F0F2E9" fontSize="10" fontFamily="JetBrains Mono">4′</text>
        <text x="274" y="194" textAnchor="end" fill="#C5AA78" fontSize="10" fontFamily="JetBrains Mono">3′-OH (Extends)</text>
        <text x="342" y="194" textAnchor="start" fill="#9BCBB0" fontSize="10" fontFamily="JetBrains Mono">2′-H (Deoxy)</text>
        <text x="380" y="126" fill="#F0F2E9" fontSize="10" fontFamily="JetBrains Mono">1′</text>

        {/* Glycosidic bond to Base */}
        <line x1="368" y1="122" x2="474" y2="122" stroke="#9BCBB0" strokeWidth="2.2" />
        <text x="424" y="112" textAnchor="middle" fill="#A5B5AA" fontSize="9.5" fontFamily="JetBrains Mono">β-N</text>

        <rect x="474" y="88" width="108" height="68" rx="10" fill="#19382D" stroke="#9BCBB0" strokeWidth="2" />
        <text x="528" y="120" textAnchor="middle" fill="#F0F2E9" fontSize="12" fontWeight="600" fontFamily="Manrope">A / T / G / C</text>
        <text x="528" y="138" textAnchor="middle" fill="#9BCBB0" fontSize="9.5" fontFamily="JetBrains Mono">H-Bonding Edge</text>

        {/* Nucleoside brace note */}
        <text x="424" y="218" textAnchor="middle" fill="#A5B5AA" fontSize="10" fontFamily="JetBrains Mono">
          Nucleoside = Sugar + Base  |  Nucleotide = Phosphate + Sugar + Base
        </text>
      </svg>
    </div>
  );
}
