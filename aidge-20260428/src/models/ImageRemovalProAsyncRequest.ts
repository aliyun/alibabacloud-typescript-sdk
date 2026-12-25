// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ImageRemovalProAsyncRequest extends $dara.Model {
  /**
   * @remarks
   * The business order ID of the caller. It is recorded upon acceptance and returned as is when querying the asynchronous task result.
   * 
   * @example
   * order-20260928-001
   */
  bizId?: string;
  /**
   * @remarks
   * The URL of the original image. The image must be in JPG, JPEG, PNG, BMP, or WEBP format. The resolution must be between 256×256 and 3000×3000 pixels, and the file size must be less than or equal to 10 MB.
   * 
   * This parameter is required.
   * 
   * @example
   * https://ae01.alicdn.com/kf/S342f0070dc9f4be09a6cbed34e90dc8fs.jpg
   */
  imageUrl?: string;
  /**
   * @remarks
   * The erasure mode. Valid values: lite and plus. The lite value uses the original intelligent erasure pipeline, and the plus value uses Vidu 2.5. If this parameter is not passed, is null, or is an empty string, the default value is lite.
   * 
   * @example
   * lite
   */
  mode?: string;
  /**
   * @remarks
   * The content in the image that needs to be protected. The maximum length is 200 characters. This parameter takes effect only in plus mode. You do not need to enter a complete erasure prompt. If this parameter is not passed, is null, or is an empty string, no user protection requirements are added.
   * 
   * @example
   * Protect the size ruler and size code, and protect all non-brand logo text on the product
   */
  prompt?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      imageUrl: 'ImageUrl',
      mode: 'Mode',
      prompt: 'Prompt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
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

