// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RetryChannelPublishRequest extends $dara.Model {
  /**
   * @remarks
   * The channel draft ID.
   * 
   * This parameter is required.
   * 
   * @example
   * draft-789
   */
  draftId?: string;
  /**
   * @remarks
   * The expected version of the website draft. Set this parameter to 0 for the first request, and use the most recently retrieved value for subsequent requests.
   * 
   * @example
   * 1
   */
  expectedWebsiteDraftVersion?: number;
  /**
   * @remarks
   * The ID of the target website corresponding to this website draft.
   * 
   * @example
   * WS20261126000000000001
   */
  websiteId?: string;
  static names(): { [key: string]: string } {
    return {
      draftId: 'DraftId',
      expectedWebsiteDraftVersion: 'ExpectedWebsiteDraftVersion',
      websiteId: 'WebsiteId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      draftId: 'string',
      expectedWebsiteDraftVersion: 'number',
      websiteId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

