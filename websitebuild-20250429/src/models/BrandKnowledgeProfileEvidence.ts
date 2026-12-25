// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeProfileEvidence extends $dara.Model {
  /**
   * @example
   * 提供企业协同软件与实施服务。
   */
  excerpt?: string;
  /**
   * @example
   * positioning
   */
  field?: string;
  /**
   * @example
   * bwp_example001
   */
  pageId?: string;
  /**
   * @example
   * https://example.com/about
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      excerpt: 'Excerpt',
      field: 'Field',
      pageId: 'PageId',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      excerpt: 'string',
      field: 'string',
      pageId: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

