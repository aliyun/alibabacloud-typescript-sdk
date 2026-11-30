// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StreamVoiceResponseBody extends $dara.Model {
  /**
   * @remarks
   * Describes only the request identifier for the WebSocket access or handshake, and does not represent subsequent voice turns or audio results. After a successful connection, use the VoiceEvent text events and VoiceOutputAudio binary frames described below. The entire WSS connection cannot be processed as a single JSON response.
   * 
   * @example
   * example-platform-request-id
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

