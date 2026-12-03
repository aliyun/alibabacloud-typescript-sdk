// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SumBillsByDateRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the billing statistical period. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1718590596556
   */
  endDate?: number;
  /**
   * @remarks
   * The list of instance names.
   */
  projectNames?: string[];
  /**
   * @remarks
   * The start time of the billing statistical period. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1715393576201
   */
  startDate?: number;
  /**
   * @remarks
   * The statistics type. Valid values: PROJECT (instance) and FEE_ITEM (billing item).
   * 
   * @example
   * PROJECT
   */
  statsType?: string;
  /**
   * @remarks
   * The number of top items to return after sorting by cost.
   * 
   * @example
   * 8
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

