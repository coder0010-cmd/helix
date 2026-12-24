import type { AuthoritySource, GlossaryEntry, LandmarkDiscovery } from '../types/helix';

export const LANDMARK_DISCOVERIES: LandmarkDiscovery[] = [
  {
    id: 'disc-1953-helix',
    year: '1953',
    title: 'Double-Helix Architecture & Fiber X-Ray Diffraction',
    investigators: 'J. D. Watson, F. H. C. Crick; R. E. Franklin, R. G. Gosling',
    publication: 'Nature, Vol. 171, pp. 737–738 & 740–741 (1953)',
    experimentalMethod:
      'X-ray fiber diffraction of hydrated sodium deoxyribonucleate ("Photo 51", B-form) integrated with Chargaff base-ratio equivalence and stereochemical model building.',
    scientificSignificance:
      'Established two antiparallel sugar-phosphate exterior strands paired internally via A–T and G–C complementarity, explaining how sequence could copy accurately.',
    limitationsNote:
      'Fiber diffraction yields averaged helical dimensions (~3.4 nm pitch, ~0.34 nm rise) rather than atomic single-crystal positions of individual base steps.',
  },
  {
    id: 'disc-1958-meselson',
    year: '1958',
    title: 'Semiconservative DNA Replication',
    investigators: 'M. Meselson & F. W. Stahl',
    publication: 'PNAS, Vol. 44(7), pp. 671–682 (1958)',
    experimentalMethod:
      'Equilibrium CsCl density-gradient ultracentrifugation tracking ¹⁵N-labeled parental E. coli DNA shifted into ¹⁴N medium over successive generations.',
    scientificSignificance:
      'Distinguished semiconservative replication cleanly from conservative and dispersive hypotheses by observing hybrid ¹⁵N/¹⁴N duplex bands in generation 1.',
    limitationsNote:
      'Demonstrated strand segregation logic globally; enzymatic replisome components (helicase, primase, Okazaki fragments) were resolved in later biochemical work.',
  },
  {
    id: 'disc-1961-nirenberg',
    year: '1961',
    title: 'Deciphering the First Triplet Codon (UUU → Phe)',
    investigators: 'M. W. Nirenberg & J. H. Matthaei',
    publication: 'PNAS, Vol. 47(10), pp. 1588–1602 (1961)',
    experimentalMethod:
      'Cell-free E. coli translation extract supplemented with synthetic polyuridylic acid (poly-U) RNA and radiolabeled amino acids.',
    scientificSignificance:
      'Proved synthetic RNA directs specific polypeptide synthesis (polyphenylalanine from poly-U), initiating complete elucidation of the 64-codon genetic code.',
    limitationsNote:
      'Subsequent triplet-binding and repeating-copolymer assays by Nirenberg, Leder, and Khorana were required to assign all remaining codons and orientation.',
  },
  {
    id: 'disc-1997-nucleosome',
    year: '1997',
    title: 'Atomic Structure of the Nucleosome Core Particle',
    investigators: 'K. Luger, A. W. Mäder, R. K. Richmond, D. F. Sargent & T. J. Richmond',
    publication: 'Nature, Vol. 389, pp. 251–260 (1997)',
    experimentalMethod:
      'X-ray crystallography at 2.8 Å resolution of recombinant histones H2A, H2B, H3, and H4 reconstituted with a 146 bp palindromic DNA fragment.',
    scientificSignificance:
      'Resolved exact hydrogen bonds and electrostatic minor-groove arginine anchors wrapping ~1.65 superhelical turns of DNA around the octamer core.',
    limitationsNote:
      'Crystallized core particles use defined positioning sequences and lack full physiological H1 linkers and dynamic nuclear remodeling complexes.',
  },
];

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'Antiparallel Polarity',
    category: 'Structure',
    definition: 'Opposite 5′→3′ chemical orientation of the two complementary DNA strands in a duplex.',
    relatedModule: 'architecture',
  },
  {
    term: 'B-DNA',
    category: 'Structure',
    definition: 'Predominant right-handed physiological conformation of double-stranded DNA (~2.0 nm diameter, ~3.4 nm pitch, ~10.5 bp/turn in solution).',
    relatedModule: 'architecture',
  },
  {
    term: 'Base Pair (A–T / G–C)',
    category: 'Structure',
    definition: 'Hydrogen-bonded purine–pyrimidine pairing across strands: Adenine with Thymine (2 H-bonds), Guanine with Cytosine (3 H-bonds).',
    relatedModule: 'explorer',
  },
  {
    term: '2′-Deoxyribose',
    category: 'Structure',
    definition: 'Five-carbon pentose sugar in DNA bearing a hydrogen (−H) rather than a hydroxyl (−OH) at the 2′ carbon.',
    relatedModule: 'explorer',
  },
  {
    term: 'Major & Minor Grooves',
    category: 'Structure',
    definition: 'Unequal ~2.2 nm and ~1.2 nm exterior helical channels produced by asymmetric glycosidic bond angles.',
    relatedModule: 'architecture',
  },
  {
    term: 'Phosphodiester Bond',
    category: 'Structure',
    definition: 'Covalent linkage connecting the 3′ carbon of one sugar to the 5′ carbon of the next via a phosphate bridge.',
    relatedModule: 'explorer',
  },
  {
    term: 'DNA Helicase',
    category: 'Replication',
    definition: 'ATP-hydrolyzing motor protein complex that separates double-stranded DNA into single-stranded templates at the replication fork.',
    relatedModule: 'replication',
  },
  {
    term: 'DNA Ligase',
    category: 'Replication',
    definition: 'Enzyme sealing single-strand nicks in the sugar-phosphate backbone after primer replacement on Okazaki fragments.',
    relatedModule: 'replication',
  },
  {
    term: 'Okazaki Fragments',
    category: 'Replication',
    definition: 'Short discontinuous DNA segments synthesized 5′→3′ on the lagging strand and later joined into a continuous strand.',
    relatedModule: 'replication',
  },
  {
    term: 'Semiconservative Replication',
    category: 'Replication',
    definition: 'Replication mechanism producing daughter duplexes composed of one parental strand and one newly synthesized strand.',
    relatedModule: 'replication',
  },
  {
    term: 'Promoter',
    category: 'Gene Expression',
    definition: 'Cis-regulatory DNA region near a transcription start site that recruits transcription factors and RNA polymerase.',
    relatedModule: 'transcription',
  },
  {
    term: 'Introns & Exons',
    category: 'Gene Expression',
    definition: 'Intervening sequences excised during pre-mRNA splicing (introns) vs coding/untranslated segments joined into mature mRNA (exons).',
    relatedModule: 'transcription',
  },
  {
    term: 'Codon & Anticodon',
    category: 'Gene Expression',
    definition: 'Three-nucleotide mRNA triplet specifying an amino acid or stop signal paired by base complementarity with a tRNA anticodon.',
    relatedModule: 'translation',
  },
  {
    term: 'Ribosome',
    category: 'Gene Expression',
    definition: 'Large ribonucleoprotein complex whose rRNA active center catalyzes peptide bond formation during mRNA translation.',
    relatedModule: 'translation',
  },
  {
    term: 'Nucleosome',
    category: 'Chromatin & Epigenetics',
    definition: 'Core chromatin unit containing ~147 bp of DNA wrapped around an octamer of two each of histones H2A, H2B, H3, and H4.',
    relatedModule: 'chromosomes',
  },
  {
    term: 'Euchromatin vs Heterochromatin',
    category: 'Chromatin & Epigenetics',
    definition: 'Less condensed transcriptionally accessible chromatin vs densely packed, largely transcriptionally repressed chromatin.',
    relatedModule: 'chromosomes',
  },
  {
    term: 'DNA Methylation (5mC)',
    category: 'Chromatin & Epigenetics',
    definition: 'Addition of a methyl group to the C5 position of cytosine (predominantly at CpG dinucleotides) without changing base sequence.',
    relatedModule: 'epigenetics',
  },
  {
    term: 'Histone Acetylation',
    category: 'Chromatin & Epigenetics',
    definition: 'Addition of acetyl groups to lysine residues on histone tails, weakening DNA affinity and favoring open chromatin.',
    relatedModule: 'epigenetics',
  },
  {
    term: 'Missense & Nonsense Mutations',
    category: 'Variation',
    definition: 'Single-base substitutions changing one encoded amino acid (missense) or introducing a premature stop codon (nonsense).',
    relatedModule: 'mutations',
  },
  {
    term: 'Frameshift Mutation',
    category: 'Variation',
    definition: 'Insertion or deletion (not a multiple of 3) shifting downstream codon reading frames.',
    relatedModule: 'mutations',
  },
];

