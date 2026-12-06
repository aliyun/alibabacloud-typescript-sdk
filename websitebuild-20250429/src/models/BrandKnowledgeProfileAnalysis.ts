// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { BrandKnowledgeProfileEvidence } from "./BrandKnowledgeProfileEvidence";
import { BrandKnowledgeProfileFaq } from "./BrandKnowledgeProfileFaq";
import { BrandKnowledgeQuestion } from "./BrandKnowledgeQuestion";


export class BrandKnowledgeProfileAnalysis extends $dara.Model {
  /**
   * @remarks
   * The differentiation advantages of the brand.
   * 
   * @example
   * Providing implementation support based on business processes
   */
  advantages?: string;
  /**
   * @remarks
   * The knowledge base version at the start of the analysis.
   * 
   * @example
   * 1
   */
  baseVersion?: number;
  /**
   * @remarks
   * The profile of the brand or collection object.
   * 
   * @example
   * Providing software services for enterprises
   */
  description?: string;
  /**
   * @remarks
   * The list of source evidence supporting the analysis results.
   */
  evidence?: BrandKnowledgeProfileEvidence[];
  /**
   * @remarks
   * The unread materials and reasons for this analysis.
   */
  excludedMaterials?: string[];
  /**
   * @remarks
   * The list of brand FAQs with answers.
   */
  faqs?: BrandKnowledgeProfileFaq[];
  /**
   * @remarks
   * The list of core brand keywords.
   */
  keywords?: string[];
  /**
   * @remarks
   * The brand name.
   * 
   * @example
   * Example Technology
   */
  name?: string;
  /**
   * @remarks
   * The one-sentence positioning of the brand.
   * 
   * @example
   * Software service provider for small and medium-sized enterprises
   */
  positioning?: string;
  /**
   * @remarks
   * The main products and services of the brand.
   * 
   * @example
   * Enterprise collaboration software and implementation services
   */
  products?: string;
  /**
   * @remarks
   * The list of recommended questions for GEO monitoring.
   */
  questions?: BrandKnowledgeQuestion[];
  /**
   * @remarks
   * The list of web page IDs successfully read during the analysis.
   */
  readPageIds?: string[];
  /**
   * @remarks
   * The list of source document IDs used for the analysis.
   */
  sourceDocumentIds?: string[];
  /**
   * @remarks
   * The target audience of the brand.
   * 
   * @example
   * Operations teams of small and medium-sized enterprises
   */
  targetAudience?: string;
  /**
   * @remarks
   * The brand analysis batch ID.
   * 
   * @example
   * bwb_example001
   */
  taskId?: string;
  /**
   * @remarks
   * The list of web page IDs where body text was not read during the analysis.
   */
  unreadPageIds?: string[];
  /**
   * @remarks
   * The tone used in content creation.
   * 
   * @example
   * Pragmatic and clear
   */
  writingTone?: string;
  static names(): { [key: string]: string } {
    return {
      advantages: 'Advantages',
      baseVersion: 'BaseVersion',
      description: 'Description',
      evidence: 'Evidence',
      excludedMaterials: 'ExcludedMaterials',
      faqs: 'Faqs',
      keywords: 'Keywords',
      name: 'Name',
      positioning: 'Positioning',
      products: 'Products',
      questions: 'Questions',
      readPageIds: 'ReadPageIds',
      sourceDocumentIds: 'SourceDocumentIds',
      targetAudience: 'TargetAudience',
      taskId: 'TaskId',
      unreadPageIds: 'UnreadPageIds',
      writingTone: 'WritingTone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      advantages: 'string',
      baseVersion: 'number',
      description: 'string',
      evidence: { 'type': 'array', 'itemType': BrandKnowledgeProfileEvidence },
      excludedMaterials: { 'type': 'array', 'itemType': 'string' },
      faqs: { 'type': 'array', 'itemType': BrandKnowledgeProfileFaq },
      keywords: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
      positioning: 'string',
      products: 'string',
      questions: { 'type': 'array', 'itemType': BrandKnowledgeQuestion },
      readPageIds: { 'type': 'array', 'itemType': 'string' },
      sourceDocumentIds: { 'type': 'array', 'itemType': 'string' },
      targetAudience: 'string',
      taskId: 'string',
      unreadPageIds: { 'type': 'array', 'itemType': 'string' },
      writingTone: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.evidence)) {
      $dara.Model.validateArray(this.evidence);
    }
    if(Array.isArray(this.excludedMaterials)) {
      $dara.Model.validateArray(this.excludedMaterials);
    }
    if(Array.isArray(this.faqs)) {
      $dara.Model.validateArray(this.faqs);
    }
    if(Array.isArray(this.keywords)) {
      $dara.Model.validateArray(this.keywords);
    }
    if(Array.isArray(this.questions)) {
      $dara.Model.validateArray(this.questions);
    }
    if(Array.isArray(this.readPageIds)) {
      $dara.Model.validateArray(this.readPageIds);
    }
    if(Array.isArray(this.sourceDocumentIds)) {
      $dara.Model.validateArray(this.sourceDocumentIds);
    }
    if(Array.isArray(this.unreadPageIds)) {
      $dara.Model.validateArray(this.unreadPageIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

