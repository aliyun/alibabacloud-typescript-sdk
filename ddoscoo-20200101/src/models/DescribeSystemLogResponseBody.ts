// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSystemLogResponseBodySystemLog extends $dara.Model {
  /**
   * @remarks
   * The IP address of the Anti-DDoS instance.
   * 
   * @example
   * 203.107.XX.XX
   */
  entityObject?: string;
  /**
   * @remarks
   * The type of the system log. The value is fixed at **20**, which indicates the billing log of burstable clean bandwidth.
   * 
   * @example
   * 20
   */
  entityType?: number;
  /**
   * @remarks
   * The time when the bill was created. This value is a timestamp in milliseconds.
   * 
   * @example
   * 1631793531000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The time when the bill was last modified. This value is a timestamp in milliseconds.
   * 
   * @example
   * 1635425407000
   */
  gmtModified?: number;
  /**
   * @remarks
   * The ID of the Alibaba Cloud account to which the bill belongs.
   * 
   * @example
   * 171986973287****
   */
  opAccount?: string;
  /**
   * @remarks
   * The operation type. The value is fixed at **100**, which indicates that a billing record for burstable clean bandwidth is added.
   * 
   * @example
   * 100
   */
  opAction?: number;
  /**
   * @remarks
   * The details of the bill. This value is a string that is converted from a JSON struct. The JSON struct contains the following fields:
   * 
   * - **newEntity**: Object type, which indicates the bill record and contains the following fields:
   * 
   *   - **billValue**: Integer type | The usage of burstable clean bandwidth in the billing month. Unit: Mbit/s.
   *   - **instanceId**: String type | The ID of the Anti-DDoS instance.
   *   - **ip**: String type | The IP address of the Anti-DDoS instance.
   *   - **maxBw**: String type | The actual peak value of service traffic in the billing month (monthly 95th percentile). Unit: Mbit/s.
   *   - **month**: Long type | The month when the bill is generated (the billing month is the calendar month before the month when the bill is generated). This value is a timestamp in milliseconds.
   *   - **overBandwidth**: Integer type | The bandwidth that exceeds the clean bandwidth specification of the instance. Unit: Mbit/s.
   *   - **peakTime**: Long type | The time when the actual peak value of service traffic is measured. This value is a timestamp in seconds.
   *   - **startTimestamp**: Long type | The start time of the period when the peak value of instance service traffic is measured. This value is a timestamp in seconds.
   * 
   * @example
   * {"newEntity":{"billValue":"60","instanceId":"ddoscoo-cn-zz121ogz****","ip":"203.107.XX.XX","maxBw":"300","month":1627747200000,"overBandwidth":"120","peakTime":1629871200,"startTimestamp":1629871200}}
   */
  opDesc?: string;
  /**
   * @remarks
   * The status of the bill. Valid values:
   * 
   * - **0**: indicates that the bill is pending.
   * - **1**: indicates that the bill is generated.
   * - **2**: indicates that the bill is terminated.
   * 
   * @example
   * 1
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      entityObject: 'EntityObject',
      entityType: 'EntityType',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      opAccount: 'OpAccount',
      opAction: 'OpAction',
      opDesc: 'OpDesc',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      entityObject: 'string',
      entityType: 'number',
      gmtCreate: 'number',
      gmtModified: 'number',
      opAccount: 'string',
      opAction: 'number',
      opDesc: 'string',
      status: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSystemLogResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 8BC3A33A-F832-58DB-952F-7682A25AD14C
   */
  requestId?: string;
  /**
   * @remarks
   * The details of the billing logs for burstable clean bandwidth.
   */
  systemLog?: DescribeSystemLogResponseBodySystemLog[];
  /**
   * @remarks
   * The total number of billing logs for burstable clean bandwidth that are queried.
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      systemLog: 'SystemLog',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      systemLog: { 'type': 'array', 'itemType': DescribeSystemLogResponseBodySystemLog },
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.systemLog)) {
      $dara.Model.validateArray(this.systemLog);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

