// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StreamVoiceResponseBody extends $dara.Model {
  /**
   * @remarks
   * Used to track the connection handshake. The upgraded business frames use communication.requestId to correlate the current turn task.
   * 
   * @example
   * A3677B53-C3AE-5F04-953E-AA332CABB87B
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

