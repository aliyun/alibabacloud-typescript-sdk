// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListConversationsResponseBodyDataConversationsMetadata extends $dara.Model {
  /**
   * @remarks
   * The name of the MaxCompute project associated with the session.
   * 
   * @example
   * odps_project
   */
  projectName?: string;
  static names(): { [key: string]: string } {
    return {
      projectName: 'projectName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      projectName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListConversationsResponseBodyDataConversations extends $dara.Model {
  /**
   * @remarks
   * The agent type to which the session belongs. Valid values: MaxAgent (MaxCompute intelligent assistant) and DataAgent (data analytics agent).
   * 
   * @example
   * DataAgent
   */
  agentType?: string;
  /**
   * @remarks
   * The session ID. You can use this ID to query message history and artifacts, or to initiate a conversation.
   * 
   * @example
   * 123456789012****#cn-shanghai#1ee04bea-0488-46b6-b85b-827e3cd37e55
   */
  conversationId?: string;
  /**
   * @remarks
   * The time when the session was created. The time is displayed in UTC and follows the RFC 3339 format, such as 2026-08-27T08:53:38.000Z.
   * 
   * @example
   * 2026-08-27T08:53:38.000Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The preview text of the most recent message.
   * 
   * @example
   * The sales trend analysis for the last 30 days is complete
   */
  lastMessagePreview?: string;
  /**
   * @remarks
   * The total number of messages in the session.
   * 
   * @example
   * 6
   */
  messageCount?: number;
  /**
   * @remarks
   * The session metadata.
   */
  metadata?: ListConversationsResponseBodyDataConversationsMetadata;
  /**
   * @remarks
   * The session status. Valid values: active (active) and archived (archived).
   * 
   * @example
   * active
   */
  status?: string;
  /**
   * @remarks
   * The session title.
   * 
   * @example
   * Sales trend analysis for the last 30 days
   */
  title?: string;
  /**
   * @remarks
   * The time when the session was last updated. The time is displayed in UTC and follows the RFC 3339 format, such as 2026-08-27T08:53:38.000Z.
   * 
   * @example
   * 2026-08-27T08:53:38.000Z
   */
  updatedAt?: string;
  static names(): { [key: string]: string } {
    return {
      agentType: 'agentType',
      conversationId: 'conversationId',
      createdAt: 'createdAt',
      lastMessagePreview: 'lastMessagePreview',
      messageCount: 'messageCount',
      metadata: 'metadata',
      status: 'status',
      title: 'title',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentType: 'string',
      conversationId: 'string',
      createdAt: 'string',
      lastMessagePreview: 'string',
      messageCount: 'number',
      metadata: ListConversationsResponseBodyDataConversationsMetadata,
      status: 'string',
      title: 'string',
      updatedAt: 'string',
    };
  }

  validate() {
    if(this.metadata && typeof (this.metadata as any).validate === 'function') {
      (this.metadata as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListConversationsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of sessions.
   */
  conversations?: ListConversationsResponseBodyDataConversations[];
  /**
   * @remarks
   * The maximum number of entries returned in the current request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token for the next page. An empty string indicates that no more data is available.
   * 
   * @example
   * eyJvZmZzZXQiOjIwfQ==
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      conversations: 'conversations',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conversations: { 'type': 'array', 'itemType': ListConversationsResponseBodyDataConversations },
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.conversations)) {
      $dara.Model.validateArray(this.conversations);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListConversationsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The session list and pagination information.
   */
  data?: ListConversationsResponseBodyData;
  /**
   * @remarks
   * The error code. This field is not returned if the call is successful. If the call fails, a specific error code is returned to help identify the cause of the error.
   * 
   * @example
   * InvalidParameter
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message. This field is not returned if the call is successful. If the call fails, a human-readable error description is returned.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The business status code. This field is not returned if the call is successful. If the call fails, the corresponding HTTP error code is returned, such as 400, 403, 404, or 500.
   * 
   * @example
   * 400
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID, which uniquely identifies the request. You can use this ID for troubleshooting and log correlation.
   * 
   * @example
   * A3F5B7C9-1D2E-4F6A-8B9C-0D1E2F3A4B5C
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListConversationsResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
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

