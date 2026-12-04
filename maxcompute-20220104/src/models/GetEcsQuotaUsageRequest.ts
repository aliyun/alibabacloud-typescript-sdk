// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetEcsQuotaUsageRequest extends $dara.Model {
  /**
   * @remarks
   * The metric aggregation method. Valid values: avg (average value, default) and max (maximum value).
   * 
   * @example
   * avg
   */
  aggMethod?: string;
  /**
   * @remarks
   * The start time of the query. The time is a UNIX timestamp in seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1793520000
   */
  from?: number;
  /**
   * @remarks
   * The region ID. The server uses the region in the context of the current call.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The name of the sub-quota. The current implementation aggregates data by tenant and region. This parameter is not used for filtering.
   * 
   * @example
   * example_subquota
   */
  subQuotaNickname?: string;
  /**
   * @remarks
   * The tenant ID. The server uses the tenant associated with the current call.
   * 
   * @example
   * 123456
   */
  tenantId?: string;
  /**
   * @remarks
   * The end time of the query. The time is a UNIX timestamp in seconds. The end time must be later than the start time, and the time range cannot exceed 7 days.
   * 
   * This parameter is required.
   * 
   * @example
   * 1793523600
   */
  to?: number;
  static names(): { [key: string]: string } {
    return {
      aggMethod: 'aggMethod',
      from: 'from',
      region: 'region',
      subQuotaNickname: 'subQuotaNickname',
      tenantId: 'tenantId',
      to: 'to',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aggMethod: 'string',
      from: 'number',
      region: 'string',
      subQuotaNickname: 'string',
      tenantId: 'string',
      to: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