export const AUTHORITY_SOURCES: AuthoritySource[] = [
  {
    id: 'src-ncbi-alberts',
    organization: 'NCBI Bookshelf (NIH)',
    resourceTitle: 'Molecular Biology of the Cell — Alberts et al.',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK21054/',
    scope: 'Comprehensive peer-reviewed textbook coverage of DNA chemistry, replication, transcription, translation, and chromatin.',
  },
  {
    id: 'src-nhgri',
    organization: 'National Human Genome Research Institute (NIH)',
    resourceTitle: 'Talking Glossary of Genomic and Genetic Terms & Fact Sheets',
    url: 'https://www.genome.gov/genetics-glossary',
    scope: 'Standardized terminology covering nucleotides, mutations, epigenomics, and chromosome organization.',
  },
  {
    id: 'src-nature-scitable',
    organization: 'Nature Education',
    resourceTitle: 'Scitable — Genetics & Molecular Biology Topic Room',
    url: 'https://www.nature.com/scitable',
    scope: 'Curated articles detailing historical discoveries, gene regulation, and DNA structure.',
  },
  {
    id: 'src-rcsb-pdb',
    organization: 'RCSB Protein Data Bank',
    resourceTitle: 'PDB-101: Molecule of the Month (DNA, Nucleosome, Ribosome, Polymerases)',
    url: 'https://pdb101.rcsb.org/',
    scope: 'Experimental atomic structures resolved via X-ray crystallography, cryo-EM, and NMR.',
  },
];

export const SIMULATION_SCOPE_LIMITATIONS: string[] = [
  'HELIX renders canonical geometric schematics of B-DNA (~2.0 nm diameter, ~3.4 nm pitch, ~10.5 bp/turn) and simplified 2D enzymatic pathways designed for scientific clarity.',
  'The 3D viewport does NOT run classical force-field molecular dynamics (MD), quantum DFT calculations, solvent-box electrostatics, or real-time thermal fluctuation trajectories.',
  'Mutation translation evaluates standard nuclear coding rules only; real organismal phenotypes depend further on splicing enhancers, protein folding energetics, genetic background, and environment.',
  'Chromatin and epigenetic toggles illustrate consensus promoter/nucleosome accessibility relationships and do not capture locus-specific enhancer redundancy or cell-type heterogeneity.',
];
