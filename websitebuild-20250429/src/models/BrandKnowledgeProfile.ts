// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { BrandKnowledgeCompetitor } from "./BrandKnowledgeCompetitor";
import { BrandKnowledgeFaq } from "./BrandKnowledgeFaq";


export class BrandKnowledgeProfile extends $dara.Model {
  /**
   * @remarks
   * The differentiating advantages of the brand.
   * 
   * @example
   * Implementation support based on business processes
   */
  advantages?: string;
  /**
   * @remarks
   * The confirmed competitors.
   */
  competitors?: BrandKnowledgeCompetitor[];
  /**
   * @remarks
   * The list of brand FAQs with answers.
   */
  faqs?: BrandKnowledgeFaq[];
  /**
   * @remarks
   * The confirmed brand aliases.
   */
  identifierList?: string[];
  /**
   * @remarks
   * The list of core brand keywords.
   */
  keywords?: string[];
  /**
   * @remarks
   * The one-sentence brand positioning statement.
   * 
   * @example
   * Software service provider for small and medium-sized enterprises
   */
  positioning?: string;
  /**
   * @remarks
   * The core products and services of the brand.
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
   * The writing tone used for content creation.
   * 
   * @example
   * Pragmatic and clear
   */
  writingTone?: string;
  static names(): { [key: string]: string } {
    return {
      advantages: 'Advantages',
      competitors: 'Competitors',
      faqs: 'Faqs',
      identifierList: 'IdentifierList',
      keywords: 'Keywords',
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
      faqs: { 'type': 'array', 'itemType': BrandKnowledgeFaq },
      identifierList: { 'type': 'array', 'itemType': 'string' },
      keywords: { 'type': 'array', 'itemType': 'string' },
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

