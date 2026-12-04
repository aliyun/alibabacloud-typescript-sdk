// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAutoMvUtilityTrendRequest extends $dara.Model {
  /**
   * @remarks
   * The start date of the statistical period in yyyyMMdd format. The specified date is included.
   * 
   * This parameter is required.
   * 
   * @example
   * 20260101
   */
  from?: string;
  /**
   * @remarks
   * Specifies whether to display cumulative metrics. Daily values are always returned for costStorage. Default value: false.
   */
  isAccumulate?: boolean;
  /**
   * @remarks
   * The end date of the statistical period in yyyyMMdd format. The specified date is included and must not be earlier than from.
   * 
   * This parameter is required.
   * 
   * @example
   * 20260107
   */
  to?: string;
  /**
   * @remarks
   * The trend metric. Valid values:
   * - count: the number of hits.
   * - savedCu: the saved compute units (CUs).
   * - savedCalculation: the saved computation volume.
   * - savedTime: the saved duration.
   * - costStorage: the occupied storage capacity.
   * - savedBill: the saved computation costs.
   * Default value: count.
   * 
   * @example
   * count
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      from: 'from',
      isAccumulate: 'isAccumulate',
      to: 'to',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      from: 'string',
      isAccumulate: 'boolean',
      to: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

