// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeClaim extends $dara.Model {
  /**
   * @remarks
   * The claim in the material.
   * 
   * @example
   * Standard Edition service starts at 2,000 CNY per month
   */
  claim?: string;
  /**
   * @remarks
   * The source text excerpt.
   * 
   * @example
   * Standard Edition service starts at 2,000 CNY per month, including basic implementation support
   */
  excerpt?: string;
  /**
   * @remarks
   * The source material ID.
   * 
   * @example
   * bkd_example001
   */
  sourceId?: string;
  /**
   * @remarks
   * The source material name.
   * 
   * @example
   * Standard Edition service manual
   */
  sourceTitle?: string;
  static names(): { [key: string]: string } {
    return {
      claim: 'Claim',
      excerpt: 'Excerpt',
      sourceId: 'SourceId',
      sourceTitle: 'SourceTitle',
    };
  }

  static types(): { [key: string]: any } {
    return {
      claim: 'string',
      excerpt: 'string',
      sourceId: 'string',
      sourceTitle: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

