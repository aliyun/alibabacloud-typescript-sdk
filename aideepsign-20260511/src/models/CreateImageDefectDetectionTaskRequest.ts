// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateImageDefectDetectionTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The idempotency parameter.
   * 
   * @example
   * A1B2C3D4-E5F6-7890-ABCD-EF1234567890
   */
  clientToken?: string;
  /**
   * @remarks
   * The URL of the image to be detected. Only HTTP and HTTPS protocols are supported.
   * 
   * @example
   * https://example.com/product.jpg
   */
  imageUrl?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      imageUrl: 'ImageUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      imageUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

