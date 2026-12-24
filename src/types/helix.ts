/**
 * HELIX Scientific Content & Simulation Schemas
 * --------------------------------------------
 * Portable, UI-independent schemas designed for standalone use
 * and clean migration or embedding into external platforms.
 */

export type EducationLayer = 'foundation' | 'advanced' | 'research';

export type ModuleId =
  | 'overview'
  | 'architecture'
  | 'explorer'
  | 'replication'
  | 'transcription'
  | 'translation'
  | 'chromosomes'
  | 'mutations'
  | 'epigenetics'
  | 'library';

export type VisualizationMode =
  | 'structural'
  | 'backbone-grooves'
  | 'base-ladder';

export type MolecularComponentId =
  | 'double-helix'
  | 'backbone'
  | 'deoxyribose'
  | 'phosphate'
  | 'nucleoside'
  | 'nucleotide'
  | 'adenine'
  | 'thymine'
  | 'guanine'
  | 'cytosine'
  | 'hydrogen-bonds'
  | 'major-groove'
  | 'minor-groove';

export type MolecularGroup =
  | 'Helical Framework'
  | 'Backbone Units'
  | 'Purine Bases'
  | 'Pyrimidine Bases'
  | 'Interactions & Topology';

export interface CitationRef {
  id: string;
  title: string;
  source: string;
  year?: string;
  url?: string;
  note: string;
}

export interface ThreeLayerContent {
  foundation: {
    headline: string;
    summary: string;
    principles: string[];
    keyTerms: { term: string; definition: string }[];
  };
  advanced: {
    headline: string;
    summary: string;
    mechanismSteps: string[];
    molecularInteractions: string[];
    biologicalSignificance: string;
  };
  research: {
    headline: string;
    summary: string;
    experimentalEvidence: string[];
    molecularContext: string;
    limitationsAndUncertainties: string[];
    citations: CitationRef[];
  };
}

export interface MolecularProperty {
  label: string;
  value: string;
}

export interface MolecularComponent {
  id: MolecularComponentId;
  name: string;
  shortCode: string;
  group: MolecularGroup;
  chemicalFormula: string;
  classification: string;
  pairingPartner?: string;
  hydrogenBondCount?: number;
  summary: string;
  representationNote: string;
  properties: MolecularProperty[];
  relatedIds: MolecularComponentId[];
  layers: ThreeLayerContent;
}

export interface SimulationStep {
  id: string;
  stepNumber: number;
  title: string;
  phaseTag: string;
  complexOrEnzyme: string;
  summary: string;
  molecularDetail: string;
  strandNotation: string;
  focusComponentId: MolecularComponentId;
}

export interface ModuleDefinition {
  id: ModuleId;
  code: string;
  navLabel: string;
  title: string;
  subtitle: string;
  usesThreeViewport: boolean;
  defaultComponentId: MolecularComponentId;
  representationBanner: string;
  layers: ThreeLayerContent;
  simulationSteps: SimulationStep[];
}

export interface GlossaryEntry {
  term: string;
  category:
    | 'Structure'
    | 'Replication'
    | 'Gene Expression'
    | 'Chromatin & Epigenetics'
    | 'Variation';
  definition: string;
  relatedModule: ModuleId;
}

export interface LandmarkDiscovery {
  id: string;
  year: string;
  title: string;
  investigators: string;
  publication: string;
  experimentalMethod: string;
  scientificSignificance: string;
  limitationsNote: string;
}

export interface AuthoritySource {
  id: string;
  organization: string;
  resourceTitle: string;
  url: string;
  scope: string;
}
