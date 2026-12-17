// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddInboundEndpointResponseBody extends $dara.Model {
  /**
   * @remarks
   * The endpoint ID.
   * 
   * @example
   * 872630462376975360
   */
  endpointId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 46973D4C-E3E4-4ABA-9190-9A9DE406C7E
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      endpointId: 'EndpointId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpointId: 'string',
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

