// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetReportShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * 报告 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * dd16db5f-5870-5714-ba84-04815d924c4b
   */
  reportId?: string;
  /**
   * @remarks
   * 修订版本。
   * 
   * @example
   * 1
   */
  revision?: number;
  /**
   * @remarks
   * 任务引用。
   * 
   * This parameter is required.
   */
  taskRefShrink?: string;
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
      reportId: 'ReportId',
      revision: 'Revision',
      taskRefShrink: 'TaskRef',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      reportId: 'string',
      revision: 'number',
      taskRefShrink: 'string',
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

