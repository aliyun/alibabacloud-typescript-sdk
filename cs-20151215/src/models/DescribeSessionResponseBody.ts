// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSessionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The session summary. The content varies depending on the session source and may be empty if no summary is generated.
   * 
   * @example
   * {"title":"Query cluster status"}
   */
  abstract?: { [key: string]: any };
  /**
   * @remarks
   * The context provided when the session is created, such as the cluster ID. The specific fields depend on the session scenario and may be empty if not provided.
   * 
   * @example
   * {"cluster_id":"c0123456789abcdef0123456789abcdef"}
   */
  context?: { [key: string]: any };
  /**
   * @remarks
   * The time when the session was created, in RFC 3339 format and UTC time zone.
   * 
   * @example
   * 2026-04-22T05:56:09Z
   */
  createTime?: string;
  /**
   * @remarks
   * The session mode. agent indicates agent mode, and chat indicates conversation mode.
   * 
   * @example
   * agent
   */
  mode?: string;
  /**
   * @remarks
   * The session ID, which is the same as the SessionID in the request.
   * 
   * @example
   * 3ab93bc4c0f842f18f12db2ea11cbfa7
   */
  sessionId?: string;
  /**
   * @remarks
   * The session source, which may be empty. To confirm the source, call ListSessions and check the source field of the corresponding session.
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
   * "Help me diagnose the cluster"
   */
  title?: string;
  /**
   * @remarks
   * The time when the session was last updated, in RFC 3339 format and UTC time zone.
   * 
   * @example
   * 2026-04-22T05:56:09Z
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      abstract: 'abstract',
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

