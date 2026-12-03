// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSessionRequest extends $dara.Model {
  /**
   * @remarks
   * true 归档，false 取消归档。与 Title 恰选一项，须携带 ExpectedLifecycleETag。
   * 
   * @example
   * true
   */
  archived?: boolean;
  /**
   * @remarks
   * GetSession、ListSessions 或最近一次写入返回的 LifecycleETag（含双引号）。传 Archived 时必填，仅改 Title 时省略。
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
   * 新标题，1–40 个可读字符，与 Archived 恰选一项。
   * 
   * @example
   * 登录回归
   */
  title?: string;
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
      archived: 'Archived',
      expectedLifecycleETag: 'ExpectedLifecycleETag',
      sessionId: 'SessionId',
      title: 'Title',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      archived: 'boolean',
      expectedLifecycleETag: 'string',
      sessionId: 'string',
      title: 'string',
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

