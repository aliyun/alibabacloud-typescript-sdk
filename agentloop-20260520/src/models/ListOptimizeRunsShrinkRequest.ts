// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListOptimizeRunsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The available filter keys are determined by the task type. For example, BenchmarkRegression supports runScope, businessStatus, and triggerSource.
   * 
   * @example
   * {"runScope":"full"}
   */
  filtersShrink?: string;
  /**
   * @remarks
   * The maximum number of entries to return. Default value: 20. Maximum value: 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * MTIzNDU2Nzg5MA==
   */
  nextToken?: string;
  /**
   * @remarks
   * Filters the results by status.
   * 
   * @example
   * Succeeded
   */
  status?: string;
  /**
   * @remarks
   * The lower bound of the window start time, in UNIX seconds.
   * 
   * @example
   * 1786432688
   */
  windowStartTimeBegin?: number;
  /**
   * @remarks
   * The upper bound of the window start time, in UNIX seconds.
   * 
   * @example
   * 1786432690
   */
  windowStartTimeEnd?: number;
  static names(): { [key: string]: string } {
    return {
      filtersShrink: 'filters',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      status: 'status',
      windowStartTimeBegin: 'windowStartTimeBegin',
      windowStartTimeEnd: 'windowStartTimeEnd',
    };
  }

  static types(): { [key: string]: any } {
    return {
      filtersShrink: 'string',
      maxResults: 'number',
      nextToken: 'string',
      status: 'string',
      windowStartTimeBegin: 'number',
      windowStartTimeEnd: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

