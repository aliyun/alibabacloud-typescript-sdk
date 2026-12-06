// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeProfileEvidence extends $dara.Model {
  /**
   * @remarks
   * The excerpt from the original text used to support brand analysis.
   * 
   * @example
   * Provides enterprise collaboration software and implementation services
   */
  excerpt?: string;
  /**
   * @remarks
   * The brand profile field corresponding to the evidence.
   * 
   * @example
   * positioning
   */
  field?: string;
  /**
   * @remarks
   * The ID of the web page in the collection batch.
   * 
   * @example
   * bwp_example001
   */
  pageId?: string;
  /**
   * @remarks
   * The original web address.
   * 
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

