// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDataAssetResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the API request, which is used for troubleshooting.
   * 
   * @example
   * A1B2C3D4-12AB-34CD-56EF-7890ABCDEF12
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

