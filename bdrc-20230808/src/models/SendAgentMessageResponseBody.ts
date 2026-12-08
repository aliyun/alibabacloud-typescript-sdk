// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendAgentMessageResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The event ID of the user message.
   * 
   * @example
   * evt_00***2gh8
   */
  eventId?: string;
  static names(): { [key: string]: string } {
    return {
      eventId: 'EventId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendAgentMessageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: SendAgentMessageResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 700683DE-***-7DF9
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: SendAgentMessageResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

