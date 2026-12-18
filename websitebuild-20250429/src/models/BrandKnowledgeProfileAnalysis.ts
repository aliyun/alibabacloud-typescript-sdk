// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { BrandKnowledgeProfileEvidence } from "./BrandKnowledgeProfileEvidence";
import { BrandKnowledgeProfileFaq } from "./BrandKnowledgeProfileFaq";
import { BrandKnowledgeProfile } from "./BrandKnowledgeProfile";
import { BrandKnowledgeQuestion } from "./BrandKnowledgeQuestion";


export class BrandKnowledgeProfileAnalysis extends $dara.Model {
  /**
   * @remarks
   * The differentiating advantages of the brand.
   * 
   * @example
   * Provides implementation support based on business processes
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
   * The profile of the brand or collected object.
   * 
   * @example
   * Provides software services to enterprises
   */
  description?: string;
  /**
   * @remarks
   * The list of source evidence used to support the analysis results.
   */
  evidence?: BrandKnowledgeProfileEvidence[];
  /**
   * @remarks
   * The materials not read during this analysis and the corresponding reasons.
   */
  excludedMaterials?: string[];
  /**
   * @remarks
   * The list of brand FAQs with answers.
   */
  faqs?: BrandKnowledgeProfileFaq[];
  /**
   * @remarks
   * The independent brand impression, saved after a successful analysis.
   */
  impression?: BrandKnowledgeProfile;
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
   * Sample Technology
   */
  name?: string;
  /**
   * @remarks
   * The one-sentence positioning statement of the brand.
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
   * The list of suggested questions for GEO monitoring.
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
   * The list of web page IDs from which the main content was not read during the analysis.
   */
  unreadPageIds?: string[];
  /**
   * @remarks
   * The writing tone used for content creation.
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
      impression: 'Impression',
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
      impression: BrandKnowledgeProfile,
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
    if(this.impression && typeof (this.impression as any).validate === 'function') {
      (this.impression as any).validate();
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

