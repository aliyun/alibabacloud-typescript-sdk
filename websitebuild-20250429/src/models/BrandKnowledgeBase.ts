// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { BrandKnowledgeProfile } from "./BrandKnowledgeProfile";
import { BrandKnowledgeQuestion } from "./BrandKnowledgeQuestion";


export class BrandKnowledgeBase extends $dara.Model {
  /**
   * @example
   * 1795658400000
   */
  createdAt?: number;
  /**
   * @example
   * 面向企业提供软件服务
   */
  description?: string;
  /**
   * @example
   * bkb_example001
   */
  knowledgeBaseId?: string;
  /**
   * @example
   * 示例科技
   */
  name?: string;
  /**
   * @example
   * https://example.com/
   */
  officialSiteUrl?: string;
  profile?: BrandKnowledgeProfile;
  questions?: BrandKnowledgeQuestion[];
  /**
   * @example
   * ACTIVE
   */
  status?: string;
  /**
   * @example
   * 1795658460000
   */
  updatedAt?: number;
  /**
   * @example
   * 2
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'CreatedAt',
      description: 'Description',
      knowledgeBaseId: 'KnowledgeBaseId',
      name: 'Name',
      officialSiteUrl: 'OfficialSiteUrl',
      profile: 'Profile',
      questions: 'Questions',
      status: 'Status',
      updatedAt: 'UpdatedAt',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'number',
      description: 'string',
      knowledgeBaseId: 'string',
      name: 'string',
      officialSiteUrl: 'string',
      profile: BrandKnowledgeProfile,
      questions: { 'type': 'array', 'itemType': BrandKnowledgeQuestion },
      status: 'string',
      updatedAt: 'number',
      version: 'number',
    };
  }

  validate() {
    if(this.profile && typeof (this.profile as any).validate === 'function') {
      (this.profile as any).validate();
    }
    if(Array.isArray(this.questions)) {
      $dara.Model.validateArray(this.questions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

