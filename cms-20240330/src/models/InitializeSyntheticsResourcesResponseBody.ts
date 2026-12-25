// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InitializeSyntheticsResourcesResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 7C3A016E-2C2D-4A15-8539-18CDE7634A5B
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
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

