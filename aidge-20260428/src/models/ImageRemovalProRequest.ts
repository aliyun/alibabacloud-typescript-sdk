// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ImageRemovalProRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is only available for the synchronous API. Specifies whether to invoke the API asynchronously. If this parameter is not specified or is set to false, a synchronous call is made. If this parameter is set to true, an asynchronous call is made.
   * 
   * @example
   * false
   */
  async?: boolean;
  /**
   * @remarks
   * The URL of the original image. The image must be in JPG, JPEG, PNG, BMP, or WEBP format.   
   * - Synchronous mode: The resolution ranges from 256×256 to 3000×3000 pixels, and the file size is up to 10 MB.   
   * - Asynchronous mode: The resolution is 256×256 pixels or larger, the long side is up to 1920 pixels, the short side is up to 1080 pixels, and the file size is up to 5 MB.
   * 
   * This parameter is required.
   * 
   * @example
   * "https://ae01.alicdn.com/kf/S342f0070dc9f4be09a6cbed34e90dc8fs.jpg"
   */
  imageUrl?: string;
  /**
   * @remarks
   * Valid values: lite and plus. Default value: lite. In lite mode, elements in the image are directly removed without user specification. The Prompt parameter is only used in plus mode, where users can specify the image content to protect.
   * 
   * @example
   * plus
   */
  mode?: string;
  /**
   * @remarks
   * In plus mode, this parameter specifies the image content to protect. Example: "Protect the size ruler and size codes, and protect all non-brand logo text on the product."
   * 
   * @example
   * This is a prompt
   */
  prompt?: string;
  static names(): { [key: string]: string } {
    return {
      async: 'Async',
      imageUrl: 'ImageUrl',
      mode: 'Mode',
      prompt: 'Prompt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      async: 'boolean',
      imageUrl: 'string',
      mode: 'string',
      prompt: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

