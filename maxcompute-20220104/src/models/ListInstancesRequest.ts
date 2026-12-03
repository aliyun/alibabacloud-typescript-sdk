// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the time period for cost analysis.
   * 
   * This parameter is required.
   * 
   * @example
   * 1759975856382
   */
  endDate?: number;
  /**
   * @remarks
   * The start time of the time period for cost analysis.
   * 
   * This parameter is required.
   * 
   * @example
   * 1775644926203
   */
  startDate?: number;
  static names(): { [key: string]: string } {
    return {
      endDate: 'endDate',
      startDate: 'startDate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endDate: 'number',
      startDate: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

