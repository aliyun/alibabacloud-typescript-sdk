// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAutoMvUtilityTrendByProjectRequest extends $dara.Model {
  /**
   * @remarks
   * The start date of the statistical period in yyyyMMdd format, inclusive.
   * 
   * This parameter is required.
   * 
   * @example
   * 20260101
   */
  from?: string;
  /**
   * @remarks
   * Specifies whether to display cumulative metrics. For costStorage, daily values are always returned.
   * 
   * This parameter is required.
   */
  isAccumulate?: boolean;
  /**
   * @remarks
   * The end date of the statistical period in yyyyMMdd format, inclusive. This date cannot be earlier than the value of from.
   * 
   * This parameter is required.
   * 
   * @example
   * 20260107
   */
  to?: string;
  /**
   * @remarks
   * The trend metric. Valid values: count: the number of hits. savedCu: the saved CUs. savedCalculation: the saved compute volume. savedTime: the saved duration. costStorage: the occupied storage capacity. savedBill: the saved compute costs.
   * 
   * This parameter is required.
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

