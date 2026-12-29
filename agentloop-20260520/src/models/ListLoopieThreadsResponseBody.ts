// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListLoopieThreadsResponseBodyThreadsVariables extends $dara.Model {
  /**
   * @remarks
   * The project name.
   * 
   * @example
   * demo-project
   */
  project?: string;
  /**
   * @remarks
   * The workspace name.
   * 
   * @example
   * demo-workspace
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      project: 'project',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      project: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListLoopieThreadsResponseBodyThreads extends $dara.Model {
  /**
   * @remarks
   * The session attributes. For global assistant sessions, the entry_type attribute is global_assistant. The agentspace and business_region attributes indicate the business workspace and region, respectively.
   * 
   * @example
   * {"agentspace":"demo-space","entry_type":"global_assistant","business_region":"cn-beijing"}
   */
  attributes?: { [key: string]: string };
  /**
   * @remarks
   * The time when the session was created.
   * 
   * @example
   * 2026-12-01T08:00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The session status, such as active or archived. Sessions with completed conversations may have the archived status. This field may be empty if the status is not set.
   * 
   * @example
   * active
   */
  status?: string;
  /**
   * @remarks
   * The session ID.
   * 
   * @example
   * thread-abc123
   */
  threadId?: string;
  /**
   * @remarks
   * The session title.
   * 
   * @example
   * Query dataset
   */
  title?: string;
  /**
   * @remarks
   * The time when the session was last updated.
   * 
   * @example
   * 2026-12-01T08:05:00Z
   */
  updateTime?: string;
  /**
   * @remarks
   * The information about the project and workspace associated with the session.
   * 
   * @example
   * {"project":"demo-project","workspace":"demo-workspace"}
   */
  variables?: ListLoopieThreadsResponseBodyThreadsVariables;
  /**
   * @remarks
   * The session version number. The server generates this value when creating or updating a session. The value may be a 19-digit integer. Read this value as a 64-bit signed integer.
   * 
   * @example
   * 1796112300000000000
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      attributes: 'attributes',
      createTime: 'createTime',
      status: 'status',
      threadId: 'threadId',
      title: 'title',
      updateTime: 'updateTime',
      variables: 'variables',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributes: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      createTime: 'string',
      status: 'string',
      threadId: 'string',
      title: 'string',
      updateTime: 'string',
      variables: ListLoopieThreadsResponseBodyThreadsVariables,
      version: 'number',
    };
  }

  validate() {
    if(this.attributes) {
      $dara.Model.validateMap(this.attributes);
    }
    if(this.variables && typeof (this.variables as any).validate === 'function') {
      (this.variables as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListLoopieThreadsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of records to return per page.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token for the next page. If this value is not empty, use it as the nextToken parameter in the next request. If this value is not returned or is empty, stop pagination.
   * 
   * @example
   * token-example-002
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique identifier of the request, which is used for troubleshooting.
   * 
   * @example
   * 7B6B5D4C-3F28-4AE2-9BCF-98B4A7A3C211
   */
  requestId?: string;
  /**
   * @remarks
   * A reserved field. Ignore this field. To read the ID of each session in the list, use the threadId field in the threads array.
   * 
   * @example
   * thread-abc123
   */
  threadId?: string;
  /**
   * @remarks
   * The list of sessions on the current page. The list may be empty after filtering. Even so, check the nextToken value.
   * 
   * @example
   * [{"threadId":"thread-abc123","title":"Query dataset","status":"active","createTime":"2026-12-01T08:00:00Z","updateTime":"2026-12-01T08:05:00Z","version":1796112300000000000,"variables":{"project":"demo-project","workspace":"demo-workspace"},"attributes":{"agentspace":"demo-space","entry_type":"global_assistant","business_region":"cn-beijing"}}]
   */
  threads?: ListLoopieThreadsResponseBodyThreads[];
  /**
   * @remarks
   * This field is not returned in the current version. Determine whether to continue pagination based on the nextToken value.
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      threadId: 'threadId',
      threads: 'threads',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      threadId: 'string',
      threads: { 'type': 'array', 'itemType': ListLoopieThreadsResponseBodyThreads },
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.threads)) {
      $dara.Model.validateArray(this.threads);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

