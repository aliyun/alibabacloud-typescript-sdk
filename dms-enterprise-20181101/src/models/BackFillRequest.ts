// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BackFillRequest extends $dara.Model {
  /**
   * @remarks
   * The execution order of the data backfill task flow. Valid values:
   * - **0**: descending order. Runs from the latest date to the earliest date.
   * - **1**: default value. Ascending order. Runs from the earliest date to the latest date.
   * 
   * @example
   * 0
   */
  asc?: boolean;
  /**
   * @remarks
   * The business time for data backfill. This parameter is required when you backfill data for a specified date.
   * 
   * @example
   * 2022-01-14
   */
  backFillDate?: string;
  /**
   * @remarks
   * The start business time for data backfill. This parameter is required when you backfill data for a specified date range.
   * 
   * @example
   * 2022-01-14
   */
  backFillDateBegin?: string;
  /**
   * @remarks
   * The end business time for data backfill. This parameter is required when you backfill data for a specified date range.
   * 
   * @example
   * 2022-09-29
   */
  backFillDateEnd?: string;
  /**
   * @remarks
   * The ID of the task flow. You can obtain this parameter by calling the [ListTaskFlow](https://help.aliyun.com/document_detail/424565.html) or [ListLhTaskFlowAndScenario](https://help.aliyun.com/document_detail/426672.html) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 15***
   */
  dagId?: number;
  /**
   * @remarks
   * The filter condition. Specifies the list of node IDs in the task flow that do not require data backfill.
   */
  filterNodeIds?: number[];
  /**
   * @remarks
   * The ID of the historical task flow.
   * 
   * > If you do not specify this parameter, the system automatically retrieves the ID of the most recently published task flow version. If no task flow has been published, the system cannot retrieve the task flow version ID, and the call fails.
   * 
   * @example
   * 16***
   */
  historyDagId?: number;
  /**
   * @remarks
   * The data timestamp interval for data backfill. Unit: hours. Minimum value: 1. Default value: 24.
   * 
   * @example
   * 24
   */
  interval?: number;
  /**
   * @remarks
   * Specifies whether to run downstream nodes. Default value: true.
   * 
   * @example
   * true
   */
  isTriggerSubTree?: boolean;
  /**
   * @remarks
   * The list of start node IDs for data backfill.
   * 
   * > If this parameter is not specified, the entire task flow is run.
   */
  startNodeIds?: number[];
  /**
   * @remarks
   * The tenant ID.
   * > You can find the tenant ID by hovering over the profile picture in the upper-right corner of the console. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      asc: 'Asc',
      backFillDate: 'BackFillDate',
      backFillDateBegin: 'BackFillDateBegin',
      backFillDateEnd: 'BackFillDateEnd',
      dagId: 'DagId',
      filterNodeIds: 'FilterNodeIds',
      historyDagId: 'HistoryDagId',
      interval: 'Interval',
      isTriggerSubTree: 'IsTriggerSubTree',
      startNodeIds: 'StartNodeIds',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      asc: 'boolean',
      backFillDate: 'string',
      backFillDateBegin: 'string',
      backFillDateEnd: 'string',
      dagId: 'number',
      filterNodeIds: { 'type': 'array', 'itemType': 'number' },
      historyDagId: 'number',
      interval: 'number',
      isTriggerSubTree: 'boolean',
      startNodeIds: { 'type': 'array', 'itemType': 'number' },
      tid: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.filterNodeIds)) {
      $dara.Model.validateArray(this.filterNodeIds);
    }
    if(Array.isArray(this.startNodeIds)) {
      $dara.Model.validateArray(this.startNodeIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

