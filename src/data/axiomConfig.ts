import type { AxiomProjectKnowledge } from '../components/AxiomCopilot';

export const HELIX_AXIOM_KNOWLEDGE: AxiomProjectKnowledge = {
  projectId: 'helix',
  projectName: 'HELIX Molecular Intelligence Lab',
  accentHex: '#9bcbb0',
  panelBg: 'rgba(8, 26, 22, 0.97)',
  bottomOffsetPx: 64,
  welcomeMessage:
    'Welcome! Main **AXIOM** hoon — **HELIX** (**Built by Abhishek · Idea by Ved**) ka molecular biology guide.\n\nMujhse **B-DNA structure**, **A–T / G–C pairing**, **Replication**, **Transcription & Splicing**, **64-codon Translation**, **Mutations**, ya **Epigenetics** ke baare me pooch sakte ho!',
  suggestedPrompts: [
    'Why do A–T have 2 H-bonds and G–C have 3?',
    'Explain DNA Replication (leading vs lagging)',
    'Difference between Silent, Missense & Nonsense mutations',
    'Who built HELIX?',
  ],
  contextDossier: JSON.stringify({
    project: 'HELIX — Advanced Molecular Intelligence Lab',
    credits: 'Created & Engineered by Abhishek; Concept & Idea by Ved.',
    geometry: 'Canonical B-DNA right-handed double helix: ~2.0 nm diameter, ~3.4 nm pitch per turn (~10.5 bp/turn), asymmetric Major Groove (~2.2 nm) and Minor Groove (~1.2 nm). Antiparallel 5\'->3\' and 3\'->5\' sugar-phosphate backbones (deoxyribose + phosphate).',
    basePairing: 'Complementary Watson-Crick pairing: Adenine (purine) = Thymine (pyrimidine) via 2 hydrogen bonds; Guanine (purine) ≡ Cytosine (pyrimidine) via 3 hydrogen bonds.',
    modules: [
      'Overview & DNA Architecture (3D interactive model)',
      'Molecular Explorer (13 structures: A, T, G, C, deoxyribose, phosphate, nucleoside, nucleotide, H-bonds)',
      'DNA Replication (Helicase unwinding, Primase RNA primers, DNA Polymerase III, leading strand continuous, lagging strand Okazaki fragments, DNA Ligase, proofreading, semiconservative)',
      'Transcription (RNA Polymerase, promoter, template vs coding strand, pre-mRNA splicing introns/exons, mature mRNA)',
      'Translation (64-codon genetic code table, codons/anticodons, ribosome, tRNA, amino acids, polypeptide folding)',
      'Chromosome Architecture (DNA -> histones -> nucleosomes -> chromatin -> euchromatin/heterochromatin -> chromosome)',
      'Genetic Mutations (Substitution: Silent, Missense, Nonsense; Indels: Frameshift; neutral/adaptive/harmful nuance)',
      'Gene Regulation & Epigenetics (DNA methylation, histone acetylation/modification, chromatin accessibility)',
      'Research Library (verified literature references & scientific scope disclosures)',
    ],
    layers: 'Three-layer educational system: Foundation, Advanced, and Research.',
    scope: 'Canonical educational schematic & textbook sequences — does NOT run force-field molecular dynamics or clinical pathogenicity predictions.',
  }),
  faqs: [
    {
      keywords: ['a-t', 'g-c', 'hydrogen', 'bond', 'adenine', 'thymine', 'guanine', 'cytosine', 'pair'],
      answer:
        '**Watson–Crick Base Pairing:**\n• **A–T (Adenine–Thymine):** Purine + Pyrimidine linked by **2 hydrogen bonds**.\n• **G–C (Guanine–Cytosine):** Purine + Pyrimidine linked by **3 hydrogen bonds** (making GC-rich regions thermally slightly more stable!).\n\nPairing a double-ring purine with a single-ring pyrimidine keeps the B-DNA diameter constant at **~2.0 nm**.',
    },
    {
      keywords: ['replication', 'helicase', 'okazaki', 'leading', 'lagging', 'ligase', 'polymerase'],
      answer:
        '**Semiconservative DNA Replication:**\n• **Helicase** unwinds the double helix at the replication fork.\n• **Primase** lays down short RNA primers.\n• **DNA Polymerase** builds ONLY in the `5′ → 3′` direction: continuous on the **leading strand**, discontinuous **Okazaki fragments** on the **lagging strand**.\n• **DNA Ligase** seals the sugar-phosphate nicks!',
    },
    {
      keywords: ['mutation', 'silent', 'missense', 'nonsense', 'frameshift', 'indel'],
      answer:
        '**Genetic Mutation Types (live simulator in Module 07):**\n• **Silent:** Base changes, same amino acid (redundant genetic code).\n• **Missense:** Codes for a different amino acid.\n• **Nonsense:** Creates an early **STOP** codon (UAA/UAG/UGA).\n• **Frameshift (Indel):** Insertion/deletion not divisible by 3 shifts the entire reading frame!\n\nNote: Not all mutations cause disease — many are neutral or even beneficial.',
    },
    {
      keywords: ['who', 'ved', 'abhishek', 'built', 'creator', 'idea'],
      answer:
        '**HELIX — Advanced Molecular Intelligence Lab** was **Created & Engineered by Abhishek**, and the **original Concept & Idea was by Ved**.',
    },
  ],
};
