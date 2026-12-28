// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableEscalationPolicyResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 01A2BC34-56DE-4789-ABCD-EF0123456789
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the successfully disabled upgrade policy, which is the same as the `uuid` in the request path.
   * 
   * @example
   * 7c4f2a19b6e84d50a3f18c2790d5e6ba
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

