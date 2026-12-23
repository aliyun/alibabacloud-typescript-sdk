// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AnalysisTask extends $dara.Model {
  /**
   * @example
   * 1789747260000
   */
  completedAt?: number;
  /**
   * @example
   * 1789747200000
   */
  createdAt?: number;
  /**
   * @example
   * NO_VALID_ATTRIBUTION_LABEL
   */
  errorCode?: string;
  /**
   * @example
   * No valid attribution label was found
   */
  errorMessage?: string;
  report?: { [key: string]: any };
  /**
   * @example
   * 20
   */
  selectedCount?: number;
  /**
   * @example
   * SUCCEEDED
   */
  status?: string;
  /**
   * @example
   * analysis-task-8b36f2e2b1f94f9c91ce7a4b0f6d9c25
   */
  taskId?: string;
  /**
   * @example
   * 低分样本归因分析
   */
  taskName?: string;
  /**
   * @example
   * ATTRIBUTION_SUMMARY
   */
  taskType?: string;
  static names(): { [key: string]: string } {
    return {
      completedAt: 'completedAt',
      createdAt: 'createdAt',
      errorCode: 'errorCode',
      errorMessage: 'errorMessage',
      report: 'report',
      selectedCount: 'selectedCount',
      status: 'status',
      taskId: 'taskId',
      taskName: 'taskName',
      taskType: 'taskType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      completedAt: 'number',
      createdAt: 'number',
      errorCode: 'string',
      errorMessage: 'string',
      report: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      selectedCount: 'number',
      status: 'string',
      taskId: 'string',
      taskName: 'string',
      taskType: 'string',
    };
  }

  validate() {
    if(this.report) {
      $dara.Model.validateMap(this.report);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

