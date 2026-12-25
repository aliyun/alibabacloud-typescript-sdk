// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteEscalationPolicyResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 6D9E4B18-C2A7-41F0-88B5-4E3D6CC1A280
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the deleted escalation policy, which is the same as the `uuid` in the request.
   * 
   * @example
   * e317cd2170444fb187523ae50a9a690c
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

