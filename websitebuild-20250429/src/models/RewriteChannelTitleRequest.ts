// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RewriteChannelTitleRequest extends $dara.Model {
  /**
   * @remarks
   * The channel draft ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 7c80359e-835d-4871-a971-8400d008828b
   */
  draftId?: string;
  /**
   * @remarks
   * The expected version of the website draft. Set this parameter to 0 for the first request and use the most recently retrieved value for subsequent requests.
   * 
   * @example
   * 1
   */
  expectedWebsiteDraftVersion?: number;
  /**
   * @remarks
   * The custom requirement specified by the user. This parameter is optional and accepts free text.
   * 
   * @example
   * Highlight the main features and keep the title concise and clear
   */
  userRequirement?: string;
  /**
   * @remarks
   * The ID of the target website corresponding to the current website draft.
   * 
   * @example
   * WS20261126000000000001
   */
  websiteId?: string;
  static names(): { [key: string]: string } {
    return {
      draftId: 'DraftId',
      expectedWebsiteDraftVersion: 'ExpectedWebsiteDraftVersion',
      userRequirement: 'UserRequirement',
      websiteId: 'WebsiteId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      draftId: 'string',
      expectedWebsiteDraftVersion: 'number',
      userRequirement: 'string',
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

