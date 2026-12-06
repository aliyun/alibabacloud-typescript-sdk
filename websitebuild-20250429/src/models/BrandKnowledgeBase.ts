// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { BrandKnowledgeProfile } from "./BrandKnowledgeProfile";
import { BrandKnowledgeQuestion } from "./BrandKnowledgeQuestion";


export class BrandKnowledgeBase extends $dara.Model {
  /**
   * @remarks
   * The creation time, represented as a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1795658400000
   */
  createdAt?: number;
  /**
   * @remarks
   * The profile of the brand or collection object.
   * 
   * @example
   * Provides software services to enterprises
   */
  description?: string;
  /**
   * @remarks
   * The ID of the brand knowledge base.
   * 
   * @example
   * bkb_example001
   */
  knowledgeBaseId?: string;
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
   * The URL of the official brand website.
   * 
   * @example
   * https://example.com/
   */
  officialSiteUrl?: string;
  /**
   * @remarks
   * The structured brand profile.
   */
  profile?: BrandKnowledgeProfile;
  /**
   * @remarks
   * The list of suggested questions for GEO monitoring.
   */
  questions?: BrandKnowledgeQuestion[];
  /**
   * @remarks
   * The status of the brand knowledge base.
   * 
   * @example
   * ACTIVE
   */
  status?: string;
  /**
   * @remarks
   * The last update time, represented as a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1795658460000
   */
  updatedAt?: number;
  /**
   * @remarks
   * The record version number used to detect concurrent modifications.
   * 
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

