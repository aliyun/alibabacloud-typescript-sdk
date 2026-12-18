// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePairDrillsResponseBodyDrills extends $dara.Model {
  /**
   * @remarks
   * The drill disk ID.
   * 
   * @example
   * d-xxx
   */
  drillDiskId?: string;
  /**
   * @remarks
   * The drill disk status. Valid values:
   * - created: The disk was created.
   * - deleted: The disk was deleted.
   * - creating: The disk is being created.
   * - deleting: The disk is being deleted.
   * 
   * > In addition to the drill disk status, the error code details for disk creation or deletion failures can also be displayed.
   * 
   * @example
   * created
   */
  drillDiskStatus?: string;
  /**
   * @remarks
   * The drill ID.
   * 
   * @example
   * drill-xxx
   */
  drillId?: string;
  /**
   * @remarks
   * The recovery point for the drill. The value of this parameter is a timestamp. Unit: seconds.
   * 
   * @example
   * 1690855931
   */
  recoverPoint?: number;
  /**
   * @remarks
   * The start time of the drill. The value of this parameter is a timestamp. Unit: seconds.
   * 
   * @example
   * 1690855888
   */
  startAt?: number;
  /**
   * @remarks
   * The drill status. Valid values:
   * - execute_failed: The execution failed.
   * - executed: The drill was executed.
   * - executing: The drill is being executed.
   * - clear_failed: The cleanup failed.
   * - clearing: The cleanup is in progress.
   * 
   * @example
   * executing
   */
  status?: string;
  /**
   * @remarks
   * The error message for a task execution failure.
   * 
   * @example
   * PAIR_SYNCPOINT_NOT_FOUND
   */
  statusMessage?: string;
  static names(): { [key: string]: string } {
    return {
      drillDiskId: 'DrillDiskId',
      drillDiskStatus: 'DrillDiskStatus',
      drillId: 'DrillId',
      recoverPoint: 'RecoverPoint',
      startAt: 'StartAt',
      status: 'Status',
      statusMessage: 'StatusMessage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      drillDiskId: 'string',
      drillDiskStatus: 'string',
      drillId: 'string',
      recoverPoint: 'number',
      startAt: 'number',
      status: 'string',
      statusMessage: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePairDrillsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The collection of information about disaster recovery drills for the replication pair.
   */
  drills?: DescribePairDrillsResponseBodyDrills[];
  /**
   * @remarks
   * The query token returned by the current call.
   * 
   * @example
   * AAAAAdDWBF2****
   */
  nextToken?: string;
  /**
   * @remarks
   * The page number for paged queries.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of records per page for paged queries.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * C46FF5A8-C5F0-4024-8262-B16B6392****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries returned for a paged query.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      drills: 'Drills',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      drills: { 'type': 'array', 'itemType': DescribePairDrillsResponseBodyDrills },
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.drills)) {
      $dara.Model.validateArray(this.drills);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

