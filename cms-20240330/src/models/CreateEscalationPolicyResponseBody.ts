// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateEscalationPolicyResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 65bc0aeb-26e8-41c0-aaa2-a29ed69eb445
   */
  requestId?: string;
  /**
   * @remarks
   * The unique identifier of the newly created event escalation policy.
   * 
   * @example
   * a3726fb9a9a84c7ebf09c5a034d12e86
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

