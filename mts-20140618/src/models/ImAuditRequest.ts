// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ImAuditRequest extends $dara.Model {
  /**
   * @remarks
   * The business type. Default value: public configuration.
   * 
   * @example
   * 139440480445****
   */
  bizType?: string;
  /**
   * @remarks
   * The JSON array of text content. This is a user-defined array. By default, a maximum of five text segments are processed. Each text segment can contain up to 10,000 characters, including punctuation marks. Specify at least one of the Images and Contents parameters.
   * 
   * @example
   * ["Hello","Who are you","Where am I"]
   */
  contents?: string;
  /**
   * @remarks
   * The JSON array of image URLs. By default, a maximum of five images are processed. You can obtain the URLs by choosing **MPS console** > **media management** > **media list**. Specify at least one of the Images and Contents parameters. The image files to be moderated must meet the following limits. Otherwise, the job may fail:
   * 
   * - The size of an image does not exceed 20 MB, the height or width does not exceed 30,000 pixels, and the total number of pixels does not exceed 250 million.
   * 
   * - (Recommended) The resolution of an image is no less than 256 × 256 pixels. A low resolution may affect the moderation results.
   */
  images?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The moderation scenarios. You can specify multiple scenarios and separate them with commas (,). For example, {"porn","terrorism"} indicates that the images are moderated for both pornographic content and terrorist and political content. Valid values:
   * 
   * - porn: intelligent detection of pornographic content in images.
   * 
   * - terrorism: detection of terrorist and political content in images.
   * 
   * - ad: detection of ad violations in images and text.
   * 
   * - qrcode: detection of QR codes in images.
   * 
   * - live: detection of undesirable scenes in images.
   * 
   * - logo: detection of logos in images.
   * 
   * - antispam: text anti-spam. This value applies only to text.
   * 
   * This parameter is required.
   * 
   * @example
   * ["porn","terrorism","ad"]
   */
  scenes?: string;
  static names(): { [key: string]: string } {
    return {
      bizType: 'BizType',
      contents: 'Contents',
      images: 'Images',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      scenes: 'Scenes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizType: 'string',
      contents: 'string',
      images: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      scenes: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

