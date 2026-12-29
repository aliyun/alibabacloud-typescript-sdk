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
   * The thread attributes. For a global assistant thread, the entry_type is global_assistant. The agentspace and business_region fields represent the business workspace and region, respectively.
   * 
   * @example
   * {"agentspace":"demo-space","entry_type":"global_assistant","business_region":"cn-beijing"}
   */
  attributes?: { [key: string]: string };
  /**
   * @remarks
   * The time when the thread was created.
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
   * The thread status, such as active or archived. The status of a thread with completed conversations may be archived. If the status is not set, this field may be empty.
   * 
   * @example
   * active
   */
  status?: string;
  /**
   * @remarks
   * The thread ID.
   * 
   * @example
   * thread-abc123
   */
  threadId?: string;
  /**
   * @remarks
   * The thread title.
   * 
   * @example
   * Query dataset
   */
  title?: string;
  /**
   * @remarks
   * The time when the thread was last updated.
   * 
   * @example
   * 2026-12-01T08:05:00Z
   */
  updateTime?: string;
  /**
   * @remarks
   * The project and workspace information associated with the thread.
   * 
   * @example
   * {"project":"demo-project","workspace":"demo-workspace"}
   */
  variables?: GetLoopieThreadResponseBodyVariables;
  /**
   * @remarks
   * The thread version number. The server generates this value when a thread is created or updated. The value may be a 19-digit integer. Read this value as a 64-bit signed integer.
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

