// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableEscalationPolicyResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 7C3A12F0-2B56-4C81-9E43-11D9B234568A
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the enabled upgrade policy, which is the same as the `uuid` in the request path.
   * 
   * @example
   * 3f0a78b27c2d4e93a6f1d0c5b8e24719
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      uuid: 'uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

