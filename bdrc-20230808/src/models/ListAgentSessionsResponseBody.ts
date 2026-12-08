// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentSessionsResponseBodyDataContent extends $dara.Model {
  /**
   * @remarks
   * The time when the session was archived, in epoch seconds. A value of 0 indicates that the session is not archived.
   * 
   * @example
   * 0
   */
  archivedTime?: number;
  /**
   * @remarks
   * The time when the session was created.
   * 
   * @example
   * 1764835200
   */
  createdTime?: number;
  /**
   * @remarks
   * The time when the last user message was sent, in epoch seconds.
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
   * ECS file *** inquiry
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

export class ListAgentSessionsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The response content.
   */
  content?: ListAgentSessionsResponseBodyDataContent[];
  /**
   * @remarks
   * The maximum number of results requested.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * aWQjREVTQyMxMCMx
   */
  nextToken?: string;
  /**
   * @remarks
   * The total number of sessions.
   * 
   * @example
   * 2
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: { 'type': 'array', 'itemType': ListAgentSessionsResponseBodyDataContent },
      maxResults: 'number',
      nextToken: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.content)) {
      $dara.Model.validateArray(this.content);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAgentSessionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: ListAgentSessionsResponseBodyData;
  /**
   * @remarks
   * The unique identifier of the request.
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
      data: ListAgentSessionsResponseBodyData,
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

