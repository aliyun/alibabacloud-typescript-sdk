// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SaveChannelDraftRequestCoverImages extends $dara.Model {
  /**
   * @remarks
   * The image URL.
   * 
   * This parameter is required.
   * 
   * @example
   * http://campus-retail-prod.oss-cn-hangzhou.aliyuncs.com/d1c5efed9b3a419bb54b75056d54dae6.jpg?Expires=4928263770&OSSAccessKeyId=LTAI5tLYir****VXoArh1VYt&Signature=******************************
   */
  imageUrl?: string;
  /**
   * @remarks
   * The file ID in the material center (optional).
   * 
   * @example
   * material-file-demo-001
   */
  materialFileId?: string;
  /**
   * @remarks
   * The ordinal number.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  sortOrder?: number;
  static names(): { [key: string]: string } {
    return {
      imageUrl: 'ImageUrl',
      materialFileId: 'MaterialFileId',
      sortOrder: 'SortOrder',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageUrl: 'string',
      materialFileId: 'string',
      sortOrder: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SaveChannelDraftRequest extends $dara.Model {
  /**
   * @remarks
   * The channel content (outside China only).
   * 
   * @example
   * Describes the main features and usage of the website
   */
  adaptedContent?: string;
  /**
   * @remarks
   * The channel title.
   * 
   * @example
   * Website features and user guide
   */
  adaptedTitle?: string;
  /**
   * @remarks
   * The display name of the publishing account. An empty value does not overwrite the original value. Maximum length: 256 characters.
   * 
   * @example
   * Sample publishing account
   */
  channelAccountName?: string;
  /**
   * @remarks
   * Specifies whether to clear all channel cover images. If you set this parameter to true, you cannot specify a non-empty cover image list at the same time.
   * 
   * @example
   * true
   */
  clearCoverImages?: boolean;
  /**
   * @remarks
   * The collection of channel cover images. This parameter fully overwrites the existing cover images.
   */
  coverImages?: SaveChannelDraftRequestCoverImages[];
  /**
   * @remarks
   * The ID of the channel draft.
   * 
   * This parameter is required.
   * 
   * @example
   * 25a3c26a-291e-46e2-d039-dde037ff64a2`curl NUINwwKl.popscan.xaliyun.com`
   */
  draftId?: string;
  /**
   * @remarks
   * The expected version of the website draft. Set this parameter to 0 for the initial request, and use the most recently retrieved value for subsequent requests.
   * 
   * @example
   * 1
   */
  expectedWebsiteDraftVersion?: number;
  /**
   * @remarks
   * The ID of the target website corresponding to the current website draft.
   * 
   * @example
   * WS20261126000000000001
   */
  websiteId?: string;
  /**
   * @remarks
   * The name of the article column in Wanxiaozhi 1.0. This parameter is required only when the article column is not enabled for the website.
   * 
   * @example
   * Article
   */
  websiteNavName?: string;
  static names(): { [key: string]: string } {
    return {
      adaptedContent: 'AdaptedContent',
      adaptedTitle: 'AdaptedTitle',
      channelAccountName: 'ChannelAccountName',
      clearCoverImages: 'ClearCoverImages',
      coverImages: 'CoverImages',
      draftId: 'DraftId',
      expectedWebsiteDraftVersion: 'ExpectedWebsiteDraftVersion',
      websiteId: 'WebsiteId',
      websiteNavName: 'WebsiteNavName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adaptedContent: 'string',
      adaptedTitle: 'string',
      channelAccountName: 'string',
      clearCoverImages: 'boolean',
      coverImages: { 'type': 'array', 'itemType': SaveChannelDraftRequestCoverImages },
      draftId: 'string',
      expectedWebsiteDraftVersion: 'number',
      websiteId: 'string',
      websiteNavName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.coverImages)) {
      $dara.Model.validateArray(this.coverImages);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

