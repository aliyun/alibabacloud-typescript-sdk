// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListRLSamplesRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the query window in UTC RFC 3339 format. Default value: now.
   * 
   * @example
   * 2026-08-07T00:00:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * Filters evaluation reward events by global step. The value must be a non-negative integer. 0 is a valid value. This parameter can be specified together with Task. If this parameter is specified and TrajectoryKind is set to train, an empty list is returned.
   * 
   * @example
   * 12
   */
  globalStep?: number;
  /**
   * @remarks
   * The page number. Pages start from 1. This parameter must be provided together with PageSize. If neither is provided, the default values PageNumber=1 and PageSize=10 are used.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Maximum value: 1000. This parameter must be provided together with PageNumber. If neither is provided, the default value 10 is used.
   * 
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @remarks
   * The start time of the query window in UTC RFC 3339 format. Default value: EndTime-7d.
   * 
   * @example
   * 2026-08-04T00:00:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * Filters evaluation reward events by exact match of the full task path. The value can be up to 512 characters in length and cannot contain vertical lines or control characters. This parameter can be specified together with GlobalStep. If this parameter is specified and TrajectoryKind is set to train, an empty list is returned.
   * 
   * @example
   * math_opensource/train/cot/aime25
   */
  task?: string;
  /**
   * @remarks
   * The trajectory type. The value is case-sensitive. Set the value to train to select training sampling trajectories, or eval to select evaluation trajectories. If this parameter is omitted or left empty, both types of trajectories are returned.
   * 
   * @example
   * train
   */
  trajectoryKind?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      globalStep: 'GlobalStep',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      startTime: 'StartTime',
      task: 'Task',
      trajectoryKind: 'TrajectoryKind',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      globalStep: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      startTime: 'string',
      task: 'string',
      trajectoryKind: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

