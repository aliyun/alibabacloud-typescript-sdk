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
   * The website selection request token. Keep this value unchanged for retries of the same request. The length must be 1 to 128 characters.
   * 
   * @example
   * selection-01-f86b72f5
   */
  clientToken?: string;
  /**
   * @remarks
   * The expected website draft version. Set this parameter to 0 for the first request, and use the most recently retrieved value for subsequent requests.
   * 
   * @example
   * 1
   */
  expectedWebsiteDraftVersion?: number;
  /**
   * @remarks
   * Specifies whether to explicitly take over the automatic delivery of this website, which requires manual submission.
   * 
   * @example
   * true
   */
  takeOverWebsite?: boolean;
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
      clientToken: 'ClientToken',
      expectedWebsiteDraftVersion: 'ExpectedWebsiteDraftVersion',
      takeOverWebsite: 'TakeOverWebsite',
      websiteId: 'WebsiteId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      articleId: 'string',
      channels: { 'type': 'array', 'itemType': 'string' },
      clientToken: 'string',
      expectedWebsiteDraftVersion: 'number',
      takeOverWebsite: 'boolean',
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

