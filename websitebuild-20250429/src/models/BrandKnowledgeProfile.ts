// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { BrandKnowledgeCompetitor } from "./BrandKnowledgeCompetitor";
import { BrandKnowledgeFaq } from "./BrandKnowledgeFaq";
import { BrandKnowledgeGaps } from "./BrandKnowledgeGaps";


export class BrandKnowledgeProfile extends $dara.Model {
  /**
   * @remarks
   * The differentiated advantages of the brand.
   * 
   * @example
   * Provides implementation support based on business processes
   */
  advantages?: string;
  /**
   * @remarks
   * The confirmed competitors.
   */
  competitors?: BrandKnowledgeCompetitor[];
  /**
   * @remarks
   * The target customer description.
   * 
   * @example
   * Primarily serves operations teams of small and medium-sized enterprises that require cross-departmental collaboration
   */
  customers?: string;
  /**
   * @remarks
   * The list of brand FAQs with answers.
   */
  faqs?: BrandKnowledgeFaq[];
  /**
   * @remarks
   * The profile gaps and obvious conflicts.
   */
  gaps?: BrandKnowledgeGaps;
  /**
   * @remarks
   * The confirmed brand aliases.
   */
  identifierList?: string[];
  /**
   * @remarks
   * The brand identity description.
   * 
   * @example
   * Example Technology is a collaborative software service provider for small and medium-sized enterprises
   */
  identity?: string;
  /**
   * @remarks
   * The list of core brand keywords.
   */
  keywords?: string[];
  /**
   * @remarks
   * The products and services description.
   * 
   * @example
   * Provides task collaboration, project progress tracking, and online approval features
   */
  offerings?: string;
  /**
   * @remarks
   * The brand perception based on the profile.
   * 
   * @example
   * Values ease of use and emphasizes team collaboration and operational efficiency
   */
  perception?: string;
  /**
   * @remarks
   * The one-sentence brand positioning.
   * 
   * @example
   * Software service provider for small and medium-sized enterprises
   */
  positioning?: string;
  /**
   * @remarks
   * The main brand products and services.
   * 
   * @example
   * Enterprise collaboration software and implementation services
   */
  products?: string;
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
   * The writing tone for content creation.
   * 
   * @example
   * Pragmatic and clear
   */
  writingTone?: string;
  static names(): { [key: string]: string } {
    return {
      advantages: 'Advantages',
      competitors: 'Competitors',
      customers: 'Customers',
      faqs: 'Faqs',
      gaps: 'Gaps',
      identifierList: 'IdentifierList',
      identity: 'Identity',
      keywords: 'Keywords',
      offerings: 'Offerings',
      perception: 'Perception',
      positioning: 'Positioning',
      products: 'Products',
      targetAudience: 'TargetAudience',
      writingTone: 'WritingTone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      advantages: 'string',
      competitors: { 'type': 'array', 'itemType': BrandKnowledgeCompetitor },
      customers: 'string',
      faqs: { 'type': 'array', 'itemType': BrandKnowledgeFaq },
      gaps: BrandKnowledgeGaps,
      identifierList: { 'type': 'array', 'itemType': 'string' },
      identity: 'string',
      keywords: { 'type': 'array', 'itemType': 'string' },
      offerings: 'string',
      perception: 'string',
      positioning: 'string',
      products: 'string',
      targetAudience: 'string',
      writingTone: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.competitors)) {
      $dara.Model.validateArray(this.competitors);
    }
    if(Array.isArray(this.faqs)) {
      $dara.Model.validateArray(this.faqs);
    }
    if(this.gaps && typeof (this.gaps as any).validate === 'function') {
      (this.gaps as any).validate();
    }
    if(Array.isArray(this.identifierList)) {
      $dara.Model.validateArray(this.identifierList);
    }
    if(Array.isArray(this.keywords)) {
      $dara.Model.validateArray(this.keywords);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

