// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SumDailyBillsByItemRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the time period for cost analysis. The value is a millisecond-level timestamp. This parameter is required.
   * 
   * @example
   * 1718590596556
   */
  endDate?: number;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The list of instance names.
   */
  projectNames?: string[];
  /**
   * @remarks
   * The start time of the time period for cost analysis. The value is a millisecond-level timestamp. This parameter is required.
   * 
   * @example
   * 1715393576201
   */
  startDate?: number;
  /**
   * @remarks
   * The statistics type. Valid values:
   * - PROJECT: instance
   * - FEE_ITEM: billable item
   * 
   * @example
   * PROJECT
   */
  statsType?: string;
  /**
   * @remarks
   * The list of billable item types.
   */
  types?: string[];
  static names(): { [key: string]: string } {
    return {
      endDate: 'endDate',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      projectNames: 'projectNames',
      startDate: 'startDate',
      statsType: 'statsType',
      types: 'types',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endDate: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      projectNames: { 'type': 'array', 'itemType': 'string' },
      startDate: 'number',
      statsType: 'string',
      types: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.projectNames)) {
      $dara.Model.validateArray(this.projectNames);
    }
    if(Array.isArray(this.types)) {
      $dara.Model.validateArray(this.types);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

