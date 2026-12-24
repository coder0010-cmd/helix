import type { MolecularComponent, MolecularComponentId } from '../types/helix';

export const MOLECULAR_COMPONENTS: MolecularComponent[] = [
  {
    id: 'double-helix',
    name: 'B-DNA Double Helix',
    shortCode: 'B-DNA',
    group: 'Helical Framework',
    chemicalFormula: 'Poly(deoxyribonucleotide) Duplex',
    classification: 'Right-Handed Antiparallel Helical Polymer',
    summary:
      'Two complementary polynucleotide strands running in opposite chemical polarities (5′→3′ and 3′→5′) coiled around a central helical axis.',
    representationNote:
      'Schematic B-DNA cylindrical and spherical geometry (~2.0 nm diameter, ~3.4 nm pitch, ~10.5 bp/turn in solution). Not a molecular dynamics energy calculation.',
    properties: [
      { label: 'Helix Handedness', value: 'Right-handed (B-form)' },
      { label: 'Nominal Diameter', value: '~2.0 nm (20 Å)' },
      { label: 'Helical Pitch', value: '~3.4 nm (~10.5 bp/turn)' },
      { label: 'Axial Rise / bp', value: '~0.34 nm (~34.3° twist)' },
      { label: 'Strand Polarity', value: 'Antiparallel (5′→3′ / 3′→5′)' },
    ],
    relatedIds: ['backbone', 'major-groove', 'minor-groove', 'hydrogen-bonds'],
    layers: {
      foundation: {
        headline: 'Information stored in an antiparallel double-stranded ladder',
        summary:
          'Deoxyribonucleic acid (DNA) consists of two complementary strands wound into a right-handed double helix. Hydrophilic sugar-phosphate backbones form the exterior rails, while hydrophobic nitrogenous bases stack inward like rungs.',
        principles: [
          'Two strands run in opposite directions (antiparallel): one 5′→3′, its partner 3′→5′.',
          'Specific base pairing (A with T, G with C) preserves uniform helical diameter.',
          'Either strand contains enough information to template synthesis of its complement.',
        ],
        keyTerms: [
          { term: 'Antiparallel', definition: 'Opposite 5′-to-3′ chemical orientation of paired nucleic acid strands.' },
          { term: 'Helical Pitch', definition: 'Axial distance covered by one complete 360° turn (~3.4 nm in B-DNA).' },
        ],
      },
      advanced: {
        headline: 'Thermodynamic balance of stacking, electrostatics, and hydration',
        summary:
          'Although hydrogen bonds govern pairing specificity, duplex stability in aqueous solution relies heavily on aromatic π–π base-stacking interactions, hydrophobic exclusion of base faces, and counterion screening of negatively charged phosphates.',
        mechanismSteps: [
          'Base planes stack roughly perpendicular to the helix axis (~3.4 Å apart), excluding water.',
          'Purine–pyrimidine pairing maintains a near-constant C1′–C1′ glycosidic span (~10.85 Å).',
          'Hydration spines in the minor groove and Mg²⁺/Na⁺ counterions stabilize phosphate repulsion.',
        ],
        molecularInteractions: [
          'Base stacking enthalpy and hydrophobic entropy drive folding.',
          'Twist and propeller-twist angles vary subtly with local dinucleotide sequence.',
        ],
        biologicalSignificance:
          'Uniform outer backbone geometry lets replication and repair polymerases process any sequence without bespoke structural reshaping.',
      },
      research: {
        headline: 'Conformational polymorphism beyond idealized B-DNA',
        summary:
          'Cellular DNA is not a rigid static crystal; it breathes thermally, bends around proteins, and adopts A-form (dehydrated / RNA-DNA hybrids) or Z-form (left-handed alternating purine-pyrimidine tracts under torsional stress).',
        experimentalEvidence: [
          'Fiber X-ray diffraction (Franklin & Gosling, 1953) established the helical pitch and B-form B-cross pattern.',
          'Single-crystal X-ray structures (e.g., Drew et al. Dickerson dodecamer) revealed sequence-dependent groove width and hydration spines.',
        ],
        molecularContext:
          'Physiological B-DNA averages ~10.5 base pairs per turn in solution rather than the classic 10.0 bp/turn crystal fiber idealization.',
        limitationsAndUncertainties: [
          'Static 3D visualizers display time-averaged canonical coordinates and omit microsecond thermal fluctuations and local kinking.',
        ],
        citations: [
          {
            id: 'wc-1953',
            title: 'Molecular Structure of Nucleic Acids: A Structure for Deoxyribose Nucleic Acid',
            source: 'Nature 171, 737–738',
            year: '1953',
            note: 'Watson & Crick proposed complementary double-helix base pairing.',
          },
          {
            id: 'fg-1953',
            title: 'Molecular Configuration in Sodium Thymonucleate',
            source: 'Nature 171, 740–741',
            year: '1953',
            note: 'Franklin & Gosling X-ray diffraction evidence for external phosphates and helical dimensions.',
          },
        ],
      },
    },
  },
  {
    id: 'backbone',
    name: 'Sugar-Phosphate Backbone',
    shortCode: '5′–3′ RAIL',
    group: 'Backbone Units',
    chemicalFormula: '–[O–PO₂⁻–O–CH₂–(Deoxyribose)]ₙ–',
    classification: 'Covalent Phosphodiester Polymer Spine',
    summary:
      'Alternating deoxyribose sugars and phosphate groups linked by directional 3′→5′ phosphodiester bonds forming the negatively charged exterior scaffold.',
    representationNote:
      'Rendered as smooth helical ribbon tracks and tetrahedral nodes marking deoxyribose and phosphate centers.',
    properties: [
      { label: 'Covalent Linkage', value: '3′ → 5′ Phosphodiester bond' },
      { label: 'Net Charge (pH 7.4)', value: '−1 per phosphate group' },
      { label: 'Chemical Polarity', value: '5′ phosphate end to 3′ hydroxyl end' },
      { label: 'Solubility', value: 'Hydrophilic exterior surface' },
    ],
    relatedIds: ['deoxyribose', 'phosphate', 'nucleotide', 'double-helix'],
    layers: {
      foundation: {
        headline: 'Directional covalent rails holding genetic letters in order',
        summary:
          'While nitrogenous bases point inward to encode sequence, alternating deoxyribose sugars and phosphate groups form strong covalent rails along the outside of the helix.',
        principles: [
          'Every strand has two chemically distinct ends: a free 5′ phosphate and a free 3′ hydroxyl (–OH).',
          'DNA and RNA polymerases extend nucleic acids strictly by adding to the 3′-OH end.',
        ],
        keyTerms: [
          { term: 'Phosphodiester Bond', definition: 'Covalent ester linkage bridging the 3′ carbon of one sugar and 5′ carbon of the next via phosphate.' },
          { term: '5′ / 3′ Polarity', definition: 'Directionality defined by numbered carbon positions on the deoxyribose ring.' },
        ],
      },
      advanced: {
        headline: 'Electrostatic shielding and nucleophilic strand extension',
        summary:
          'Phosphate diesters remain ionized (−1) at physiological pH, repelling nucleophilic attack (unlike RNA’s 2′-OH) and rendering DNA remarkably resistant to spontaneous alkaline hydrolysis.',
        mechanismSteps: [
          'In synthesis, the 3′-OH oxygen performs an in-line nucleophilic attack on the α-phosphate of an incoming dNTP.',
          'Release and hydrolysis of pyrophosphate (PPi) drives polymerization forward thermodynamically.',
        ],
        molecularInteractions: [
          'Electrostatic attraction with positively charged arginine/lysine side chains anchors histones and polymerases.',
        ],
        biologicalSignificance:
          'High phosphodiester stability compared with RNA makes DNA suited for durable multi-generational genome storage.',
      },
      research: {
        headline: 'Backbone conformational substates (BI / BII) and protein readout',
        summary:
          'High-resolution X-ray and NMR studies show torsion angles around the phosphodiester linkage (ε and ζ) sample BI and BII substates, influencing indirect sequence recognition by DNA-binding proteins.',
        experimentalEvidence: [
          'NMR scalar couplings and high-resolution crystal ensembles map sequence-correlated BI/BII populations.',
        ],
        molecularContext:
          'Local backbone curvature contributes to "indirect readout" alongside direct hydrogen bonding to base edges.',
        limitationsAndUncertainties: [
          'Simplified spline ribbons smooth out discrete C3′/C2′-endo sugar puckering and torsion transitions.',
        ],
        citations: [
          {
            id: 'ncbi-alberts-dna',
            title: 'Molecular Biology of the Cell — The Structure and Function of DNA',
            source: 'NCBI Bookshelf (Alberts et al.)',
            note: 'Authoritative textbook reference on covalent polarity and chemical stability.',
          },
        ],
      },
    },
  },
  {
    id: 'deoxyribose',
    name: '2′-Deoxyribose Sugar',
    shortCode: 'dRIB',
    group: 'Backbone Units',
    chemicalFormula: 'C₅H₁₀O₄',
    classification: 'Pentose Monosaccharide (Furanose Ring)',
    summary:
      'Five-carbon pentose ring lacking an oxygen atom at the 2′ carbon position, distinguishing DNA chemically from RNA’s ribose.',
    representationNote:
      'Represented structurally as pentose anchor nodes linking the phosphate backbone to each nitrogenous base.',
    properties: [
      { label: 'Molecular Formula', value: 'C₅H₁₀O₄' },
      { label: 'Ring Type', value: '5-membered furanose' },
      { label: 'Key Feature', value: '−H at C2′ (vs −OH in ribose)' },
      { label: 'Attachment Sites', value: 'C1′ base, C3′ & C5′ phosphates' },
    ],
    relatedIds: ['phosphate', 'nucleoside', 'nucleotide', 'backbone'],
    layers: {
      foundation: {
        headline: 'The five-carbon pentose hub of every DNA nucleotide',
        summary:
          'Deoxyribose forms the central sugar bridge in each DNA subunit: carbon 1′ holds the base, while carbons 3′ and 5′ connect to neighboring phosphates.',
        principles: [
          'Named "deoxy" because carbon 2′ carries a hydrogen atom instead of a hydroxyl (−OH) group.',
          'Carbon numbering uses primes (1′ through 5′) to avoid confusion with ring atoms on the bases.',
        ],
        keyTerms: [
          { term: 'C1′ Glycosidic Bond', definition: 'Covalent β-N-glycosidic bond linking the C1′ sugar carbon to N9 (purine) or N1 (pyrimidine).' },
          { term: '3′-OH Group', definition: 'Reactive hydroxyl handle required by DNA polymerases to extend a growing chain.' },
        ],
      },
      advanced: {
        headline: 'Why missing the 2′-OH stabilizes DNA and favors B-form geometry',
        summary:
          'Absence of a reactive 2′-hydroxyl prevents intramolecular transesterification cleavage of the phosphodiester bond and favors the C2′-endo furanose pucker characteristic of the B-DNA helix.',
        mechanismSteps: [
          'In RNA, the 2′-OH can deprotonate and attack the adjacent phosphorus atom, causing strand scission.',
          'Without that 2′-OH, DNA avoids self-cleavage and packs smoothly with C2′-endo sugar puckering.',
        ],
        molecularInteractions: [
          'C2′-endo pucker sets the ~7 Å inter-phosphate spacing defining B-DNA.',
        ],
        biologicalSignificance:
          'Single-atom absence at 2′ underlies why cells store permanent hereditary blueprints in DNA while delegating transient transcripts to RNA.',
      },
      research: {
        headline: 'Sugar pucker dynamics and stereoelectronic effects',
        summary:
          'The gauche effect and anomeric interactions bias 2′-deoxyribose toward the South (C2′-endo) conformational basin in aqueous B-DNA, whereas ribonucleotides shift toward North (C3′-endo) in A-form helices.',
        experimentalEvidence: [
          'Solution NMR J-coupling constants across furanose ring protons directly measure pseudorotation phase angles.',
        ],
        molecularContext:
          'Enzymes like reverse transcriptase and RNase H discriminate DNA vs RNA specifically by sensing 2′-OH presence and sugar pucker.',
        limitationsAndUncertainties: [
          'The 3D viewport shows rigid sugar nodes and does not animate South/North pseudorotation interconversion.',
        ],
        citations: [
          {
            id: 'rcsb-bdna',
            title: 'Molecule of the Month: DNA',
            source: 'RCSB Protein Data Bank',
            note: 'Structural analysis of deoxyribose pucker and helical conformation.',
          },
        ],
      },
    },
  },
  {
    id: 'phosphate',
    name: 'Phosphate Group',
    shortCode: 'PO₄³⁻',
    group: 'Backbone Units',
    chemicalFormula: 'PO₄³⁻ (Diester linkage)',
    classification: 'Anionic Phosphoryl Bridge',
    summary:
      'Tetrahedral phosphorus-oxygen group carrying a negative charge at cellular pH and forming covalent bridges between consecutive 3′ and 5′ sugar carbons.',
    representationNote:
      'Rendered as champagne-gold exterior bridge nodes along the helical rails.',
    properties: [
      { label: 'Geometry', value: 'Tetrahedral around Phosphorus' },
      { label: 'Formal Charge (pH 7)', value: '−1 per internal diester' },
      { label: 'Precursor Form', value: 'Triphosphate (dNTP) before incorporation' },
      { label: 'Acidity', value: 'pKa ~1–2 (fully ionized in cells)' },
    ],
    relatedIds: ['deoxyribose', 'backbone', 'nucleotide'],
    layers: {
      foundation: {
        headline: 'Negatively charged bridges that make DNA an acid',
        summary:
          'Phosphate groups alternate with sugars along the outer spine of DNA. Their negative charges give "deoxyribonucleic acid" its acidic character and keep DNA soluble inside water-rich nuclei.',
        principles: [
          'Each internal phosphate carries a −1 negative charge at neutral pH.',
          'Free nucleotides enter synthesis carrying three phosphates (dNTPs), using two to power bond formation.',
        ],
        keyTerms: [
          { term: 'dNTP', definition: 'Deoxynucleoside triphosphate—activated DNA building block carrying α, β, and γ phosphates.' },
        ],
      },
      advanced: {
        headline: 'Phosphoryl transfer energetics and electrostatic repulsion',
        summary:
          'Hydrolysis of the high-energy phosphoanhydride linkage between α and β phosphates releases pyrophosphate, making strand elongation energetically favorable without consuming external ATP on every step.',
        mechanismSteps: [
          'Incoming dNTP coordinates divalent Mg²⁺ ions inside the polymerase active site.',
          '3′-OH attacks the α-phosphate, forming a new phosphodiester bridge and releasing PPi.',
        ],
        molecularInteractions: [
          'Magnesium ions neutralize negative charge density during enzyme catalysis and chromatin folding.',
        ],
        biologicalSignificance:
          'Uniform negative charge enables electrophoresis separation and strong electrostatic histone wrapping.',
      },
      research: {
        headline: 'Polyelectrolyte condensation and divalent cation atmospheres',
        summary:
          'Because phosphates space every ~1.7 Å along the axis, DNA behaves as a strong polyelectrolyte governed by Manning counterion condensation theory.',
        experimentalEvidence: [
          'Small-angle X-ray scattering (SAXS) ion-counting experiments quantify Mg²⁺ and monovalent cation condensation clouds around duplexes.',
        ],
        molecularContext:
          'Multivalent cations (spermine, histones) overcome phosphate repulsion to allow tight nuclear compaction.',
        limitationsAndUncertainties: [
          'Visualized geometry does not render the diffuse mobile counterion cloud surrounding the backbone.',
        ],
        citations: [
          {
            id: 'ncbi-alberts-dna',
            title: 'Molecular Biology of the Cell — DNA Chemistry',
            source: 'NCBI Bookshelf',
            note: 'Covers phosphodiester charge and dNTP polymerization energetics.',
          },
        ],
      },
    },
  },
  {
    id: 'nucleoside',
    name: 'Deoxyribonucleoside',
    shortCode: 'BASE+SUGAR',
    group: 'Backbone Units',
    chemicalFormula: 'Nitrogenous Base + C₅H₁₀O₄ (no phosphate)',
    classification: 'N-Glycoside Subunit',
    summary:
      'A nitrogenous base covalently attached to the 1′ carbon of 2′-deoxyribose without any attached phosphate groups (dA, dT, dG, dC).',
    representationNote:
      'Conceptual pairing of the sugar pentose ring and the attached nitrogenous base ring.',
    properties: [
      { label: 'Components', value: 'Base + 2′-Deoxyribose' },
      { label: 'Phosphate Count', value: '0 (distinguishes from nucleotide)' },
      { label: 'Bond Type', value: 'β-N-glycosidic bond at C1′' },
      { label: 'DNA Examples', value: 'Deoxyadenosine, Thymidine, Deoxyguanosine, Deoxycytidine' },
    ],
    relatedIds: ['nucleotide', 'deoxyribose', 'adenine', 'cytosine'],
    layers: {
      foundation: {
        headline: 'Base plus sugar—before phosphate attachment',
        summary:
          'A nucleoside is simply a nitrogenous base joined to a sugar ring. Adding one or more phosphate groups converts that nucleoside into a nucleotide.',
        principles: [
          'Nucleoside = Base + Sugar.',
          'Nucleotide = Base + Sugar + Phosphate(s).',
        ],
        keyTerms: [
          { term: 'Deoxyadenosine (dA)', definition: 'Adenine attached to 2′-deoxyribose without phosphate.' },
        ],
      },
      advanced: {
        headline: 'Glycosidic torsion orientation (anti vs syn)',
        summary:
          'Rotation around the C1′–N glycosidic bond places standard B-DNA bases predominantly in the anti conformation so Watson–Crick hydrogen-bonding edges face cleanly into the helix interior.',
        mechanismSteps: [
          'In anti conformation, bulky base rings point away from the deoxyribose ring.',
          'Purines can occasionally flip to syn conformation in Z-DNA or Hoogsteen pairs.',
        ],
        molecularInteractions: [
          'Steric hindrance around pyrimidine O2 strongly disfavors syn geometry in canonical B-DNA.',
        ],
        biologicalSignificance:
          'Nucleoside analogs (missing a 3′-OH) are used therapeutically and in Sanger sequencing as chain terminators.',
      },
      research: {
        headline: 'Salvage pathways and nucleoside analog pharmacology',
        summary:
          'Cells recycle free nucleosides via nucleoside kinases; modified nucleoside prodrugs rely on cellular phosphorylation to become polymerase-active triphosphates.',
        experimentalEvidence: [
          'Chain-terminating dideoxynucleoside triphosphates (Sanger et al., 1977) demonstrated absolute requirement for 3′-OH in strand synthesis.',
        ],
        molecularContext:
          'Depurination cleaves the glycosidic bond spontaneously at low rates, creating abasic sites repaired by base excision repair.',
        limitationsAndUncertainties: [
          'Displayed as part of polymerized nucleotide context inside the 3D helix.',
        ],
        citations: [
          {
            id: 'nhgri-glossary',
            title: 'Talking Glossary of Genomic and Genetic Terms',
            source: 'National Human Genome Research Institute (NIH)',
            url: 'https://www.genome.gov/genetics-glossary',
            note: 'Standard nomenclature distinguishing nucleosides and nucleotides.',
          },
        ],
      },
    },
  },
  {
    id: 'nucleotide',
    name: 'Deoxyribonucleotide',
    shortCode: 'dNMP',
    group: 'Backbone Units',
    chemicalFormula: 'Base + Deoxyribose + Phosphate',
    classification: 'Monomeric Unit of DNA',
    summary:
      'Complete monomeric building block of DNA composed of a nitrogenous base, 2′-deoxyribose sugar, and one phosphate group (in polymerized form) or three (dNTP precursor).',
    representationNote:
      'Highlight isolates one sugar-phosphate backbone unit plus its paired base projection.',
    properties: [
      { label: 'Subunits', value: 'Phosphate + 2′-Deoxyribose + Base' },
      { label: 'Polymerized Form', value: 'dAMP, dTMP, dGMP, dCMP' },
      { label: 'Activated Precursor', value: 'dATP, dTTP, dGTP, dCTP' },
      { label: 'Role', value: 'Structural monomer & genetic letter' },
    ],
    relatedIds: ['nucleoside', 'deoxyribose', 'phosphate', 'backbone'],
    layers: {
      foundation: {
        headline: 'The complete modular brick of genetic polymers',
        summary:
          'Every letter in a DNA sequence corresponds to one nucleotide monomer carrying three parts: a phosphate group, a 5-carbon deoxyribose sugar, and one of four nitrogenous bases.',
        principles: [
          'Four DNA nucleotides differ exclusively in their nitrogenous base (A, T, G, or C).',
          'Linked end-to-end, nucleotides form long informational polymers.',
        ],
        keyTerms: [
          { term: 'Monomer', definition: 'Single repeating chemical unit that joins with others to form a macromolecular polymer.' },
        ],
      },
      advanced: {
        headline: 'Balancing intracellular dNTP pools for replication fidelity',
        summary:
          'DNA polymerase accuracy depends not only on enzymatic base-pair selection, but also on balanced cellular concentrations of the four dNTP precursors regulated by ribonucleotide reductase.',
        mechanismSteps: [
          'Ribonucleotide reductase converts ribonucleoside diphosphates (NDPs) to dNDPs.',
          'Nucleoside diphosphate kinase phosphorylates dNDPs to polymerization-ready dNTPs.',
        ],
        molecularInteractions: [
          'Imbalanced dNTP ratios elevate nucleotide misincorporation frequency.',
        ],
        biologicalSignificance:
          'Polymerases reject incoming ribonucleotides (rNTPs), which vastly outnumber dNTPs in cells, using a steric gate residue.',
      },
      research: {
        headline: 'Ribonucleotide exclusion and genomic maintenance',
        summary:
          'Even with steric gates, replicative polymerases occasionally incorporate rNTPs into genomic DNA; RNase H2 pathways actively excise embedded ribonucleotides to prevent backbone fragility.',
        experimentalEvidence: [
          'Alkaline gel sensitivity assays and genetic knockouts of RNase H2 revealed thousands of transient rNTP insertions per yeast/mammalian replication cycle.',
        ],
        molecularContext:
          'dNTP asymmetry directly links cellular metabolism to replication fork speed and genome stability.',
        limitationsAndUncertainties: [
          'Polymerized dNMP geometry shown in helix; free dNTP triphosphate tails are not modeled in the assembled duplex.',
        ],
        citations: [
          {
            id: 'ncbi-alberts-dna',
            title: 'Molecular Biology of the Cell — Nucleotides & DNA',
            source: 'NCBI Bookshelf',
            note: 'Detailed account of nucleotide synthesis and polymerase steric gating.',
          },
        ],
      },
    },
  },
  {
    id: 'adenine',
    name: 'Adenine (A)',
    shortCode: 'A · PURINE',
    group: 'Purine Bases',
    chemicalFormula: 'C₅H₅N₅',
    classification: 'Bicyclic Purine Base',
    pairingPartner: 'Thymine (T) in DNA / Uracil (U) in RNA',
    hydrogenBondCount: 2,
    summary:
      'Double-ring purine nitrogenous base presenting one hydrogen-bond donor (−NH₂ at C6) and one acceptor (N1) to pair specifically with Thymine.',
    representationNote:
      'Highlighted in soft mint (#9BCBB0) as the larger bicyclic purine rung half across A–T base pairs.',
    properties: [
      { label: 'Ring Class', value: 'Purine (fused 6+5 ring)' },
      { label: 'Formula', value: 'C₅H₅N₅' },
      { label: 'Watson–Crick Partner', value: 'Thymine (T)' },
      { label: 'Hydrogen Bonds', value: '2 (N6–H···O4 and N1···H–N3)' },
      { label: 'Molar Mass', value: '135.13 g/mol (free base)' },
    ],
    relatedIds: ['thymine', 'guanine', 'hydrogen-bonds', 'major-groove'],
    layers: {
      foundation: {
        headline: 'A double-ring purine paired selectively with Thymine',
        summary:
          'Adenine is one of the two large double-ring bases (purines) in DNA. Its chemical edge matches Thymine via two hydrogen bonds.',
        principles: [
          'Purines (A and G) always pair with smaller single-ring pyrimidines (T and C).',
          'A–T pairing forms 2 hydrogen bonds.',
        ],
        keyTerms: [
          { term: 'Purine', definition: 'Nitrogenous base with fused pyrimidine and imidazole rings (A and G).' },
        ],
      },
      advanced: {
        headline: 'Donor–acceptor geometry and AT-rich melting behavior',
        summary:
          'In canonical pairing, Adenine’s exocyclic amino group (N6) donates a hydrogen bond to Thymine’s O4 carbonyl, while ring nitrogen N1 accepts a hydrogen bond from Thymine’s N3–H.',
        mechanismSteps: [
          'Purine–pyrimidine pairing matches helical width (~10.85 Å C1′–C1′).',
          'AT-rich tracts often melt at lower temperatures due to both weaker stacking and two vs three H-bonds.',
        ],
        molecularInteractions: [
          'N7 in the imidazole ring exposes an acceptor site inside the major groove for protein recognition.',
        ],
        biologicalSignificance:
          'Replication origins and promoters (such as the TATA box) frequently enrich A–T tracts to facilitate localized strand opening.',
      },
      research: {
        headline: 'Rare tautomerism and A-tract minor-groove narrowing',
        summary:
          'Runs of consecutive adenines ("A-tracts") exhibit narrowed minor grooves and rigid spine-of-hydration ordering that induce intrinsic helical curvature.',
        experimentalEvidence: [
          'Crystal structures and gel-mobility phasing assays demonstrate intrinsic bending associated with phased A-tracts.',
        ],
        molecularContext:
          'Rare imino tautomeric shifts at N1/N6 can permit transient non-canonical mispairs (e.g., A*·C) during polymerase catalysis.',
        limitationsAndUncertainties: [
          'Rendered with canonical Watson–Crick geometry without simulating rare tautomeric equilibria.',
        ],
        citations: [
          {
            id: 'nature-scitable-dna',
            title: 'Discovery of DNA Structure and Function: Watson and Crick',
            source: 'Nature Education (Scitable)',
            url: 'https://www.nature.com/scitable/topicpage/discovery-of-dna-structure-and-function-watson-397/',
            note: 'Covers purine-pyrimidine pairing and Chargaff equivalence.',
          },
        ],
      },
    },
  },
  {
    id: 'guanine',
    name: 'Guanine (G)',
    shortCode: 'G · PURINE',
    group: 'Purine Bases',
    chemicalFormula: 'C₅H₅N₅O',
    classification: 'Bicyclic Purine Base',
    pairingPartner: 'Cytosine (C)',
    hydrogenBondCount: 3,
    summary:
      'Double-ring purine bearing an oxo group (O6) and two hydrogen-bond donors (N1–H, N2–H), pairing with Cytosine via three hydrogen bonds.',
    representationNote:
      'Rendered in deep emerald (#368363) paired against Cytosine across three hydrogen-bond dashes.',
    properties: [
      { label: 'Ring Class', value: 'Purine (fused 6+5 ring)' },
      { label: 'Formula', value: 'C₅H₅N₅O' },
      { label: 'Watson–Crick Partner', value: 'Cytosine (C)' },
      { label: 'Hydrogen Bonds', value: '3 (O6···H–N4, N1–H···N3, N2–H···O2)' },
      { label: 'Molar Mass', value: '151.13 g/mol (free base)' },
    ],
    relatedIds: ['cytosine', 'adenine', 'hydrogen-bonds', 'major-groove'],
    layers: {
      foundation: {
        headline: 'Three hydrogen bonds anchoring G–C structural stability',
        summary:
          'Guanine is the second double-ring purine in DNA. It forms three hydrogen bonds with its single-ring partner Cytosine.',
        principles: [
          'G always pairs with C across canonical double-stranded DNA.',
          'DNA segments rich in G–C pairs require higher thermal energy to separate.',
        ],
        keyTerms: [
          { term: 'GC Content', definition: 'Percentage of nitrogenous bases in a DNA region that are Guanine or Cytosine.' },
        ],
      },
      advanced: {
        headline: 'Stacking dipole reinforcement and redox sensitivity',
        summary:
          'Beyond having three hydrogen bonds, Guanine possesses strong base-stacking dipole interactions with neighboring bases and has the lowest oxidation potential among the four canonical bases.',
        mechanismSteps: [
          'O6 accepts from Cytosine N4; N1–H and N2–H donate to Cytosine N3 and O2.',
          'Low ionization potential makes Guanine a primary target for reactive oxygen species (forming 8-oxoG).',
        ],
        molecularInteractions: [
          'Arginine side chains frequently form bidentate hydrogen bonds with Guanine O6 and N7 inside the major groove.',
        ],
        biologicalSignificance:
          'Thermophilic organisms and genomic CpG islands display elevated GC fractions linked to thermal resilience and promoter regulation.',
      },
      research: {
        headline: 'G-quadruplexes and oxidative 8-oxoguanine mutagenesis',
        summary:
          'Guanine-rich tracts (including telomeric repeats) can fold into four-stranded Hoogsteen-bonded G-quadruplex structures stabilized by central K⁺ ions; oxidized 8-oxoG can mispair with Adenine if unrepaired.',
        experimentalEvidence: [
          'X-ray crystallography and NMR confirmed G-quartet planar hydrogen-bonding topologies at human telomere sequences.',
        ],
        molecularContext:
          'Base excision repair enzymes (OGG1) selectively scan DNA to excise 8-oxoG lesions before replication fixes G→T transversions.',
        limitationsAndUncertainties: [
          'The main 3D viewport shows canonical B-form Watson–Crick G·C pairs rather than alternative G-quadruplex folds.',
        ],
        citations: [
          {
            id: 'rcsb-bdna',
            title: 'Molecule of the Month: DNA & G-Quadruplexes',
            source: 'RCSB Protein Data Bank',
            note: 'Structural profiles of canonical G·C pairs and non-canonical G-rich assemblies.',
          },
        ],
      },
    },
  },
  {
    id: 'thymine',
    name: 'Thymine (T)',
    shortCode: 'T · PYRIMIDINE',
    group: 'Pyrimidine Bases',
    chemicalFormula: 'C₅H₆N₂O₂',
    classification: 'Monocyclic Pyrimidine Base (5-Methyluracil)',
    pairingPartner: 'Adenine (A)',
    hydrogenBondCount: 2,
    summary:
      'Single-ring pyrimidine carrying a methyl group at C5 and pairing specifically with Adenine via two hydrogen bonds.',
    representationNote:
      'Rendered in muted champagne gold (#C5AA78) as the single-ring pyrimidine partner opposite Adenine.',
    properties: [
      { label: 'Ring Class', value: 'Pyrimidine (6-membered ring)' },
      { label: 'Formula', value: 'C₅H₆N₂O₂' },
      { label: 'Watson–Crick Partner', value: 'Adenine (A)' },
      { label: 'Hydrogen Bonds', value: '2' },
      { label: 'RNA Counterpart', value: 'Replaced by Uracil (U)' },
    ],
    relatedIds: ['adenine', 'cytosine', 'hydrogen-bonds', 'major-groove'],
    layers: {
      foundation: {
        headline: 'DNA’s methylated pyrimidine partner to Adenine',
        summary:
          'Thymine is a single-ring pyrimidine unique to DNA (RNA uses Uracil instead). It pairs exclusively with Adenine via two hydrogen bonds.',
        principles: [
          'Thymine resembles Uracil with an extra methyl (−CH₃) tag at carbon 5.',
          'Presence of T vs U distinguishes DNA from RNA.',
        ],
        keyTerms: [
          { term: 'Pyrimidine', definition: 'Single six-membered heterocyclic ring base (C, T in DNA; C, U in RNA).' },
        ],
      },
      advanced: {
        headline: 'Why DNA uses Thymine instead of Uracil for error detection',
        summary:
          'Cytosine spontaneously deaminates in water at significant rates, converting directly into Uracil. By using methylated Thymine as the canonical DNA base, repair enzymes can immediately spot any Uracil inside DNA as damaged Cytosine.',
        mechanismSteps: [
          'Hydrolytic deamination turns C into U, which would mispair with A if left unflagged.',
          'Uracil-DNA glycosylase excises every U found in DNA before replication locks in a C→T mutation.',
        ],
        molecularInteractions: [
          'Thymine’s C5 methyl projects into the major groove, providing a hydrophobic contact surface for transcription factors.',
        ],
        biologicalSignificance:
          'Methylation of Uracil into Thymine acts as an evolved chemical error-checking signature protecting genome integrity.',
      },
      research: {
        headline: 'UV-induced cyclobutane pyrimidine dimers',
        summary:
          'Adjacent thymines on the same strand can crosslink covalently upon absorbing UV-B/UV-C photons, forming cyclobutane pyrimidine dimers (CPDs) that distort the duplex and require nucleotide excision repair.',
        experimentalEvidence: [
          'Crystal structures of photolyase and NER complexes show strong local helical kinking at adjacent TT dimers.',
        ],
        molecularContext:
          'Thymidylate synthase catalyzes reductive methylation of dUMP to dTMP using a folate cofactor.',
        limitationsAndUncertainties: [
          'Standard geometric representation shows undamaged planar thymine pairing.',
        ],
        citations: [
          {
            id: 'ncbi-alberts-repair',
            title: 'Molecular Biology of the Cell — DNA Repair',
            source: 'NCBI Bookshelf (Alberts et al.)',
            note: 'Explains cytosine deamination to uracil and rationale for thymine in DNA.',
          },
        ],
      },
    },
  },
  {
    id: 'cytosine',
    name: 'Cytosine (C)',
    shortCode: 'C · PYRIMIDINE',
    group: 'Pyrimidine Bases',
    chemicalFormula: 'C₄H₅N₃O',
    classification: 'Monocyclic Pyrimidine Base',
    pairingPartner: 'Guanine (G)',
    hydrogenBondCount: 3,
    summary:
      'Single-ring pyrimidine base present in both DNA and RNA, forming three hydrogen bonds with Guanine and serving as the main eukaryotic site for epigenetic DNA methylation.',
    representationNote:
      'Rendered in pale ivory-mint (#D6E8DD) paired opposite Guanine.',
    properties: [
      { label: 'Ring Class', value: 'Pyrimidine (6-membered ring)' },
      { label: 'Formula', value: 'C₄H₅N₃O' },
      { label: 'Watson–Crick Partner', value: 'Guanine (G)' },
      { label: 'Hydrogen Bonds', value: '3' },
      { label: 'Epigenetic Site', value: 'C5 position (5-methylcytosine)' },
    ],
    relatedIds: ['guanine', 'thymine', 'hydrogen-bonds', 'major-groove'],
    layers: {
      foundation: {
        headline: 'Single-ring partner to Guanine and carrier of methylation marks',
        summary:
          'Cytosine is a single-ring pyrimidine shared by DNA and RNA. It forms three hydrogen bonds with Guanine.',
        principles: [
          'C always pairs with G in standard double-stranded DNA.',
          'Enzymes can attach a methyl tag to Cytosine without changing its base-pairing identity.',
        ],
        keyTerms: [
          { term: '5-Methylcytosine (5mC)', definition: 'Modified cytosine carrying a methyl group at C5, central to mammalian gene regulation.' },
        ],
      },
      advanced: {
        headline: 'CpG dinucleotide vulnerability and 5-methylcytosine deamination',
        summary:
          'While unmethylated Cytosine deaminates to Uracil (spotted easily by repair enzymes), methylated 5-methylcytosine deaminates directly into Thymine—creating a G·T mismatch harder to assign to the mutant strand.',
        mechanismSteps: [
          'DNA methyltransferases target C followed by G (5′-CpG-3′).',
          'Spontaneous 5mC deamination creates G·T mismatches; TDG/MBD4 glycosylases preferentially remove T opposite G.',
        ],
        molecularInteractions: [
          'Cytosine N4 amino group donates an H-bond to Guanine O6 while N3 and O2 accept H-bonds.',
        ],
        biologicalSignificance:
          'Accounts for evolutionary depletion of CpG dinucleotides outside unmethylated regulatory CpG islands in vertebrate genomes.',
      },
      research: {
        headline: 'Active DNA demethylation via TET dioxygenases',
        summary:
          'Ten-eleven translocation (TET) enzymes oxidize 5-methylcytosine stepwise into 5-hydroxymethylcytosine (5hmC), 5-formylcytosine, and 5-carboxylcytosine, enabling replication-independent erasure of methylation.',
        experimentalEvidence: [
          'Biochemical mass spectrometry and genome-wide bisulfite/TAB-seq mapping track 5mC and 5hmC dynamics during embryonic development.',
        ],
        molecularContext:
          '5hmC is notably abundant in adult mammalian neurons, though its precise regulatory roles remain actively investigated.',
        limitationsAndUncertainties: [
          'Standard base ring model depicts unmodified cytosine geometry.',
        ],
        citations: [
          {
            id: 'nih-epigenomics',
            title: 'Epigenomics Fact Sheet',
            source: 'National Human Genome Research Institute (NIH)',
            url: 'https://www.genome.gov/about-genomics/fact-sheets/Epigenomics',
            note: 'Covers cytosine methylation and chromatin regulation fundamentals.',
          },
        ],
      },
    },
  },
  {
    id: 'hydrogen-bonds',
    name: 'Complementary Hydrogen Bonds',
    shortCode: 'H-BONDS',
    group: 'Interactions & Topology',
    chemicalFormula: 'N–H···O and N–H···N (Non-covalent)',
    classification: 'Directional Electrostatic Specificity Links',
    summary:
      'Non-covalent electrostatic attractions (~1–5 kcal/mol each) aligning Adenine with Thymine (2 bonds) and Guanine with Cytosine (3 bonds) while allowing reversible strand separation.',
    representationNote:
      'Visualized as dashed champagne/mint bridge segments connecting opposing bases (2 segments for A–T, 3 for G–C).',
    properties: [
      { label: 'Bond Type', value: 'Non-covalent electrostatic/dipolar' },
      { label: 'A–T Bond Count', value: '2 Hydrogen bonds' },
      { label: 'G–C Bond Count', value: '3 Hydrogen bonds' },
      { label: 'Bond Distance', value: '~2.8–3.0 Å (donor to acceptor)' },
      { label: 'Biological Advantage', value: 'Strong in aggregate, unzippable locally' },
    ],
    relatedIds: ['adenine', 'thymine', 'guanine', 'cytosine'],
    layers: {
      foundation: {
        headline: 'Weak individual bonds that enable precise, reversible zipping',
        summary:
          'Hydrogen bonds are weak non-covalent attractions between opposing bases. Because millions act together they stabilize the helix, yet helicases can unzip them locally without breaking strong covalent backbones.',
        principles: [
          'A pairs with T via 2 hydrogen bonds; G pairs with C via 3 hydrogen bonds.',
          'Specificity comes from complementary hydrogen-bond donors and acceptors.',
        ],
        keyTerms: [
          { term: 'Complementary Base Pairing', definition: 'Rule-governed matching of A↔T and G↔C across opposing strands.' },
        ],
      },
      advanced: {
        headline: 'Specificity vs net folding free energy',
        summary:
          'In water, unpaired bases already form hydrogen bonds with solvent molecules; thus, forming inter-base H-bonds contributes primarily to pairing specificity and geometric selectivity rather than providing massive net free-energy gain alone.',
        mechanismSteps: [
          'An incorrect mismatch (e.g., G·T or A·C) leaves unsatisfied H-bond donors/acceptors or distorts backbone width.',
          'Replicative polymerases inspect minor-groove H-bond acceptors to reject mismatches sterically.',
        ],
        molecularInteractions: [
          'Universal minor-groove acceptors (N3 on purines, O2 on pyrimidines) adopt identical positions for A·T, T·A, G·C, and C·G.',
        ],
        biologicalSignificance:
          'Reversible unzipping allows replication and transcription complexes to access genetic templates repeatedly without damaging primary sequence.',
      },
      research: {
        headline: 'Base-pair opening kinetics ("DNA breathing")',
        summary:
          'Hydrogen-deuterium exchange NMR shows individual base pairs transiently open out of the stack on millisecond timescales even far below the global melting temperature.',
        experimentalEvidence: [
          'Imino proton NMR exchange measurements quantify lifetimes of closed canonical base pairs (~1–50 ms depending on sequence context).',
        ],
        molecularContext:
          'Local breathing facilitates enzyme access during repair scanning and transcription initiation.',
        limitationsAndUncertainties: [
          '3D dashed links depict static canonical distances rather than millisecond imino proton opening kinetics.',
        ],
        citations: [
          {
            id: 'wc-1953',
            title: 'Genetical Implications of the Structure of Deoxyribonucleic Acid',
            source: 'Nature 171, 964–967',
            year: '1953',
            note: 'Watson & Crick connected complementary H-bonding to copying mechanisms.',
          },
        ],
      },
    },
  },
  {
    id: 'major-groove',
    name: 'Major Groove',
    shortCode: 'MAJ-GRV',
    group: 'Interactions & Topology',
    chemicalFormula: 'Asymmetric Helical Channel (~2.2 nm wide)',
    classification: 'Primary Sequence-Specific Recognition Channel',
    summary:
      'The wider, deeper helical indentation (~2.2 nm wide, ~0.85 nm deep) created by the ~240° glycosidic bond angle across the backbones, exposing distinct four-letter chemical signatures.',
    representationNote:
      'Highlighted as the wide open architectural channel wrapping along the helix exterior.',
    properties: [
      { label: 'Nominal Width', value: '~2.2 nm (22 Å)' },
      { label: 'Nominal Depth', value: '~0.85 nm (8.5 Å)' },
      { label: 'Backbone Span Angle', value: '~240° (wide side)' },
      { label: 'Chemical Readout', value: 'Uniquely distinguishes A·T, T·A, G·C, C·G' },
    ],
    relatedIds: ['minor-groove', 'double-helix', 'adenine', 'guanine'],
    layers: {
      foundation: {
        headline: 'The wide molecular window where proteins read DNA sequence',
        summary:
          'Because the sugar bonds attach asymmetrically to each base pair, the double helix forms two unequal channels: a wide major groove and a narrow minor groove.',
        principles: [
          'The major groove (~2.2 nm wide) easily admits protein α-helices (such as zinc fingers and homeodomains).',
          'Each base pair displays a unique pattern of chemical groups facing the major groove.',
        ],
        keyTerms: [
          { term: 'Groove Asymmetry', definition: 'Unequal spacing between the two backbones caused by non-180° glycosidic attachment angles.' },
        ],
      },
      advanced: {
        headline: 'Four-pattern chemical edge code (A–D–A–M)',
        summary:
          'Looking into the major groove, every base pair orientation displays a unique four-feature chemical barcode of H-bond acceptors (A), donors (D), non-polar hydrogens (H), and thymine methyls (M)—letting transcription factors recognize exact motifs without unzipping the helix.',
        mechanismSteps: [
          'A·T displays A – D – A – M; T·A reverses to M – A – D – A.',
          'G·C displays A – A – D – H; C·G reverses to H – D – A – A.',
        ],
        molecularInteractions: [
          'Recognition α-helices (~1.2 nm diameter) dock directly into the ~2.2 nm major groove.',
        ],
        biologicalSignificance:
          'Enables sequence-specific transcription factor binding across intact genomic duplexes.',
      },
      research: {
        headline: 'Direct vs indirect readout and electrostatic groove potential',
        summary:
          'Protein–DNA affinity combines direct major-groove hydrogen bonds with sequence-dependent groove width and hydration networks.',
        experimentalEvidence: [
          'Co-crystal structures of helix-turn-helix, zinc finger, and leucine zipper complexes illustrate direct major-groove α-helix insertion.',
        ],
        molecularContext:
          'Cytosine C5 methylation (5mC) modifies the major-groove steric/hydrophobic profile, altering transcription factor affinity.',
        limitationsAndUncertainties: [
          'Static groove band highlight marks geometric span; electrostatic potential contours are not computed live.',
        ],
        citations: [
          {
            id: 'ncbi-alberts-dna',
            title: 'Molecular Biology of the Cell — DNA-Binding Motifs',
            source: 'NCBI Bookshelf',
            note: 'Illustrates major-groove chemical edges for all four base-pair orientations.',
          },
        ],
      },
    },
  },
  {
    id: 'minor-groove',
    name: 'Minor Groove',
    shortCode: 'MIN-GRV',
    group: 'Interactions & Topology',
    chemicalFormula: 'Asymmetric Helical Channel (~1.2 nm wide)',
    classification: 'Narrow Hydration & Fidelity Channel',
    summary:
      'The narrower helical channel (~1.2 nm wide, ~0.75 nm deep) opposite the ~120° glycosidic attachment side, holding a structured spine of water molecules and serving polymerases as a shape-sensing fidelity check.',
    representationNote:
      'Highlighted along the narrow backbone channel alternating between every major-groove turn.',
    properties: [
      { label: 'Nominal Width', value: '~1.2 nm (12 Å)' },
      { label: 'Nominal Depth', value: '~0.75 nm (7.5 Å)' },
      { label: 'Backbone Span Angle', value: '~120° (narrow side)' },
      { label: 'Chemical Readout', value: 'Cannot distinguish A·T from T·A easily' },
    ],
    relatedIds: ['major-groove', 'double-helix', 'hydrogen-bonds', 'thymine'],
    layers: {
      foundation: {
        headline: 'The narrow channel supporting spine hydration and polymerase accuracy',
        summary:
          'Opposite the wide major groove lies the narrower minor groove (~1.2 nm wide). Rather than displaying unique sequence barcodes, its base edges share similar hydrogen-bond patterns.',
        principles: [
          'Too narrow for standard protein α-helices without bending the DNA.',
          'DNA polymerases inspect minor-groove shape to verify correct base pairing.',
        ],
        keyTerms: [
          { term: 'Spine of Hydration', definition: 'Ordered chain of water molecules hydrogen-bonded inside narrow AT-rich minor grooves.' },
        ],
      },
      advanced: {
        headline: 'Sequence-blind polymerase proofreading and arginine anchoring',
        summary:
          'Because purine N3 and pyrimidine O2 occupy nearly identical minor-groove coordinates across all four canonical Watson–Crick pairs, DNA polymerases use minor-groove H-bond probing to verify geometry regardless of which correct pair is present.',
        mechanismSteps: [
          'Mismatches alter C1′–C1′ spacing and misplace minor-groove H-bond acceptors.',
          'Nucleosomes insert conserved histone arginines into the minor groove roughly every 10.5 bp.',
        ],
        molecularInteractions: [
          'TATA-binding protein (TBP) uses a β-sheet saddle to wedge open and sharply bend the minor groove (~80°).',
        ],
        biologicalSignificance:
          'Provides universal structural checks for genome replication fidelity and histone packaging.',
      },
      research: {
        headline: 'AT-rich minor groove narrowing and negative electrostatic focusing',
        summary:
          'Narrowed minor grooves in A-tract DNA focus negative electrostatic potential from closely spaced backbones, creating high-affinity electrostatic traps for positively charged arginine side chains.',
        experimentalEvidence: [
          'Rohs et al. (Nature, 2009) demonstrated across protein–DNA structures how minor-groove shape and electrostatic potential complement base readout.',
        ],
        molecularContext:
          'Important mechanism for nucleosome positioning preferences across eukaryotic genomes.',
        limitationsAndUncertainties: [
          'Illustrated geometrically as groove span; explicit solvent hydration molecules are omitted.',
        ],
        citations: [
          {
            id: 'rcsb-bdna',
            title: 'RCSB PDB — Protein–DNA Recognition & Minor Groove Shape',
            source: 'RCSB Protein Data Bank',
            note: 'Structural overview of minor-groove hydration and histone arginine contacts.',
          },
        ],
      },
    },
  },
];

export const getComponentById = (id: MolecularComponentId) =>
  MOLECULAR_COMPONENTS.find((c) => c.id === id) ?? MOLECULAR_COMPONENTS[0];
