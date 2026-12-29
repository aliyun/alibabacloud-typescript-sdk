// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateLoopieThreadResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * A1B2C3D4-1234-5678-90AB-CDEF12345678
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the new session. Pass this value when you call CreateChat to send a message.
   * 
   * @example
   * thread-abc123
   */
  threadId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      threadId: 'threadId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      threadId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

