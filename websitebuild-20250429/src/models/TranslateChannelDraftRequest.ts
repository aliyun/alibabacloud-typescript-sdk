// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TranslateChannelDraftRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the channel draft.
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
   * The ID of the target website for the current website draft.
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

