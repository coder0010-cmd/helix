/**
 * Standard Nuclear Genetic Code & Mutation Analysis Engine
 * -------------------------------------------------------
 * Pure deterministic translation and mutation classifier used by
 * Module 05 (Translation) and Module 07 (Genetic Mutations).
 */

export const RNA_CODON_TABLE: Record<string, { code3: string; code1: string; name: string; class: string }> = {
  UUU: { code3: 'Phe', code1: 'F', name: 'Phenylalanine', class: 'Nonpolar' },
  UUC: { code3: 'Phe', code1: 'F', name: 'Phenylalanine', class: 'Nonpolar' },
  UUA: { code3: 'Leu', code1: 'L', name: 'Leucine', class: 'Nonpolar' },
  UUG: { code3: 'Leu', code1: 'L', name: 'Leucine', class: 'Nonpolar' },
  CUU: { code3: 'Leu', code1: 'L', name: 'Leucine', class: 'Nonpolar' },
  CUC: { code3: 'Leu', code1: 'L', name: 'Leucine', class: 'Nonpolar' },
  CUA: { code3: 'Leu', code1: 'L', name: 'Leucine', class: 'Nonpolar' },
  CUG: { code3: 'Leu', code1: 'L', name: 'Leucine', class: 'Nonpolar' },
  AUU: { code3: 'Ile', code1: 'I', name: 'Isoleucine', class: 'Nonpolar' },
  AUC: { code3: 'Ile', code1: 'I', name: 'Isoleucine', class: 'Nonpolar' },
  AUA: { code3: 'Ile', code1: 'I', name: 'Isoleucine', class: 'Nonpolar' },
  AUG: { code3: 'Met', code1: 'M', name: 'Methionine (Start)', class: 'Nonpolar' },
  GUU: { code3: 'Val', code1: 'V', name: 'Valine', class: 'Nonpolar' },
  GUC: { code3: 'Val', code1: 'V', name: 'Valine', class: 'Nonpolar' },
  GUA: { code3: 'Val', code1: 'V', name: 'Valine', class: 'Nonpolar' },
  GUG: { code3: 'Val', code1: 'V', name: 'Valine', class: 'Nonpolar' },
  UCU: { code3: 'Ser', code1: 'S', name: 'Serine', class: 'Polar' },
  UCC: { code3: 'Ser', code1: 'S', name: 'Serine', class: 'Polar' },
  UCA: { code3: 'Ser', code1: 'S', name: 'Serine', class: 'Polar' },
  UCG: { code3: 'Ser', code1: 'S', name: 'Serine', class: 'Polar' },
  CCU: { code3: 'Pro', code1: 'P', name: 'Proline', class: 'Nonpolar' },
  CCC: { code3: 'Pro', code1: 'P', name: 'Proline', class: 'Nonpolar' },
  CCA: { code3: 'Pro', code1: 'P', name: 'Proline', class: 'Nonpolar' },
  CCG: { code3: 'Pro', code1: 'P', name: 'Proline', class: 'Nonpolar' },
  ACU: { code3: 'Thr', code1: 'T', name: 'Threonine', class: 'Polar' },
  ACC: { code3: 'Thr', code1: 'T', name: 'Threonine', class: 'Polar' },
  ACA: { code3: 'Thr', code1: 'T', name: 'Threonine', class: 'Polar' },
  ACG: { code3: 'Thr', code1: 'T', name: 'Threonine', class: 'Polar' },
  GCU: { code3: 'Ala', code1: 'A', name: 'Alanine', class: 'Nonpolar' },
  GCC: { code3: 'Ala', code1: 'A', name: 'Alanine', class: 'Nonpolar' },
  GCA: { code3: 'Ala', code1: 'A', name: 'Alanine', class: 'Nonpolar' },
  GCG: { code3: 'Ala', code1: 'A', name: 'Alanine', class: 'Nonpolar' },
  UAU: { code3: 'Tyr', code1: 'Y', name: 'Tyrosine', class: 'Polar' },
  UAC: { code3: 'Tyr', code1: 'Y', name: 'Tyrosine', class: 'Polar' },
  UAA: { code3: 'STOP', code1: '*', name: 'Stop (Ochre)', class: 'Stop' },
  UAG: { code3: 'STOP', code1: '*', name: 'Stop (Amber)', class: 'Stop' },
  CAU: { code3: 'His', code1: 'H', name: 'Histidine', class: 'Basic (+)' },
  CAC: { code3: 'His', code1: 'H', name: 'Histidine', class: 'Basic (+)' },
  CAA: { code3: 'Gln', code1: 'Q', name: 'Glutamine', class: 'Polar' },
  CAG: { code3: 'Gln', code1: 'Q', name: 'Glutamine', class: 'Polar' },
  AAU: { code3: 'Asn', code1: 'N', name: 'Asparagine', class: 'Polar' },
  AAC: { code3: 'Asn', code1: 'N', name: 'Asparagine', class: 'Polar' },
  AAA: { code3: 'Lys', code1: 'K', name: 'Lysine', class: 'Basic (+)' },
  AAG: { code3: 'Lys', code1: 'K', name: 'Lysine', class: 'Basic (+)' },
  GAU: { code3: 'Asp', code1: 'D', name: 'Aspartate', class: 'Acidic (−)' },
  GAC: { code3: 'Asp', code1: 'D', name: 'Aspartate', class: 'Acidic (−)' },
  GAA: { code3: 'Glu', code1: 'E', name: 'Glutamate', class: 'Acidic (−)' },
  GAG: { code3: 'Glu', code1: 'E', name: 'Glutamate', class: 'Acidic (−)' },
  UGU: { code3: 'Cys', code1: 'C', name: 'Cysteine', class: 'Polar' },
  UGC: { code3: 'Cys', code1: 'C', name: 'Cysteine', class: 'Polar' },
  UGA: { code3: 'STOP', code1: '*', name: 'Stop (Opal)', class: 'Stop' },
  UGG: { code3: 'Trp', code1: 'W', name: 'Tryptophan', class: 'Nonpolar' },
  CGU: { code3: 'Arg', code1: 'R', name: 'Arginine', class: 'Basic (+)' },
  CGC: { code3: 'Arg', code1: 'R', name: 'Arginine', class: 'Basic (+)' },
  CGA: { code3: 'Arg', code1: 'R', name: 'Arginine', class: 'Basic (+)' },
  CGG: { code3: 'Arg', code1: 'R', name: 'Arginine', class: 'Basic (+)' },
  AGU: { code3: 'Ser', code1: 'S', name: 'Serine', class: 'Polar' },
  AGC: { code3: 'Ser', code1: 'S', name: 'Serine', class: 'Polar' },
  AGA: { code3: 'Arg', code1: 'R', name: 'Arginine', class: 'Basic (+)' },
  AGG: { code3: 'Arg', code1: 'R', name: 'Arginine', class: 'Basic (+)' },
  GGU: { code3: 'Gly', code1: 'G', name: 'Glycine', class: 'Nonpolar' },
  GGC: { code3: 'Gly', code1: 'G', name: 'Glycine', class: 'Nonpolar' },
  GGA: { code3: 'Gly', code1: 'G', name: 'Glycine', class: 'Nonpolar' },
  GGG: { code3: 'Gly', code1: 'G', name: 'Glycine', class: 'Nonpolar' },
};

