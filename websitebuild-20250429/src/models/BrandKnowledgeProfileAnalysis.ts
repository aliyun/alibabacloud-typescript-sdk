// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { BrandKnowledgeProfileEvidence } from "./BrandKnowledgeProfileEvidence";
import { BrandKnowledgeProfileFaq } from "./BrandKnowledgeProfileFaq";
import { BrandKnowledgeProfile } from "./BrandKnowledgeProfile";
import { BrandKnowledgeQuestion } from "./BrandKnowledgeQuestion";


export class BrandKnowledgeProfileAnalysis extends $dara.Model {
  /**
   * @example
   * 按业务流程提供实施支持
   */
  advantages?: string;
  /**
   * @example
   * 1
   */
  baseVersion?: number;
  /**
   * @example
   * 面向企业提供软件服务
   */
  description?: string;
  evidence?: BrandKnowledgeProfileEvidence[];
  excludedMaterials?: string[];
  faqs?: BrandKnowledgeProfileFaq[];
  impression?: BrandKnowledgeProfile;
  keywords?: string[];
  /**
   * @example
   * 示例科技
   */
  name?: string;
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
  questions?: BrandKnowledgeQuestion[];
  readPageIds?: string[];
  sourceDocumentIds?: string[];
  /**
   * @example
   * 中小企业运营团队
   */
  targetAudience?: string;
  /**
   * @example
   * bwb_example001
   */
  taskId?: string;
  unreadPageIds?: string[];
  /**
   * @example
   * 务实、清晰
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

