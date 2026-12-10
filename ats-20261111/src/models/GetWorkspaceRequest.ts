// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetWorkspaceRequest extends $dara.Model {
  /**
   * @remarks
   * 是否向云端重新核验运行环境状态。
   * 
   * @example
   * true
   */
  refreshRuntime?: boolean;
  /**
   * @remarks
   * 工作空间 ID。使用目标工作空间的标识，可从 ListWorkspaces 的返回结果获取。
   * 
   * This parameter is required.
   * 
   * @example
   * de608ced-5ecb-5e84-bb6a-ce3147af80f9
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      refreshRuntime: 'RefreshRuntime',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      refreshRuntime: 'boolean',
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

