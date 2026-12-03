// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAgentUsageOverviewRequest extends $dara.Model {
  /**
   * @remarks
   * The stacking dimension. Valid values: source, model, and usage_type. Default value: source.
   * 
   * @example
   * source
   */
  groupBy?: string;
  /**
   * @remarks
   * The calendar month in YYYY-MM format. If omitted, the current month is queried.
   * 
   * @example
   * 2026-12
   */
  month?: string;
  static names(): { [key: string]: string } {
    return {
      groupBy: 'GroupBy',
      month: 'Month',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupBy: 'string',
      month: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