export function codingDnaToMrna(codingDna: string): string {
  return codingDna.toUpperCase().replace(/[^ATGC]/g, '').replace(/T/g, 'U');
}

export function dnaComplement(dna: string): string {
  const map: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' };
  return dna
    .toUpperCase()
    .split('')
    .map((b) => map[b] ?? '')
    .join('');
}

export function mrnaToAnticodon(codon: string): string {
  const map: Record<string, string> = { A: 'U', U: 'A', G: 'C', C: 'G' };
  // Standard antiparallel 3'->5' pairing written 5'->3' by reversing
  return codon
    .toUpperCase()
    .split('')
    .reverse()
    .map((b) => map[b] ?? '')
    .join('');
}

export interface TranslatedCodonItem {
  codonIndex: number;
  dnaTriplet: string;
  mrnaCodon: string;
  anticodon5to3: string;
  aminoAcid3: string;
  aminoAcidName: string;
  chemicalClass: string;
  isStop: boolean;
}

export function translateCodingDna(codingDna: string): TranslatedCodonItem[] {
  const cleanDna = codingDna.toUpperCase().replace(/[^ATGC]/g, '');
  const results: TranslatedCodonItem[] = [];

  for (let i = 0; i + 2 < cleanDna.length; i += 3) {
    const dnaTriplet = cleanDna.slice(i, i + 3);
    const mrnaCodon = codingDnaToMrna(dnaTriplet);
    const entry = RNA_CODON_TABLE[mrnaCodon];
    if (!entry) continue;
    results.push({
      codonIndex: i / 3,
      dnaTriplet,
      mrnaCodon,
      anticodon5to3: mrnaToAnticodon(mrnaCodon),
      aminoAcid3: entry.code3,
      aminoAcidName: entry.name,
      chemicalClass: entry.class,
      isStop: entry.code3 === 'STOP',
    });
    if (entry.code3 === 'STOP') break;
  }

  return results;
}

export type MutationOperation = 'substitution' | 'insertion' | 'deletion';

