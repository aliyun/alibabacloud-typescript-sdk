// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSessionsResponseBodySessions extends $dara.Model {
  /**
   * @remarks
   * The session summary. The content varies based on the session source and may be empty if no summary is generated.
   * 
   * @example
   * {"title":"Query cluster status"}
   */
  abstract?: { [key: string]: any };
  /**
   * @remarks
   * The ID of the cluster associated with the session. This field may not be returned if the session is not associated with a cluster or if the cluster information cannot be obtained.
   * 
   * @example
   * c0123456789abcdef0123456789abcdef
   */
  clusterId?: string;
  /**
   * @remarks
   * The session context. The specific content varies based on the session scenario.
   * 
   * @example
   * {"cluster_id":"c0123456789abcdef0123456789abcdef"}
   */
  context?: { [key: string]: any };
  /**
   * @remarks
   * The time when the session was created. The time follows the RFC 3339 standard and is displayed in UTC.
   * 
   * @example
   * 2026-12-22T08:00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The session mode. agent indicates the agent mode, and chat indicates the conversation mode.
   * 
   * @example
   * agent
   */
  mode?: string;
  /**
   * @remarks
   * The session ID, which is used to identify a session.
   * 
   * @example
   * 3ab93bc4c0f842f18f12db2ea11cbfa7
   */
  sessionId?: string;
  /**
   * @remarks
   * The source of the session. For example, user indicates that the session is initiated by a user, and aiops-guard indicates that the session is initiated by AIOps Guard.
   * 
   * @example
   * user
   */
  source?: string;
  /**
   * @remarks
   * The session title.
   * 
   * @example
   * Query cluster status
   */
  title?: string;
  /**
   * @remarks
   * The time when the session was last updated. The time follows the RFC 3339 standard and is displayed in UTC.
   * 
   * @example
   * 2026-12-22T08:01:00Z
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      abstract: 'abstract',
      clusterId: 'cluster_id',
      context: 'context',
      createTime: 'create_time',
      mode: 'mode',
      sessionId: 'session_id',
      source: 'source',
      title: 'title',
      updateTime: 'update_time',
    };
  }

  static types(): { [key: string]: any } {
    return {
      abstract: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      clusterId: 'string',
      context: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      createTime: 'string',
      mode: 'string',
      sessionId: 'string',
      source: 'string',
      title: 'string',
      updateTime: 'string',
    };
  }

  validate() {
    if(this.abstract) {
      $dara.Model.validateMap(this.abstract);
    }
    if(this.context) {
      $dara.Model.validateMap(this.context);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSessionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of sessions to return per page for this query.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token for the next page. An empty value indicates that no more pages are available.
   * 
   * @example
   * eyJpZCI6MTAwfQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The list of sessions on the current page. An empty array is returned if no matching sessions are found.
   */
  sessions?: ListSessionsResponseBodySessions[];
  /**
   * @remarks
   * The total number of sessions that match the filter conditions.
   * 
   * @example
   * 32
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'max_results',
      nextToken: 'next_token',
      sessions: 'sessions',
      totalCount: 'total_count',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      sessions: { 'type': 'array', 'itemType': ListSessionsResponseBodySessions },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.sessions)) {
      $dara.Model.validateArray(this.sessions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

