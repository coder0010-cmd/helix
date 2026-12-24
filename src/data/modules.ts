import type { ModuleDefinition, ModuleId } from '../types/helix';

export const HELIX_MODULES: ModuleDefinition[] = [
  {
    id: 'overview',
    code: 'LAB-00',
    navLabel: 'Overview',
    title: 'HELIX Molecular Intelligence Laboratory',
    subtitle: 'Interactive 3D structural environment paired with three-layer cellular mechanism curricula',
    usesThreeViewport: true,
    defaultComponentId: 'double-helix',
    representationBanner:
      'Schematic B-DNA structural model (~2.0 nm width, ~3.4 nm pitch, ~10.5 bp/turn). Interactive visual model for structural education—not a real-time quantum or molecular dynamics solver.',
    layers: {
      foundation: {
        headline: 'From three-dimensional polymer geometry to living cellular programs',
        summary:
          'DNA stores hereditary instructions inside a remarkably regular double helix, yet cells continuously unzip, copy, transcribe, package, regulate, and repair this molecule using coordinated protein and RNA complexes.',
        principles: [
          'Select any structural component in the 3D helix or left explorer hierarchy to inspect its chemistry.',
          'Switch between Foundation, Advanced, and Research depth layers on every concept.',
          'Step through cellular mechanisms using the bottom timeline controls.',
        ],
        keyTerms: [
          { term: 'Central Dogma', definition: 'Directional flow of sequence information from DNA replication and transcription into RNA, and translation into protein.' },
          { term: 'Antiparallel Duplex', definition: 'Two strands running in opposing 5′→3′ and 3′→5′ chemical orientations.' },
        ],
      },
      advanced: {
        headline: 'Structure constrains and enables every genomic enzyme',
        summary:
          'Every downstream process—helicase unwinding, polymerase proofreading, major-groove transcription factor binding, and histone octamer wrapping—depends directly on DNA’s asymmetric grooves, reversible H-bonds, and uniform backbone electrostatics.',
        mechanismSteps: [
          'Base-pair complementarity preserves helical diameter while varying internal hydrogen-bond and stacking energies.',
          'Asymmetric glycosidic angles expose sequence-readable major grooves without melting the duplex.',
          'Directional 3′-OH chemistry dictates leading vs lagging strand synthesis during replication.',
        ],
        molecularInteractions: [
          'Hydrophobic base stacking stabilizes the core; negative phosphates coordinate cations and histones.',
        ],
        biologicalSignificance:
          'Understanding 3D molecular topology explains why enzymes behave the way they do across replication, gene regulation, and chromatin folding.',
      },
      research: {
        headline: 'Separating illustrative schematic visualization from biophysical simulation',
        summary:
          'Modern structural biology integrates cryo-EM, X-ray crystallography, NMR dynamics, and single-molecule force spectroscopy. HELIX presents canonical geometry alongside explicit disclosures of model simplifications and active open questions.',
        experimentalEvidence: [
          'Canonical B-DNA coordinates derived from fiber X-ray diffraction and oligonucleotide crystal structures.',
          'Process timelines reflect consensus biochemical ordering established through genetics, structural snapshots, and single-molecule assays.',
        ],
        molecularContext:
          'Real genomes dynamically sample curved, supercoiled, methylated, and nucleosome-bound conformations in crowded cellular nuclei.',
        limitationsAndUncertainties: [
          '3D viewport depicts static idealized B-form helical parameters rather than thermodynamic trajectory calculations.',
          'Cartoon enzymatic diagrams compress crowded macromolecular interiors to clarify catalytic sequence.',
        ],
        citations: [
          {
            id: 'wc-1953',
            title: 'Molecular Structure of Nucleic Acids',
            source: 'Nature 171, 737–738',
            year: '1953',
            note: 'Foundational structural model linking complementary base pairing to heredity.',
          },
          {
            id: 'ncbi-alberts',
            title: 'Molecular Biology of the Cell',
            source: 'NCBI Bookshelf (Alberts et al.)',
            url: 'https://www.ncbi.nlm.nih.gov/books/NBK21054/',
            note: 'Primary textbook framework for cellular nucleic acid mechanisms.',
          },
        ],
      },
    },
    simulationSteps: [
      {
        id: 'ov-1',
        stepNumber: 1,
        title: 'Antiparallel Duplex Axis',
        phaseTag: 'GEOMETRY',
        complexOrEnzyme: '5′→3′ & 3′→5′ Sugar-Phosphate Rails',
        summary: 'Two complementary strands coil right-handedly around a central axis with opposite chemical polarity.',
        molecularDetail: 'Strands maintain an external ~2.0 nm diameter because every rung pairs one bicyclic purine with one monocyclic pyrimidine.',
        strandNotation: '5′–A–G–C–T–3′  //  3′–T–C–G–A–5′',
        focusComponentId: 'double-helix',
      },
      {
        id: 'ov-2',
        stepNumber: 2,
        title: 'Complementary Hydrogen Bonding',
        phaseTag: 'PAIRING',
        complexOrEnzyme: 'A=T (2 H-bonds) & G≡C (3 H-bonds)',
        summary: 'Specific hydrogen-bond donor/acceptor edges pair Adenine with Thymine and Guanine with Cytosine.',
        molecularDetail: 'Non-covalent H-bonds give pairing specificity while remaining unzippable by helicases and RNA polymerases.',
        strandNotation: 'A···T (2 H-bonds) | G···C (3 H-bonds)',
        focusComponentId: 'hydrogen-bonds',
      },
      {
        id: 'ov-3',
        stepNumber: 3,
        title: 'Major & Minor Groove Asymmetry',
        phaseTag: 'TOPOLOGY',
        complexOrEnzyme: '240° Major / 120° Minor Glycosidic Span',
        summary: 'Asymmetric sugar attachment angles carve wide (~2.2 nm) major grooves and narrow (~1.2 nm) minor grooves.',
        molecularDetail: 'Transcription factors probe the major groove directly to read base identity without separating strands.',
        strandNotation: 'Major ~2.2 nm | Minor ~1.2 nm',
        focusComponentId: 'major-groove',
      },
      {
        id: 'ov-4',
        stepNumber: 4,
        title: 'One Full B-DNA Helical Turn',
        phaseTag: 'PITCH',
        complexOrEnzyme: '~3.4 nm Axial Pitch (~10.5 bp/turn)',
        summary: 'Each base step rises ~0.34 nm and twists ~34.3°, completing one helical revolution roughly every 10.5 base pairs.',
        molecularDetail: 'This periodic 10.5 bp repeat aligns phosphate contacts when DNA wraps around nucleosome histone cores.',
        strandNotation: '1 Turn ≈ 3.4 nm (34 Å) · 10.5 bp',
        focusComponentId: 'backbone',
      },
    ],
  },
  {
    id: 'architecture',
    code: 'MOD-01',
    navLabel: 'DNA Architecture',
    title: 'Module 01 · DNA Architecture',
    subtitle: 'Double helix geometry, antiparallel polarity, phosphodiester backbones, grooves, and base pairing',
    usesThreeViewport: true,
    defaultComponentId: 'double-helix',
    representationBanner:
      'Interactive B-DNA schematic aligned to ~10.5 bp/turn, ~3.4 nm pitch, and ~2.0 nm diameter. Use visualization modes to isolate backbone grooves or base-pair rungs.',
    layers: {
      foundation: {
        headline: 'How nucleotides assemble into an asymmetric right-handed helix',
        summary:
          'DNA is a polymer built from repeating nucleotide units: a phosphate group, a 2′-deoxyribose sugar, and a nitrogenous base (A, T, G, or C). Linked sugar-phosphate groups build two outer rails running in opposite directions, joined internally by paired bases.',
        principles: [
          'Purines (A, G) have two rings; pyrimidines (T, C) have one ring—keeping helix width constant.',
          'Antiparallel orientation (5′→3′ opposite 3′→5′) is mandatory for Watson–Crick H-bond alignment.',
          'Unequal glycosidic bond angles generate alternating wide major and narrow minor grooves.',
        ],
        keyTerms: [
          { term: 'Complementary Strands', definition: 'Knowing the 5′→3′ sequence of one strand strictly specifies the opposing 3′→5′ strand.' },
          { term: 'Major vs Minor Groove', definition: 'Helical surface channels of ~2.2 nm and ~1.2 nm width created by asymmetric sugar attachments.' },
        ],
      },
      advanced: {
        headline: 'Structural forces governing helix pitch, stacking, and readout',
        summary:
          'Water-soluble polyanionic phosphates orient outward toward solvent and cations while planar hydrophobic aromatic rings stack ~0.34 nm apart down the core. This architecture decouples uniform outer mechanics from sequence-specific major-groove chemical signatures.',
        mechanismSteps: [
          '3′→5′ phosphodiester bonds resist alkaline hydrolysis because DNA lacks RNA’s reactive 2′-OH.',
          'Base-stacking van der Waals and dipole interactions supply the primary thermodynamic stabilization.',
          'Major-groove functional groups uniquely differentiate A·T, T·A, G·C, and C·G pairs.',
        ],
        molecularInteractions: [
          'Minor-groove N3 and O2 acceptors occupy sequence-invariant coordinates checked by replicative polymerases.',
        ],
        biologicalSignificance:
          'Allows general enzymes (helicases, polymerases) to track any sequence while letting transcription factors locate exact regulatory motifs.',
      },
      research: {
        headline: 'Sequence-dependent B-DNA micro-heterogeneity and alternative forms',
        summary:
          'High-resolution structures reveal that dinucleotide steps deviate dynamically around canonical B-DNA averages (twist ~28°–40°, roll, slide). Low hydration shifts DNA toward A-form (~11 bp/turn, tilted bases), whereas alternating CG repeats under negative supercoiling can flip into left-handed Z-DNA.',
        experimentalEvidence: [
          'Photo 51 X-ray fiber diffraction (Franklin & Gosling, 1953) provided direct measurements of helical cross pattern, 3.4 Å base spacing, and 34 Å repeat.',
          'Crystal structures of the Dickerson–Drew dodecamer (CGCGAATTCGCG) confirmed sequence-dependent minor-groove spine of hydration.',
        ],
        molecularContext:
          'Protein binding routinely bends DNA locally—from gentle ~10°–20° curvature up to ~80° kinking by TATA-binding protein.',
        limitationsAndUncertainties: [
          '3D schematic displays uniform B-DNA step twist without local dinucleotide roll or supercoiled writhing.',
        ],
        citations: [
          {
            id: 'fg-1953',
            title: 'Molecular Configuration in Sodium Thymonucleate',
            source: 'Nature 171, 740–741',
            year: '1953',
            note: 'Primary diffraction parameters establishing B-DNA helical architecture.',
          },
          {
            id: 'rcsb-bdna',
            title: 'Molecule of the Month: DNA',
            source: 'RCSB PDB',
            url: 'https://pdb101.rcsb.org/motm/23',
            note: 'Accessible synthesis of crystallographic B-, A-, and Z-DNA structures.',
          },
        ],
      },
    },
    simulationSteps: [
      {
        id: 'arch-1',
        stepNumber: 1,
        title: 'Sugar-Phosphate Exterior',
        phaseTag: 'SCAFFOLD',
        complexOrEnzyme: '3′→5′ Phosphodiester Backbone',
        summary: 'Alternating 2′-deoxyribose and anionic phosphate bridges form two hydrophilic exterior helices.',
        molecularDetail: 'Strands run antiparallel so complementary base donor/acceptor edges align planarly inside the core.',
        strandNotation: '5′–P–dR–P–dR–3′ (opposing 3′–dR–P–dR–P–5′)',
        focusComponentId: 'backbone',
      },
      {
        id: 'arch-2',
        stepNumber: 2,
        title: 'Purine–Pyrimidine Pairing',
        phaseTag: 'CORE RUNGS',
        complexOrEnzyme: 'A·T (2 H-bonds) & G·C (3 H-bonds)',
        summary: 'Each step pairs one two-ring purine with one single-ring pyrimidine to hold diameter near 2.0 nm.',
        molecularDetail: 'Base faces stack at ~0.34 nm axial spacing, generating stabilizing π–π and hydrophobic contacts.',
        strandNotation: 'C1′–C1′ Span ≈ 10.85 Å',
        focusComponentId: 'hydrogen-bonds',
      },
      {
        id: 'arch-3',
        stepNumber: 3,
        title: 'Major Groove Recognition Channel',
        phaseTag: 'TOPOLOGY',
        complexOrEnzyme: '~240° Wide Helical Channel',
        summary: 'Wide ~2.2 nm groove exposes unique chemical edge signatures for each of the four base-pair orientations.',
        molecularDetail: 'Regulatory protein α-helices fit directly into the major groove to read sequence motifs.',
        strandNotation: 'Width ~2.2 nm · Depth ~0.85 nm',
        focusComponentId: 'major-groove',
      },
      {
        id: 'arch-4',
        stepNumber: 4,
        title: 'Minor Groove & Hydration Spine',
        phaseTag: 'FIDELITY',
        complexOrEnzyme: '~120° Narrow Helical Channel',
        summary: 'Narrow ~1.2 nm groove presents uniform acceptor positions probed by polymerases for replication accuracy.',
        molecularDetail: 'A-tracts narrow the minor groove further, stabilizing an ordered water spine and histone arginine binding.',
        strandNotation: 'Width ~1.2 nm · Depth ~0.75 nm',
        focusComponentId: 'minor-groove',
      },
    ],
  },
  {
    id: 'explorer',
    code: 'MOD-02',
    navLabel: 'Molecular Explorer',
    title: 'Module 02 · Molecular Explorer',
    subtitle: 'Chemical anatomy of nitrogenous bases, 2′-deoxyribose, phosphates, nucleosides, nucleotides, and H-bonds',
    usesThreeViewport: true,
    defaultComponentId: 'adenine',
    representationBanner:
      'Pairs 2D ring-structure schematic diagrams (showing exact ring heteroatoms, carbon numbering 1′–5′, and H-bond polarity) with live 3D selection.',
    layers: {
      foundation: {
        headline: 'The chemical parts inside every DNA subunit',
        summary:
          'Every DNA chain decomposes into three molecular ingredients: a phosphate bridge, a five-carbon 2′-deoxyribose sugar, and four nitrogenous bases (Adenine, Thymine, Guanine, Cytosine). Joining base + sugar makes a nucleoside; adding phosphate makes a nucleotide.',
        principles: [
          'Adenine & Guanine are bicyclic purines; Thymine & Cytosine are monocyclic pyrimidines.',
          '2′-Deoxyribose lacks an oxygen at carbon 2′, making DNA much more stable than RNA.',
          'Hydrogen bonds connect A–T (2 bonds) and G–C (3 bonds) across opposing strands.',
        ],
        keyTerms: [
          { term: 'Nucleoside vs Nucleotide', definition: 'Nucleoside = Base + Sugar; Nucleotide = Base + Sugar + Phosphate.' },
          { term: 'Heterocyclic Ring', definition: 'Carbon ring containing non-carbon atoms (specifically nitrogen in DNA bases).' },
        ],
      },
      advanced: {
        headline: 'Ring numbering, glycosidic bonds, and tautomer specificity',
        summary:
          'Standard IUPAC numbering assigns unprimed numbers (1–9 purines, 1–6 pyrimidines) to base ring atoms and primed numbers (1′–5′) to deoxyribose carbons. Keto and amino tautomers predominate at neutral pH, enforcing strict Watson–Crick donor/acceptor alignment.',
        mechanismSteps: [
          'β-N-glycosidic bond connects C1′ of deoxyribose to N9 of purines or N1 of pyrimidines.',
          '3′-OH and 5′-phosphate link adjacent nucleotides via phosphodiester linkages.',
          'Watson–Crick geometry holds C1′–C1′ distances uniform across both AT and GC pairs.',
        ],
        molecularInteractions: [
          'N7 of purines remains exposed in the major groove for metal coordination and protein H-bonding.',
        ],
        biologicalSignificance:
          'Small chemical modifications (like C5 methylation on Cytosine or Thymine) dramatically reshape stability, repair, and regulation.',
      },
      research: {
        headline: 'Chemical modifications, damage chemistry, and non-canonical pairing',
        summary:
          'Beyond the four canonical letters, genomes host physiological epigenetic variants (5-methylcytosine, 5-hydroxymethylcytosine) and encounter hydrolytic/oxidative lesions (depurination, deamination, 8-oxoguanine) managed continuously by specialized repair pathways.',
        experimentalEvidence: [
          'Mass spectrometry and crystallography resolve bond lengths (~1.3–1.5 Å covalent; ~2.8–3.0 Å H-bonds) and lesion-induced duplex distortions.',
        ],
        molecularContext:
          'Hoogsteen base pairing (rotating purines 180° around the glycosidic bond from anti to syn) occurs transiently in duplexes and triplex/quadruplex motifs.',
        limitationsAndUncertainties: [
          '2D ring diagrams display predominant physiological keto/amino tautomers at pH ~7.4.',
        ],
        citations: [
          {
            id: 'nhgri-glossary',
            title: 'Talking Glossary of Genetic Terms',
            source: 'NHGRI / NIH',
            url: 'https://www.genome.gov/genetics-glossary',
            note: 'Authoritative definitions for nucleotide, nucleoside, purine, and pyrimidine.',
          },
          {
            id: 'ncbi-alberts-dna',
            title: 'Molecular Biology of the Cell — Chemical Structure of DNA',
            source: 'NCBI Bookshelf',
            note: 'Ring nomenclature, glycosidic linkages, and repair chemistry.',
          },
        ],
      },
    },
    simulationSteps: [],
  },
  {
    id: 'replication',
    code: 'MOD-03',
    navLabel: 'DNA Replication',
    title: 'Module 03 · DNA Replication',
    subtitle: 'Semiconservative fork mechanics: helicase unwinding, primase, leading vs lagging Okazaki strands, ligase, and proofreading',
    usesThreeViewport: false,
    defaultComponentId: 'deoxyribose',
    representationBanner:
      'Stepwise schematic of the asymmetric replication fork highlighting enzyme polarity constraints. Bacterial vs eukaryotic enzyme names are explicitly noted across depth layers.',
    layers: {
      foundation: {
        headline: 'Copying both antiparallel strands accurately before cell division',
        summary:
          'Because DNA is double-stranded and complementary, each strand acts as a template to build a new partner—producing two identical daughter duplexes, each containing one original strand and one newly synthesized strand (semiconservative replication).',
        principles: [
          'DNA helicase unzips the double helix into a Y-shaped replication fork.',
          'DNA polymerases can ONLY extend a free 3′-OH end in the 5′→3′ direction, requiring short RNA primers from primase first.',
          'The leading strand builds continuously toward the fork; the lagging strand builds backward in short Okazaki fragments sealed by DNA ligase.',
        ],
        keyTerms: [
          { term: 'Semiconservative', definition: 'Each daughter duplex retains one parental template strand paired with one newly made strand.' },
          { term: 'Okazaki Fragments', definition: 'Short discontinuous DNA segments synthesized on the lagging strand away from the fork.' },
        ],
      },
      advanced: {
        headline: 'Coordinating antiparallel synthesis at one moving replisome',
        summary:
          'Although DNA polymerases extend strictly 5′→3′, both daughter strands advance simultaneously with the fork because the lagging-strand template loops into a "trombone" geometry, allowing the lagging polymerase to synthesize transiently opposite overall fork motion.',
        mechanismSteps: [
          'Initiator proteins (DnaA at OriC in bacteria; ORC + Cdc6/Cdt1 loading MCM2–7 in eukaryotes) license origins.',
          'Helicase breaks inter-base H-bonds; topoisomerases (gyrase / Top1/Top2) relieve ahead-of-fork positive supercoiling; SSB / RPA coats ssDNA.',
          'Primase lays 5′→3′ RNA primers (~10 nt); sliding clamp (β-clamp / PCNA) locks replicative polymerase for high processivity.',
          'Primers are removed (Pol I 5′→3′ exonuclease in bacteria; RNase H + FEN1 flap endonuclease + Pol δ in eukaryotes) and nicks sealed by DNA ligase.',
        ],
        molecularInteractions: [
          'Polymerases use 3′→5′ exonuclease proofreading to excise mismatched nucleotides (~10⁻⁷ error rate before mismatch repair).',
        ],
        biologicalSignificance:
          'Multi-tiered selectivity, exonuclease proofreading, and post-replicative mismatch repair achieve ~1 error per 10⁹–10¹⁰ bases copied.',
      },
      research: {
        headline: 'Replisome architecture, end-replication problem, and chromatin reassembly',
        summary:
          'In linear eukaryotic chromosomes, removing the terminal RNA primer on the lagging strand leaves an unreplicated 3′ overhang ("end-replication problem"), addressed in germ/stem cells by telomerase (a reverse transcriptase carrying an internal RNA template).',
        experimentalEvidence: [
          'Meselson & Stahl (1958) density-gradient centrifugation of ¹⁵N/¹⁴N-labeled E. coli DNA proved semiconservative replication over conservative or dispersive models.',
          'Cryo-EM reconstructions of the eukaryotic CMG helicase–Pol ε/Pol δ replisome map leading and lagging polymerase coordination.',
        ],
        molecularContext:
          'Parental histones H3–H4 tetramers are rapidly recycled behind the fork alongside newly synthesized histones via chaperones (CAF-1, ASF1) to restore chromatin state.',
        limitationsAndUncertainties: [
          'Cartoon fork layout flattens the three-dimensional lagging-strand trombone loop and omits replisome protein stoichiometry.',
        ],
        citations: [
          {
            id: 'ms-1958',
            title: 'The Replication of DNA in Escherichia coli',
            source: 'PNAS 44(7), 671–682',
            year: '1958',
            note: 'Classic ¹⁵N/¹⁴N CsCl density experiment proving semiconservative DNA replication.',
          },
          {
            id: 'ncbi-alberts-rep',
            title: 'Molecular Biology of the Cell — DNA Replication Mechanisms',
            source: 'NCBI Bookshelf',
            note: 'Authoritative mechanism for fork enzymes, proofreading, and telomerase.',
          },
        ],
      },
    },
    simulationSteps: [
      {
        id: 'rep-1',
        stepNumber: 1,
        title: 'Origin Recognition & Licensing',
        phaseTag: 'INITIATION',
        complexOrEnzyme: 'Origin Proteins (ORC / DnaA)',
        summary: 'Initiator complexes bind AT-rich replication origins and destabilize local base pairs to nucleate unwinding.',
        molecularDetail: 'In eukaryotes, helicase loading (G1 phase) and activation (S phase) are strictly separated so DNA replicates once per cell cycle.',
        strandNotation: 'Origin Region (AT-enriched melting zone)',
        focusComponentId: 'adenine',
      },
      {
        id: 'rep-2',
        stepNumber: 2,
        title: 'Helicase Unwinding & Stabilization',
        phaseTag: 'FORK OPENING',
        complexOrEnzyme: 'DNA Helicase + SSB/RPA + Topoisomerase',
        summary: 'ATP-driven helicase breaks hydrogen bonds between strands; SSB/RPA stabilizes ssDNA while topoisomerase relieves overwinding.',
        molecularDetail: 'Without topoisomerases cutting and rejoining strands ahead of the fork, positive supercoiling would stall replication.',
        strandNotation: 'Parental 5′→3′  ✕  3′→5′ separated into ssDNA',
        focusComponentId: 'hydrogen-bonds',
      },
      {
        id: 'rep-3',
        stepNumber: 3,
        title: 'RNA Primer Synthesis',
        phaseTag: 'PRIMING',
        complexOrEnzyme: 'Primase (RNA Polymerase)',
        summary: 'Primase synthesizes short complementary RNA primers (~10 nt) providing a free 3′-OH required by DNA polymerases.',
        molecularDetail: 'Unlike DNA polymerases, primase can join the first two ribonucleotides de novo without an existing 3′-OH anchor.',
        strandNotation: '3′-Template ← 5′–[RNA Primer]–OH-3′',
        focusComponentId: 'nucleotide',
      },
      {
        id: 'rep-4',
        stepNumber: 4,
        title: 'Leading Strand Synthesis',
        phaseTag: 'CONTINUOUS 5′→3′',
        complexOrEnzyme: 'DNA Polymerase (Pol ε / Pol III) + Clamp',
        summary: 'Extending from a single RNA primer, the leading strand is synthesized continuously toward the advancing fork.',
        molecularDetail: 'Ring-shaped sliding clamps (PCNA / β-clamp) tether polymerase to DNA, boosting processivity from tens to thousands of bases.',
        strandNotation: 'Template 3′→5′  |  New Leading 5′→3′ (Toward Fork)',
        focusComponentId: 'backbone',
      },
      {
        id: 'rep-5',
        stepNumber: 5,
        title: 'Lagging Strand & Okazaki Fragments',
        phaseTag: 'DISCONTINUOUS',
        complexOrEnzyme: 'Primase + Pol δ / Pol III',
        summary: 'Because synthesis must run 5′→3′, the opposite strand forms backward away from the fork in repeated Okazaki fragments.',
        molecularDetail: 'Each fragment requires its own fresh RNA primer laid close to the newly exposed fork junction.',
        strandNotation: 'New Lagging 5′→3′ Fragments (Away From Fork)',
        focusComponentId: 'deoxyribose',
      },
      {
        id: 'rep-6',
        stepNumber: 6,
        title: 'Primer Removal & DNA Ligase',
        phaseTag: 'MATURATION',
        complexOrEnzyme: 'RNase H / FEN1 + DNA Pol + DNA Ligase',
        summary: 'RNA primers are excised and filled with DNA; DNA ligase seals remaining sugar-phosphate nicks via phosphodiester bonds.',
        molecularDetail: 'Ligase seals nicks between 3′-OH and 5′-PO₄³⁻ using ATP (eukaryotes) or NAD⁺ (many bacteria).',
        strandNotation: 'Nick Sealed: –3′–O–PO₂⁻–O–5′–',
        focusComponentId: 'phosphate',
      },
      {
        id: 'rep-7',
        stepNumber: 7,
        title: 'Proofreading & Semiconservative Output',
        phaseTag: 'FIDELITY CHECK',
        complexOrEnzyme: '3′→5′ Exonuclease + Mismatch Repair',
        summary: 'Polymerases back up to excise mispaired bases via 3′→5′ exonuclease activity, yielding two identical parental+new duplexes.',
        molecularDetail: 'Combined nucleotide selection, exonuclease proofreading, and post-replicative mismatch repair safeguard replication accuracy.',
        strandNotation: '2 Daughter Duplexes (1 Parental + 1 New Each)',
        focusComponentId: 'double-helix',
      },
    ],
  },
  {
    id: 'transcription',
    code: 'MOD-04',
    navLabel: 'Transcription',
    title: 'Module 04 · Transcription & RNA Processing',
    subtitle: 'Promoter recruitment, template vs coding strand reading, RNA polymerase elongation, splicing, and mature mRNA',
    usesThreeViewport: false,
    defaultComponentId: 'cytosine',
    representationBanner:
      'Stepwise schematic distinguishing template (3′→5′) from coding (5′→3′) DNA strands and illustrating eukaryotic co-transcriptional RNA processing.',
    layers: {
      foundation: {
        headline: 'Transcribing selective genes into mobile RNA copies',
        summary:
          'Rather than sending chromosomal DNA out to ribosomes, cells copy individual genes into single-stranded RNA using RNA polymerase. In eukaryotes, the initial pre-mRNA undergoes capping, polyadenylation, and splicing before export.',
        principles: [
          'RNA uses ribose sugar (with 2′-OH) and Uracil (U) instead of Thymine (T).',
          'RNA polymerase reads the template strand 3′→5′ to build an RNA transcript 5′→3′ without needing a primer.',
          'Introns are spliced out and exons joined together to create mature mRNA.',
        ],
        keyTerms: [
          { term: 'Promoter', definition: 'DNA sequence upstream of a gene where transcription factors and RNA polymerase assemble.' },
          { term: 'Introns vs Exons', definition: 'Non-coding intervening sequences removed during splicing (introns) vs retained segments joined in mature RNA (exons).' },
        ],
      },
      advanced: {
        headline: 'Template vs coding strands, transcription bubble, and spliceosome chemistry',
        summary:
          'Inside an ~12–14 bp unwound transcription bubble, RNA polymerase synthesizes RNA complementary to the 3′→5′ template (antisense) strand—giving the transcript the same 5′→3′ sequence as the DNA coding (sense) strand (with U for T).',
        mechanismSteps: [
          'Eukaryotic general transcription factors (e.g., TFIID/TBP, TFIIH) position RNA Polymerase II at core promoters.',
          'Phosphorylation of Pol II’s C-terminal domain (CTD) coordinates transition to elongation and recruits capping/splicing enzymes.',
          'The spliceosome (snRNPs U1, U2, U4, U5, U6) catalyzes two transesterification reactions via an intron lariat intermediate.',
        ],
        molecularInteractions: [
          '7-methylguanosine 5′ cap protects nascent pre-mRNA from exonucleases and mediates ribosome recruitment.',
        ],
        biologicalSignificance:
          'Alternative splicing enables a single eukaryotic gene locus to yield multiple distinct protein isoforms across tissues.',
      },
      research: {
        headline: 'Promoter-proximal pausing and co-transcriptional splicing kinetics',
        summary:
          'In metazoans, RNA Polymerase II frequently initiates transcription and pauses ~20–60 nt downstream of the start site (stabilized by NELF/DSIF) until signal-dependent P-TEFb kinase releases productive elongation.',
        experimentalEvidence: [
          'PRO-seq and GRO-seq nascent RNA sequencing revealed widespread promoter-proximal Pol II pausing across regulated genes.',
          'High-resolution cryo-EM structures of the human spliceosome proved splicing catalysis is RNA-mediated (a ribozyme active site in U6 snRNA).',
        ],
        molecularContext:
          'Cleavage and polyadenylation factors trigger Pol II termination downstream via the "torpedo" (Xrn2 exonuclease) and allosteric models.',
        limitationsAndUncertainties: [
          'Diagram represents single-gene steady elongation and compresses dynamic promoter-proximal pausing and CTD condensate assembly.',
        ],
        citations: [
          {
            id: 'ncbi-alberts-tx',
            title: 'Molecular Biology of the Cell — From DNA to RNA',
            source: 'NCBI Bookshelf (Alberts et al.)',
            note: 'Covers promoters, Pol II bubble geometry, 5′ capping, and splicing.',
          },
          {
            id: 'nhgri-glossary',
            title: 'NHGRI Glossary — Transcription & RNA Splicing',
            source: 'NIH / NHGRI',
            url: 'https://www.genome.gov/genetics-glossary',
            note: 'Verified definitions for exons, introns, and mRNA processing.',
          },
        ],
      },
    },
    simulationSteps: [
      {
        id: 'tx-1',
        stepNumber: 1,
        title: 'Promoter Recognition',
        phaseTag: 'INITIATION',
        complexOrEnzyme: 'Transcription Factors + RNA Polymerase II',
        summary: 'General transcription factors locate promoter elements (e.g., TATA box / initiator) and recruit RNA Polymerase to +1.',
        molecularDetail: 'In bacteria, sigma (σ) factor guides core RNA polymerase directly to −35 and −10 promoter sequences.',
        strandNotation: 'Promoter [Upstream] → +1 Transcription Start Site',
        focusComponentId: 'major-groove',
      },
      {
        id: 'tx-2',
        stepNumber: 2,
        title: 'Transcription Bubble Opening',
        phaseTag: 'MELTING',
        complexOrEnzyme: 'TFIIH Helicase + Open Complex',
        summary: 'About 12–14 base pairs locally unwind, exposing the 3′→5′ template strand inside the polymerase active cleft.',
        molecularDetail: 'RNA polymerase requires no primer; it initiates de novo by positioning the first two NTPs opposite +1 and +2.',
        strandNotation: 'Coding 5′→3′ (Non-template) / Template 3′→5′',
        focusComponentId: 'hydrogen-bonds',
      },
      {
        id: 'tx-3',
        stepNumber: 3,
        title: '5′→3′ RNA Elongation',
        phaseTag: 'ELONGATION',
        complexOrEnzyme: 'RNA Polymerase (rNTP Addition)',
        summary: 'Polymerase adds complementary ribonucleotides (A, U, G, C) to the growing RNA 3′-OH while re-zipping DNA behind it.',
        molecularDetail: 'Transcript sequence matches the coding DNA strand except every Thymine (T) is replaced by Uracil (U).',
        strandNotation: 'Template 3′–TAC GGC–5′ → RNA 5′–AUG CCG–3′',
        focusComponentId: 'cytosine',
      },
      {
        id: 'tx-4',
        stepNumber: 4,
        title: 'Transcription Termination',
        phaseTag: 'TERMINATION',
        complexOrEnzyme: 'Cleavage Complex / Termination Signals',
        summary: 'Polymerase encounters termination signals (poly-A cleavage + torpedo exonuclease in eukaryotes; hairpin/Rho in bacteria) and releases pre-mRNA.',
        molecularDetail: 'DNA helix re-anneals seamlessly behind the departing polymerase.',
        strandNotation: 'Pre-mRNA Released · DNA Duplex Restored',
        focusComponentId: 'double-helix',
      },
      {
        id: 'tx-5',
        stepNumber: 5,
        title: '5′ Capping & 3′ Polyadenylation',
        phaseTag: 'END PROCESSING',
        complexOrEnzyme: 'Capping Enzyme + Poly(A) Polymerase',
        summary: 'Eukaryotic transcripts gain a protective 5′ 7-methylguanosine cap and a 3′ poly-A tail enhancing stability and nuclear export.',
        molecularDetail: 'Both modifications act as quality-control signatures recognized by nuclear export receptors and ribosomes.',
        strandNotation: '5′-[m⁷G Cap]–[Exons/Introns]–[AAAAA]ₙ-3′',
        focusComponentId: 'phosphate',
      },
      {
        id: 'tx-6',
        stepNumber: 6,
        title: 'Spliceosome Splicing → Mature mRNA',
        phaseTag: 'SPLICING',
        complexOrEnzyme: 'Spliceosome (snRNPs U1–U6)',
        summary: 'The spliceosome removes non-coding introns as lariat loops and ligates exons into continuous mature mRNA.',
        molecularDetail: 'Selective retention or skipping of exons (alternative splicing) diversifies protein isoforms from one gene.',
        strandNotation: '5′-[Cap]–[Exon 1][Exon 2][Exon 3]–[Poly-A]-3′',
        focusComponentId: 'backbone',
      },
    ],
  },
  {
    id: 'translation',
    code: 'MOD-05',
    navLabel: 'Translation',
    title: 'Module 05 · Translation & Protein Synthesis',
    subtitle: 'Genetic code triplets, tRNA anticodon decoding, ribosome A/P/E mechanics, polypeptide assembly, and folding',
    usesThreeViewport: false,
    defaultComponentId: 'nucleotide',
    representationBanner:
      'Includes an interactive live standard 64-codon genetic code decoder synchronized with ribosome A, P, and E site translocation steps.',
    layers: {
      foundation: {
        headline: 'Decoding three-letter RNA codons into folded functional proteins',
        summary:
          'Ribosomes read mature mRNA three bases (one codon) at a time. Each tRNA molecule brings a matching amino acid and pairs its anticodon to the mRNA codon, linking amino acids into a growing polypeptide chain that folds into a 3D protein.',
        principles: [
          '64 possible RNA codons map to 20 standard amino acids plus 3 Stop signals (UAA, UAG, UGA).',
          'AUG serves as the primary start codon (encoding Methionine).',
          'The genetic code is redundant (multiple codons per amino acid) yet unambiguous (one codon specifies one amino acid).',
        ],
        keyTerms: [
          { term: 'Codon & Anticodon', definition: 'Complementary mRNA triplet (5′→3′) and tRNA pairing loop (3′→5′) that ensure amino acid accuracy.' },
          { term: 'Ribosome Sites (A, P, E)', definition: 'Aminoacyl (incoming charged tRNA), Peptidyl (growing chain), and Exit slots inside the ribosome.' },
        ],
      },
      advanced: {
        headline: 'Aminoacyl-tRNA charging, peptidyl transferase ribozyme, and wobble pairing',
        summary:
          'Accuracy rests on two sequential checkpoints: aminoacyl-tRNA synthetases match each amino acid to its cognate tRNAs, and the ribosome decoding center verifies Watson–Crick geometry at positions 1 and 2 of the codon while tolerating slight "wobble" at position 3.',
        mechanismSteps: [
          'Initiation: small subunit + Met-tRNAᵢ scan/bind the AUG start codon, then large subunit joins placing Met-tRNAᵢ in the P site.',
          'Elongation: EF-Tu/eEF1A delivers the next charged tRNA to the A site; 23S/28S rRNA catalyzes peptide bond formation (ribozyme activity).',
          'Translocation: EF-G/eEF2 shifts tRNAs from A→P and P→E while advancing the ribosome exactly 3 nucleotides.',
          'Termination: release factors recognize stop codons (UAA/UAG/UGA) in the A site, hydrolyzing the finished polypeptide.',
        ],
        molecularInteractions: [
          'Peptide bond catalysis is executed purely by ribosomal RNA (rRNA), proving the ribosome is a ribozyme.',
        ],
        biologicalSignificance:
          'Co-translational folding begins as the nascent chain emerges from the ribosomal exit tunnel, assisted by Hsp70/chaperonin proteins.',
      },
      research: {
        headline: 'Kinetic proofreading, ribosome profiling, and co-translational folding',
        summary:
          'Single-molecule FRET and cryo-EM reveal conformational dynamics during tRNA accommodation, where GTP hydrolysis by elongation factors imposes a kinetic proofreading step reducing missense errors to roughly 10⁻³–10⁻⁴ per codon.',
        experimentalEvidence: [
          'Nirenberg & Matthaei (1961) poly-U cell-free translation experiments decoded the very first codon (UUU → Phenylalanine).',
          'High-resolution crystal and cryo-EM structures of 70S/80S ribosomes established rRNA peptidyl-transferase catalysis.',
        ],
        molecularContext:
          'Polysomes (multiple ribosomes translating one mRNA simultaneously) and rare-codon translational pausing influence co-translational domain folding.',
        limitationsAndUncertainties: [
          'Standard nuclear genetic code shown; mitochondrial and select ciliate lineages exhibit minor documented codon reassignments.',
        ],
        citations: [
          {
            id: 'nm-1961',
            title: 'The Dependence of Cell-Free Protein Synthesis in E. coli Upon Naturally Occurring or Synthetic Polyribonucleotides',
            source: 'PNAS 47(10), 1588–1602',
            year: '1961',
            note: 'First experimental cracking of a genetic code triplet (UUU → Phe).',
          },
          {
            id: 'ncbi-alberts-tl',
            title: 'Molecular Biology of the Cell — From RNA to Protein',
            source: 'NCBI Bookshelf',
            note: 'Authoritative reference for A/P/E sites, wobble pairing, and protein folding.',
          },
        ],
      },
    },
    simulationSteps: [
      {
        id: 'tl-1',
        stepNumber: 1,
        title: 'tRNA Charging & Genetic Code Lookup',
        phaseTag: 'PREPARATION',
        complexOrEnzyme: 'Aminoacyl-tRNA Synthetases',
        summary: 'Twenty dedicated synthetases attach each specific amino acid to its matching tRNA molecule using ATP.',
        molecularDetail: 'This "second genetic code" relies on identity elements in the tRNA acceptor stem and anticodon loop.',
        strandNotation: 'tRNA + Amino Acid + ATP → Aminoacyl-tRNA',
        focusComponentId: 'nucleotide',
      },
      {
        id: 'tl-2',
        stepNumber: 2,
        title: 'Initiation at Start Codon (AUG)',
        phaseTag: 'INITIATION',
        complexOrEnzyme: 'Small & Large Ribosomal Subunits + Met-tRNAᵢ',
        summary: 'Small subunit locates the 5′ cap (or Shine–Dalgarno in bacteria), pairs initiator Met-tRNAᵢ to AUG, and recruits the large subunit.',
        molecularDetail: 'Sets the exact 3-nucleotide reading frame for all subsequent codons; Met-tRNAᵢ sits in the P site.',
        strandNotation: 'mRNA Codon AUG (5′→3′) :: Anticodon UAC (3′→5′)',
        focusComponentId: 'adenine',
      },
      {
        id: 'tl-3',
        stepNumber: 3,
        title: 'Codon–Anticodon Delivery (A Site)',
        phaseTag: 'DECODING',
        complexOrEnzyme: 'EF-1A / EF-Tu + Ribosome Decoding Center',
        summary: 'Next charged aminoacyl-tRNA enters the ribosomal A site, testing codon–anticodon base complementarity.',
        molecularDetail: '16S/18S rRNA nucleotides monitor minor-groove geometry of positions 1 and 2 to reject mismatched tRNAs.',
        strandNotation: 'P Site: Met | A Site: Next Aminoacyl-tRNA',
        focusComponentId: 'hydrogen-bonds',
      },
      {
        id: 'tl-4',
        stepNumber: 4,
        title: 'Peptide Bond Transfer & Translocation',
        phaseTag: 'ELONGATION',
        complexOrEnzyme: 'rRNA Peptidyl Transferase + EF-2/EF-G',
        summary: 'The rRNA active center transfers the growing chain onto the A-site amino acid, then the ribosome advances 3 nucleotides.',
        molecularDetail: 'Spent tRNA exits via the E site while the new peptidyl-tRNA shifts into the P site, freeing the A site.',
        strandNotation: 'Peptide Chain Elongated (+1 Amino Acid) · Shift +3 nt',
        focusComponentId: 'backbone',
      },
      {
        id: 'tl-5',
        stepNumber: 5,
        title: 'Stop Codon Termination',
        phaseTag: 'TERMINATION',
        complexOrEnzyme: 'Release Factors (RF / eRF1)',
        summary: 'When UAA, UAG, or UGA enters the A site, protein release factors trigger hydrolysis and release the polypeptide.',
        molecularDetail: 'Ribosome recycling factors dissociate subunits back into the cellular pool for the next translation round.',
        strandNotation: 'Stop Codon UGA → Polypeptide Liberated',
        focusComponentId: 'guanine',
      },
      {
        id: 'tl-6',
        stepNumber: 6,
        title: 'Polypeptide Folding Hierarchy',
        phaseTag: 'FOLDING',
        complexOrEnzyme: 'Primary → α/β Secondary → Tertiary Structure',
        summary: 'The linear amino acid chain folds spontaneously and with chaperone help into a functional three-dimensional conformation.',
        molecularDetail: 'Hydrophobic burial, hydrogen-bonded α-helices/β-sheets, and disulfide/electrostatic contacts stabilize native structure.',
        strandNotation: '1° Sequence → 2° Motif → 3° Fold → 4° Complex',
        focusComponentId: 'double-helix',
      },
    ],
  },
  {
    id: 'chromosomes',
    code: 'MOD-06',
    navLabel: 'Chromosome Architecture',
    title: 'Module 06 · Chromosome Architecture',
    subtitle: 'Progressive DNA packaging from 2 nm helix through nucleosome octamers, chromatin domains, and mitotic chromosomes',
    usesThreeViewport: false,
    defaultComponentId: 'phosphate',
    representationBanner:
      'Illustrates the multi-scale hierarchy from ~2 nm B-DNA to ~1,400 nm mitotic chromosomes. Explicitly distinguishes in vitro 30 nm models from current in vivo heterogeneous chromatin findings.',
    layers: {
      foundation: {
        headline: 'Packing two meters of human DNA inside a micrometer nucleus',
        summary:
          'Cells fold long linear DNA molecules thousands of times using positively charged histone proteins. DNA wraps around histone octamers to form nucleosomes ("beads on a string"), which compact further into chromatin fibers, loop domains, and condensed mitotic chromosomes.',
        principles: [
          'Nucleosomes wrap ~147 base pairs of DNA ~1.65 turns around an octamer of H2A, H2B, H3, and H4 histones.',
          'Euchromatin is loosely packed and gene-active; heterochromatin is densely compacted and generally silent.',
          'During mitosis, chromosomes condense tightly for faithful separation into daughter cells.',
        ],
        keyTerms: [
          { term: 'Nucleosome', definition: 'Fundamental repeating subunit of chromatin (~147 bp DNA + 8 core histones).' },
          { term: 'Euchromatin vs Heterochromatin', definition: 'Transcriptionally accessible open chromatin vs tightly compacted gene-poor or silenced chromatin.' },
        ],
      },
      advanced: {
        headline: 'Octamer stoichiometry, H1 linker, and cohesin loop extrusion',
        summary:
          'Positively charged lysine and arginine residues on core histones neutralize DNA’s negatively charged phosphate backbone, enabling ~11 nm beads-on-a-string assembly. Linker histone H1 seals entry/exit DNA, while condensin and cohesin complexes extrude large megabase chromatin loops.',
        mechanismSteps: [
          'Two H3–H4 dimers form a tetramer; two H2A–H2B dimers dock on either side to complete the core octamer.',
          'Linker DNA (~20–80 bp) connects adjacent nucleosomes into dynamic arrays.',
          'CTCF insulator sites halt cohesin loop extrusion, organizing interphase genomes into topologically associating domains (TADs).',
        ],
        molecularInteractions: [
          'Histone N-terminal tails extend outward from the nucleosome core, serving as chemical docking pads for epigenetic modifications.',
        ],
        biologicalSignificance:
          'Compaction balances dense physical storage with dynamic local accessibility so genes remain readable without tangling.',
      },
      research: {
        headline: 'Rethinking the textbook 30 nm fiber inside intact living nuclei',
        summary:
          'While isolated chromatin under low-salt conditions forms regular 30 nm solenoids or zig-zag fibers in vitro, recent cryo-electron tomography and super-resolution microscopy suggest intact nuclei organize chromatin primarily as disordered, dynamic ~5–24 nm "nucleosome clutches" and polymer melts.',
        experimentalEvidence: [
          'Luger et al. (1997) 2.8 Å crystal structure resolved atomic contacts of all 147 bp wrapped around the H2A/H2B/H3/H4 octamer.',
          'ChromEMT (Ou et al., Science 2017) and cryo-ET imaging visualized variable disordered chromatin chains in intact mammalian nuclei.',
        ],
        molecularContext:
          'Mitotic chromosome condensation relies heavily on condensin I/II ring-driven loop scaffolding rather than uniform 30 nm hierarchical coiling alone.',
        limitationsAndUncertainties: [
          'Exact higher-order folding transitions between interphase TADs and mitotic chromatids remain an active area of structural biophysics.',
        ],
        citations: [
          {
            id: 'luger-1997',
            title: 'Crystal structure of the nucleosome core particle at 2.8 Å resolution',
            source: 'Nature 389, 251–260',
            year: '1997',
            note: 'Atomic structure defining octamer stoichiometry and histone-DNA contacts.',
          },
          {
            id: 'ncbi-alberts-chrom',
            title: 'Molecular Biology of the Cell — Chromosomal DNA and Its Packaging',
            source: 'NCBI Bookshelf',
            note: 'Covers nucleosomes, euchromatin, heterochromatin, and mitotic condensation.',
          },
        ],
      },
    },
    simulationSteps: [
      {
        id: 'chr-1',
        stepNumber: 1,
        title: 'Naked Double Helix (~2 nm)',
        phaseTag: 'SCALE 1',
        complexOrEnzyme: 'Unbound B-DNA Polymer',
        summary: 'Extended B-DNA duplex measures ~2 nm wide; human diploid DNA spans ~2 meters if laid end-to-end.',
        molecularDetail: 'Requires ~10,000-fold linear compaction to fit inside a ~5–10 µm nucleus without knotting.',
        strandNotation: 'Diameter ≈ 2 nm · Extended Polymer',
        focusComponentId: 'double-helix',
      },
      {
        id: 'chr-2',
        stepNumber: 2,
        title: 'Nucleosome Core Particle (~11 nm)',
        phaseTag: 'SCALE 2',
        complexOrEnzyme: 'Histone Octamer (2× H2A, H2B, H3, H4)',
        summary: 'Approximately 147 base pairs wrap ~1.65 left-handed turns around a positively charged 8-histone core.',
        molecularDetail: 'Linker histone H1 binds entry/exit strands; flexible histone tails project outward for modification.',
        strandNotation: 'Diameter ≈ 10–11 nm ("Beads on a String")',
        focusComponentId: 'phosphate',
      },
      {
        id: 'chr-3',
        stepNumber: 3,
        title: 'Chromatin Fiber & Nucleosome Clutches',
        phaseTag: 'SCALE 3',
        complexOrEnzyme: 'Linker Histone H1 + Nucleosome Arrays',
        summary: 'Adjacent nucleosomes cluster dynamically; in vitro low-salt studies form ~30 nm fibers while living nuclei show flexible clutches.',
        molecularDetail: 'Euchromatin maintains spaced, accessible clutches; heterochromatin packs nucleosomes densely via HP1/methyl marks.',
        strandNotation: 'Dynamic 10–30 nm Chromatin Regime',
        focusComponentId: 'minor-groove',
      },
      {
        id: 'chr-4',
        stepNumber: 4,
        title: 'Loop Domains & TADs (~300 nm)',
        phaseTag: 'SCALE 4',
        complexOrEnzyme: 'Cohesin Rings + CTCF Anchors',
        summary: 'Ring-shaped cohesin complexes extrude chromatin into megabase topological domains insulated by CTCF boundaries.',
        molecularDetail: 'Loops bring distal enhancers near target promoters while shielding neighboring genes from crosstalk.',
        strandNotation: 'Loop Domains (Topologically Associating Domains)',
        focusComponentId: 'major-groove',
      },
      {
        id: 'chr-5',
        stepNumber: 5,
        title: 'Condensed Mitotic Chromosome (~1,400 nm)',
        phaseTag: 'SCALE 5',
        complexOrEnzyme: 'Condensin Scaffold + Sister Chromatids',
        summary: 'Before cell division, duplicated chromosomes condense into compact X-shaped sister chromatids joined at the centromere.',
        molecularDetail: 'Telomere caps safeguard linear ends while kinetochores assemble at centromeres for spindle segregation.',
        strandNotation: 'Mitotic Width ≈ 1,400 nm · Segregation Ready',
        focusComponentId: 'backbone',
      },
    ],
  },
  {
    id: 'mutations',
    code: 'MOD-07',
    navLabel: 'Genetic Mutations',
    title: 'Module 07 · Genetic Mutations',
    subtitle: 'Substitutions, insertions, deletions, silent/missense/nonsense/frameshift classification, and biological outcomes',
    usesThreeViewport: false,
    defaultComponentId: 'thymine',
    representationBanner:
      'Interactive sequence sandbox calculating exact DNA → mRNA → Amino Acid changes. Mutations are biologically diverse: many are neutral, some beneficial/adaptive, and some harmful depending on context.',
    layers: {
      foundation: {
        headline: 'Changes in DNA sequence and how reading frames interpret them',
        summary:
          'A genetic mutation is any change in a cell’s DNA sequence. Small changes include replacing one base (substitution), adding bases (insertion), or removing bases (deletion). Whether a mutation changes a protein depends on how it alters 3-letter codons.',
        principles: [
          'Silent mutations change a codon without changing the amino acid.',
          'Missense mutations swap one amino acid for another; nonsense mutations introduce an early Stop.',
          'Insertions or deletions not divisible by 3 shift the reading frame (frameshift), altering every downstream codon.',
        ],
        keyTerms: [
          { term: 'Frameshift Mutation', definition: 'Indel disrupting triplet grouping downstream of the mutation site.' },
          { term: 'Neutral Variation', definition: 'Sequence change with negligible effect on organismal fitness—accounting for much standing genetic diversity.' },
        ],
      },
      advanced: {
        headline: 'Diverse biological effects: neutral, adaptive, or pathogenic',
        summary:
          'Biological impact depends on codon degeneracy, amino acid chemical similarity (conservative vs non-conservative swaps), protein active-site proximity, non-coding splice disruption, and cellular environment—never automatically disease-causing.',
        mechanismSteps: [
          'Transitions (purine↔purine or pyrimidine↔pyrimidine) occur more often biochemically than transversions.',
          'Nonsense mutations near early exons often trigger nonsense-mediated mRNA decay (NMD), preventing truncated toxic fragments.',
          'Non-coding regulatory mutations in promoters or enhancers can adjust expression levels subtly without altering protein sequence.',
        ],
        molecularInteractions: [
          'Conservative missense changes (e.g., Leu↔Ile) often preserve hydrophobic packing inside protein cores.',
        ],
        biologicalSignificance:
          'Mutation provides the raw variation required for natural selection and evolutionary adaptation alongside rare loss- or gain-of-function disorders.',
      },
      research: {
        headline: 'Synonymous fitness effects, mutational signatures, and somatic mosaicism',
        summary:
          'Although synonymous ("silent") substitutions preserve amino acid sequence, large-scale yeast and human analyses show they can occasionally alter co-translational folding kinetics, mRNA secondary structure, or exonic splicing enhancers.',
        experimentalEvidence: [
          'Whole-genome tumor and germline sequencing extracts distinct single-base mutational signatures (e.g., spontaneous 5mC deamination clock vs UV CPD signatures).',
          'Deep mutational scanning (DMS) empirically maps neutral, beneficial, and deleterious fitness landscapes across thousands of single variants.',
        ],
        molecularContext:
          'Biological consequence is strictly context-dependent: classic variants like HbS confer malaria resistance in heterozygotes while causing sickle-cell pathology in homozygotes.',
        limitationsAndUncertainties: [
          'The sequence simulator models canonical coding translation only and does not predict splicing motifs, mRNA folding stability, or clinical pathogenicity.',
        ],
        citations: [
          {
            id: 'nhgri-glossary',
            title: 'NHGRI Talking Glossary — Mutation & Genetic Variation',
            source: 'NIH / NHGRI',
            url: 'https://www.genome.gov/genetics-glossary/Mutation',
            note: 'Distinguishes substitution, frameshift, germline vs somatic variants, and neutral vs deleterious effects.',
          },
          {
            id: 'nature-scitable-mut',
            title: 'Genetic Mutation & DNA Repair Overview',
            source: 'Nature Education (Scitable)',
            note: 'Explains molecular origins of spontaneous and induced mutations.',
          },
        ],
      },
    },
    simulationSteps: [],
  },
  {
    id: 'epigenetics',
    code: 'MOD-08',
    navLabel: 'Gene Regulation & Epigenetics',
    title: 'Module 08 · Gene Regulation & Epigenetics',
    subtitle: 'Transcription control, CpG methylation, histone acetylation/methylation, chromatin accessibility, and established vs simplified models',
    usesThreeViewport: false,
    defaultComponentId: 'cytosine',
    representationBanner:
      'Interactive chromatin accessibility explorer. Distinguishes well-established transcriptional and mitotic cellular memory mechanisms from simplified binary "histone code" analogies and ongoing debates.',
    layers: {
      foundation: {
        headline: 'How identical DNA produces specialized heart, brain, and skin cells',
        summary:
          'Nearly every cell in a multicellular organism shares the same DNA sequence, yet activates vastly different genes. Cells regulate expression through transcription factors, regulatory DNA elements (promoters/enhancers), DNA methylation, and chemical tags on histone proteins.',
        principles: [
          'Gene regulation controls where, when, and how strongly a gene is transcribed into RNA.',
          'Histone acetylation opens chromatin so transcription machinery can access DNA; DNA methylation at promoters typically correlates with reduced expression.',
          'Epigenetic states alter gene activity without changing the underlying A/T/G/C base sequence.',
        ],
        keyTerms: [
          { term: 'DNA Methylation', definition: 'Enzymatic attachment of a methyl group to cytosine (5mC), commonly at CpG sites.' },
          { term: 'Histone Acetylation', definition: 'Adding acetyl groups to lysine tails on histones, neutralizing positive charge and loosening chromatin.' },
        ],
      },
      advanced: {
        headline: 'Writers, erasers, readers, and combinatorial chromatin context',
        summary:
          'Chromatin-modifying enzymes act as "writers" (HATs, DNMTs, HMTs), "erasers" (HDACs, TETs, KDMs), and "readers" (bromodomains, chromodomains) that recruit ATP-dependent chromatin remodelers (such as SWI/SNF) to slide or evict nucleosomes.',
        mechanismSteps: [
          'Acetylating H3K27 or H3K9 removes lysine’s +1 charge, weakening electrostatic grip on negative DNA phosphates.',
          'Histone methylation is position-specific: H3K4me3 marks active promoters, whereas H3K27me3 (Polycomb) and H3K9me3 mark repressed domains.',
          'Maintenance methyltransferase DNMT1 copies symmetric CpG methylation onto newly synthesized daughter strands after DNA replication.',
        ],
        molecularInteractions: [
          'Enhancers loop across kilobases via Mediator/cohesin complexes to boost promoter Pol II recruitment.',
        ],
        biologicalSignificance:
          'Maintains stable cell identity (cellular memory) across mitotic cell divisions during development and tissue homeostasis.',
      },
      research: {
        headline: 'Distinguishing established findings from oversimplified epigenetic myths',
        summary:
          'While mitotic maintenance of lineage-specific chromatin states is firmly established, two nuances matter deeply in current research: (1) marks operate as dynamic probabilistic networks rather than a rigid deterministic "on/off histone code," and (2) extensive germline and early embryonic erasure sharply limits transgenerational epigenetic inheritance in mammals compared with plants or C. elegans.',
        experimentalEvidence: [
          'ChIP-seq, ATAC-seq, and single-cell multi-omics track chromatin accessibility alongside nascent transcription across differentiation.',
          'Knockout studies of DNMT, TET, and PRC2 complexes confirm essential developmental roles in mammalian lineage commitment.',
        ],
        molecularContext:
          'It remains actively studied whether certain chromatin marks drive transcriptional state changes directly or reinforce decisions initially made by sequence-specific transcription factors.',
        limitationsAndUncertainties: [
          'Interactive promoter toggle illustrates well-characterized promoter correlations (H3K27ac/H3K4me3 vs CpG 5mC/H3K27me3) and simplifies bivalent poised states and enhancer-body methylation nuances.',
        ],
        citations: [
          {
            id: 'nih-epigenomics',
            title: 'Epigenomics Fact Sheet',
            source: 'NIH / NHGRI',
            url: 'https://www.genome.gov/about-genomics/fact-sheets/Epigenomics',
            note: 'Authoritative scientific overview of DNA methylation, histone marks, and cellular specialization.',
          },
          {
            id: 'ncbi-alberts-reg',
            title: 'Molecular Biology of the Cell — Control of Gene Expression',
            source: 'NCBI Bookshelf',
            note: 'Covers cis-regulatory enhancers, chromatin remodeling, and transcriptional memory.',
          },
        ],
      },
    },
    simulationSteps: [
      {
        id: 'epi-1',
        stepNumber: 1,
        title: 'Closed Repressed Chromatin',
        phaseTag: 'SILENCED STATE',
        complexOrEnzyme: 'DNMT + HDAC + PRC2 (H3K27me3)',
        summary: 'CpG promoter methylation and compacted deacetylated nucleosomes occlude transcription factor binding sites.',
        molecularDetail: 'Positive unmodified lysine tails hug negative DNA phosphates tightly, blocking Pol II access.',
        strandNotation: 'Promoter State: Condensed · Minimal Pol II',
        focusComponentId: 'cytosine',
      },
      {
        id: 'epi-2',
        stepNumber: 2,
        title: 'Pioneer Factor & HAT Recruitment',
        phaseTag: 'REMODELING',
        complexOrEnzyme: 'Histone Acetyltransferases (HATs) + SWI/SNF',
        summary: 'Pioneer transcription factors engage accessible edge motifs and recruit HATs plus ATP-dependent chromatin remodelers.',
        molecularDetail: 'Acetylation of H3K27ac neutralizes lysine positive charge while remodelers slide nucleosomes off the core promoter.',
        strandNotation: 'Nucleosome Sliding · H3K27ac Deposited',
        focusComponentId: 'major-groove',
      },
      {
        id: 'epi-3',
        stepNumber: 3,
        title: 'Open Promoter & Enhancer Looping',
        phaseTag: 'ACTIVE TRANSCRIPTION',
        complexOrEnzyme: 'H3K4me3 + Mediator + Cohesin + Pol II',
        summary: 'Unmethylated CpG island, H3K4me3 mark, and looped active enhancer sustain robust RNA Polymerase II transcription.',
        molecularDetail: 'Reader proteins with bromodomains dock on acetylated tails to stabilize ongoing transcriptional bursts.',
        strandNotation: 'Promoter Open · Active RNA Synthesis',
        focusComponentId: 'backbone',
      },
    ],
  },
  {
    id: 'library',
    code: 'MOD-09',
    navLabel: 'Research Library',
    title: 'Module 09 · Scientific Research Library',
    subtitle: 'Verified molecular biology glossary, landmark experiments, authoritative references, and simulation limitations',
    usesThreeViewport: false,
    defaultComponentId: 'double-helix',
    representationBanner:
      'Every citation and landmark paper listed in HELIX corresponds to verified historical and public scientific literature—no citations or metrics are fabricated.',
    layers: {
      foundation: {
        headline: 'Verified terminology and foundational reference resources',
        summary:
          'Provides clear definitions across structure, replication, gene expression, chromatin, and variation, anchored to publicly accessible genetics education portals.',
        principles: [
          'Browse terms alphabetically or filter by molecular discipline.',
          'Follow direct cross-links from glossary entries back into interactive laboratory modules.',
        ],
        keyTerms: [
          { term: 'Primary Literature', definition: 'Original peer-reviewed experimental studies reporting primary measurements and evidence.' },
        ],
      },
      advanced: {
        headline: 'How experimental evidence built modern molecular models',
        summary:
          'Connects abstract textbook diagrams to the actual X-ray diffraction films, isotopic density gradients, cell-free extracts, and crystallographic maps that demonstrated them.',
        mechanismSteps: [
          'Each landmark discovery card states the exact method, verified publication, and scope/limitations.',
        ],
        molecularInteractions: [
          'Integrates biochemistry, diffraction physics, and genetics across seven decades of verification.',
        ],
        biologicalSignificance:
          'Cultivates scientific literacy by showing how models are earned through experiment rather than accepted as dogma.',
      },
      research: {
        headline: 'Transparent epistemic scope and model boundaries',
        summary:
          'Documents explicitly what HELIX visualizes schematically versus what requires dedicated atomic molecular dynamics, quantum chemistry, or wet-lab validation.',
        experimentalEvidence: [
          'Verifiable primary references: Watson & Crick (1953), Franklin & Gosling (1953), Meselson & Stahl (1958), Nirenberg & Matthaei (1961), Luger et al. (1997).',
        ],
        molecularContext:
          'Further reading routes exclusively to authoritative public portals: NCBI Bookshelf, NIH/NHGRI, Nature Education Scitable, and RCSB Protein Data Bank.',
        limitationsAndUncertainties: [
          'Educational simulations simplify crowded cellular viscosity, water solvation shells, counterion screening, and stochastic kinetics.',
        ],
        citations: [
          {
            id: 'ncbi-alberts',
            title: 'Molecular Biology of the Cell (4th/6th ed.)',
            source: 'NCBI Bookshelf',
            url: 'https://www.ncbi.nlm.nih.gov/books/NBK21054/',
            note: 'Open-access foundational molecular cell biology reference.',
          },
          {
            id: 'rcsb-bdna',
            title: 'RCSB Protein Data Bank — Educational Portal',
            source: 'RCSB PDB',
            url: 'https://pdb101.rcsb.org/',
            note: 'Verified atomic structures for DNA, polymerases, ribosomes, and nucleosomes.',
          },
        ],
      },
    },
    simulationSteps: [],
  },
];

export const getModuleById = (id: ModuleId) =>
  HELIX_MODULES.find((m) => m.id === id) ?? HELIX_MODULES[0];