export interface MutationAnalysis {
  mutatedCodingDna: string;
  classification:
    | 'No Change (Wild-Type)'
    | 'Silent (Synonymous) Substitution'
    | 'Missense Substitution'
    | 'Nonsense Substitution (Premature Stop)'
    | 'Read-Through Stop Loss'
    | 'Frameshift Insertion'
    | 'Frameshift Deletion';
  biologicalContext: string;
  originalProtein: TranslatedCodonItem[];
  mutatedProtein: TranslatedCodonItem[];
}

export function analyzeMutation(
  referenceCodingDna: string,
  operation: MutationOperation,
  positionIndex: number,
  newBase: 'A' | 'T' | 'G' | 'C',
): MutationAnalysis {
  const cleanRef = referenceCodingDna.toUpperCase().replace(/[^ATGC]/g, '');
  const clampedPos = Math.max(0, Math.min(cleanRef.length - 1, positionIndex));

  let mutatedCodingDna = cleanRef;
  if (operation === 'substitution') {
    mutatedCodingDna =
      cleanRef.slice(0, clampedPos) + newBase + cleanRef.slice(clampedPos + 1);
  } else if (operation === 'insertion') {
    mutatedCodingDna =
      cleanRef.slice(0, clampedPos) + newBase + cleanRef.slice(clampedPos);
  } else {
    mutatedCodingDna =
      cleanRef.slice(0, clampedPos) + cleanRef.slice(clampedPos + 1);
  }

  const originalProtein = translateCodingDna(cleanRef);
  const mutatedProtein = translateCodingDna(mutatedCodingDna);

  if (mutatedCodingDna === cleanRef) {
    return {
      mutatedCodingDna,
      classification: 'No Change (Wild-Type)',
      biologicalContext:
        'Selected base matches the reference sequence. No genetic change occurred.',
      originalProtein,
      mutatedProtein,
    };
  }

  if (operation === 'insertion') {
    return {
      mutatedCodingDna,
      classification: 'Frameshift Insertion',
      biologicalContext:
        'Inserting 1 nucleotide shifts every downstream 3-letter codon boundary, changing downstream amino acids and frequently introducing an early stop codon. Frameshifts may disrupt protein structure or create novel C-termini.',
      originalProtein,
      mutatedProtein,
    };
  }

  if (operation === 'deletion') {
    return {
      mutatedCodingDna,
      classification: 'Frameshift Deletion',
      biologicalContext:
        'Deleting 1 nucleotide alters every subsequent triplet reading frame downstream of the deletion. Consequences depend on protein position, domain sensitivity, and nonsense-mediated mRNA decay.',
      originalProtein,
      mutatedProtein,
    };
  }

  // Substitution classification
  const origStr = originalProtein.map((c) => c.aminoAcid3).join('-');
  const mutStr = mutatedProtein.map((c) => c.aminoAcid3).join('-');

  if (origStr === mutStr) {
    return {
      mutatedCodingDna,
      classification: 'Silent (Synonymous) Substitution',
      biologicalContext:
        'Because the genetic code is redundant (degenerate), this substitution changes the DNA/mRNA triplet without changing the encoded amino acid. Often phenotypically neutral, though translational speed or splice motifs can still be affected in certain contexts.',
      originalProtein,
      mutatedProtein,
    };
  }

  const lastMut = mutatedProtein[mutatedProtein.length - 1];
  const lastOrig = originalProtein[originalProtein.length - 1];

  if (lastMut?.isStop && mutatedProtein.length < originalProtein.length) {
    return {
      mutatedCodingDna,
      classification: 'Nonsense Substitution (Premature Stop)',
      biologicalContext:
        'A coding triplet mutated into a premature stop codon (UAA, UAG, or UGA), truncating translation early. Cells often degrade such transcripts via nonsense-mediated mRNA decay (NMD); biological outcome ranges from benign heterozygosity to loss-of-function.',
      originalProtein,
      mutatedProtein,
    };
  }

  if (lastOrig?.isStop && (!lastMut?.isStop || mutatedProtein.length > originalProtein.length)) {
    return {
      mutatedCodingDna,
      classification: 'Read-Through Stop Loss',
      biologicalContext:
        'A canonical termination codon mutated to encode an amino acid, extending translation until the next downstream in-frame stop.',
      originalProtein,
      mutatedProtein,
    };
  }

  return {
    mutatedCodingDna,
    classification: 'Missense Substitution',
    biologicalContext:
      'One amino acid is replaced by another. Biological effect depends entirely on chemical similarity and structural role: many missense variants are neutral or mildly adaptive, while substitutions inside catalytic cores or structural folds can alter protein stability or activity.',
    originalProtein,
    mutatedProtein,
  };
}
