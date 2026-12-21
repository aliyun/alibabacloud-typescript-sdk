// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateImageIncomeTaxDetectionTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The idempotency parameter.
   * 
   * @example
   * 5A2CFF0E-5718-45B5-9D4D-70B3FF3898
   */
  clientToken?: string;
  /**
   * @remarks
   * The URL of the individual income tax screenshot to be detected. Only HTTP and HTTPS protocols are supported, and the image size cannot exceed 10 MB. Images from outside the Chinese mainland are not supported. Only URLs accessible from the public network within the Chinese mainland are supported.
   * 
   * @example
   * https://example.com/incometax.png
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

