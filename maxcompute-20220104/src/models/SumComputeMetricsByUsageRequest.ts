// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SumComputeMetricsByUsageRequest extends $dara.Model {
  /**
   * @remarks
   * The end time for statistics collection. This parameter is required and must be a millisecond-level timestamp.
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
   * The start time for statistics collection. This parameter is required and must be a millisecond-level timestamp.
   * 
   * @example
   * 1715393576201
   */
  startDate?: number;
  /**
   * @remarks
   * The usage type. Valid values:
   * - CU: CU-hour usage.
   * - SCAN: Scan-based usage.
   * 
   * @example
   * SCAN
   */
  usageType?: string;
  static names(): { [key: string]: string } {
    return {
      endDate: 'endDate',
      projectNames: 'projectNames',
      startDate: 'startDate',
      usageType: 'usageType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endDate: 'number',
      projectNames: { 'type': 'array', 'itemType': 'string' },
      startDate: 'number',
      usageType: 'string',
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

