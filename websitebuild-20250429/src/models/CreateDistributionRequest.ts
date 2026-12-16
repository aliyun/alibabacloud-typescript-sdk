// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDistributionRequest extends $dara.Model {
  /**
   * @remarks
   * The article ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 28733
   */
  articleId?: string;
  /**
   * @remarks
   * The list of selected channels.
   * 
   * This parameter is required.
   */
  channels?: string[];
  /**
   * @remarks
   * The target website ID for the current official website distribution. This does not change the ownership of the main draft, session, or plan.
   * 
   * @example
   * WS123456
   */
  websiteId?: string;
  static names(): { [key: string]: string } {
    return {
      articleId: 'ArticleId',
      channels: 'Channels',
      websiteId: 'WebsiteId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      articleId: 'string',
      channels: { 'type': 'array', 'itemType': 'string' },
      websiteId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.channels)) {
      $dara.Model.validateArray(this.channels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

