// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateEscalationPolicyResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 4D7A5C31-8E26-4B60-9F35-0AC172BD4E98
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the updated incident escalation policy. The value is the same as the `uuid` in the request path.
   * 
   * @example
   * 7db18a2c4e59473ea15c9b678203df40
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

