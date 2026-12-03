// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSessionRequest extends $dara.Model {
  /**
   * @remarks
   * GetSession、ListSessions 或最近一次写入返回的 LifecycleETag（含双引号）。删除时必填。
   * 
   * This parameter is required.
   * 
   * @example
   * "lifecycle-1"
   */
  expectedLifecycleETag?: string;
  /**
   * @remarks
   * CreateSession 返回的 Data.SessionId。
   * 
   * This parameter is required.
   * 
   * @example
   * 65b027f1-b896-4ca8-aabb-0c97be3592df
   */
  sessionId?: string;
  /**
   * @remarks
   * 从授权工作空间配置或 ListWorkspaces 取得的 UUID。
   * 
   * This parameter is required.
   * 
   * @example
   * 10508330-906a-4b02-94e8-665fe94085a1
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      expectedLifecycleETag: 'ExpectedLifecycleETag',
      sessionId: 'SessionId',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expectedLifecycleETag: 'string',
      sessionId: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

