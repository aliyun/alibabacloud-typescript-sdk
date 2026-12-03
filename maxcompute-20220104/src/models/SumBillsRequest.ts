// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SumBillsRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the cost statistics epoch. The value is a UNIX timestamp in milliseconds. This parameter is required.
   * 
   * @example
   * 1776232895313
   */
  endDate?: number;
  /**
   * @remarks
   * The list of instance names. If statsType is set to FEE_ITEM, you do not need to specify this parameter.
   */
  projectNames?: string[];
  /**
   * @remarks
   * The start time of the cost statistics epoch. The value is a UNIX timestamp in milliseconds. This parameter is required.
   * 
   * @example
   * 1715393576201
   */
  startDate?: number;
  /**
   * @remarks
   * The statistics type. Valid values: PROJECT (instance) and FEE_ITEM (billable item).
   * 
   * @example
   * PROJECT
   */
  statsType?: string;
  /**
   * @remarks
   * The number of top items to return after the costs are sorted.
   * 
   * @example
   * 5
   */
  topN?: number;
  static names(): { [key: string]: string } {
    return {
      endDate: 'endDate',
      projectNames: 'projectNames',
      startDate: 'startDate',
      statsType: 'statsType',
      topN: 'topN',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endDate: 'number',
      projectNames: { 'type': 'array', 'itemType': 'string' },
      startDate: 'number',
      statsType: 'string',
      topN: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.projectNames)) {
      $dara.Model.validateArray(this.projectNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

