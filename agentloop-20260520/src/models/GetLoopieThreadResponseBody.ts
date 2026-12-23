// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLoopieThreadResponseBodyVariables extends $dara.Model {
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

export class GetLoopieThreadResponseBody extends $dara.Model {
  /**
   * @remarks
   * The session attributes. For a global assistant session, the entry_type is global_assistant. The agentspace and business_region represent the business space and region, respectively.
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
   * The unique identifier of the request, which is used for troubleshooting.
   * 
   * @example
   * 7B6B5D4C-3F28-4AE2-9BCF-98B4A7A3C211
   */
  requestId?: string;
  /**
   * @remarks
   * The session status, such as active or archived. The status of a completed session may be archived. This field can be empty if it is not set.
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
   * The project and workspace information associated with the session.
   * 
   * @example
   * {"project":"demo-project","workspace":"demo-workspace"}
   */
  variables?: GetLoopieThreadResponseBodyVariables;
  /**
   * @remarks
   * The session version number. The server generates this value when a session is created or updated. It may be a 19-digit integer. Read this value as a 64-bit signed integer.
   * 
   * @example
   * 1796112300000000000
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      attributes: 'attributes',
      createTime: 'createTime',
      requestId: 'requestId',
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
      requestId: 'string',
      status: 'string',
      threadId: 'string',
      title: 'string',
      updateTime: 'string',
      variables: GetLoopieThreadResponseBodyVariables,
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

