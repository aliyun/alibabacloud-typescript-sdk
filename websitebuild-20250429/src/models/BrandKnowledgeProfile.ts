// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { BrandKnowledgeCompetitor } from "./BrandKnowledgeCompetitor";
import { BrandKnowledgeFaq } from "./BrandKnowledgeFaq";
import { BrandKnowledgeGaps } from "./BrandKnowledgeGaps";


export class BrandKnowledgeProfile extends $dara.Model {
  /**
   * @example
   * 按业务流程提供实施支持
   */
  advantages?: string;
  competitors?: BrandKnowledgeCompetitor[];
  /**
   * @example
   * 主要服务需要跨部门协作的中小企业运营团队。
   */
  customers?: string;
  faqs?: BrandKnowledgeFaq[];
  gaps?: BrandKnowledgeGaps;
  identifierList?: string[];
  /**
   * @example
   * 示例科技是一家面向中小企业的协同软件服务商。
   */
  identity?: string;
  keywords?: string[];
  /**
   * @example
   * 提供任务协作、项目进度跟踪和线上审批功能。
   */
  offerings?: string;
  /**
   * @example
   * 重视易用性，强调团队协作和操作效率。
   */
  perception?: string;
  /**
   * @example
   * 面向中小企业的软件服务商
   */
  positioning?: string;
  /**
   * @example
   * 企业协同软件及实施服务
   */
  products?: string;
  /**
   * @example
   * 中小企业运营团队
   */
  targetAudience?: string;
  /**
   * @example
   * 务实、清晰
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

