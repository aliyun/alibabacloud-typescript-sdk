// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAgentSessionResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The archiving time in epoch seconds. A value of 0 indicates that the session is not archived.
   * 
   * @example
   * 0
   */
  archivedTime?: number;
  /**
   * @remarks
   * The creation time in epoch seconds.
   * 
   * @example
   * 1764835200
   */
  createdTime?: number;
  /**
   * @remarks
   * The last message time in epoch seconds.
   * 
   * @example
   * 1764835200
   */
  lastMessageTime?: number;
  /**
   * @remarks
   * The session ID.
   * 
   * @example
   * sess_00***i62s
   */
  sessionId?: string;
  /**
   * @remarks
   * The session title.
   * 
   * @example
   * ECS file *** consultation
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      archivedTime: 'ArchivedTime',
      createdTime: 'CreatedTime',
      lastMessageTime: 'LastMessageTime',
      sessionId: 'SessionId',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      archivedTime: 'number',
      createdTime: 'number',
      lastMessageTime: 'number',
      sessionId: 'string',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAgentSessionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The session details.
   */
  data?: GetAgentSessionResponseBodyData;
  /**
   * @remarks
   * The unique ID of the request.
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
      data: GetAgentSessionResponseBodyData,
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

