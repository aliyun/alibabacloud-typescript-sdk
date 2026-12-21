// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAttackProtectionCountResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of blocked high-risk alerts.
   * 
   * @example
   * 0
   */
  blockHighCount?: number;
  /**
   * @remarks
   * The number of blocked low-risk alerts.
   * 
   * @example
   * 0
   */
  blockLowCount?: number;
  /**
   * @remarks
   * The number of blocked medium-risk alerts.
   * 
   * @example
   * 0
   */
  blockMediumCount?: number;
  /**
   * @remarks
   * The number of monitored high-risk alerts.
   * 
   * @example
   * 0
   */
  monitorHighCount?: number;
  /**
   * @remarks
   * The number of monitored low-risk alerts.
   * 
   * @example
   * 0
   */
  monitorLowCount?: number;
  /**
   * @remarks
   * The number of monitored medium-risk alerts.
   * 
   * @example
   * 0
   */
  monitorMediumCount?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 400E8C8C-ADD3-5F25-9038-BDC057841D20
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of requests.
   * 
   * @example
   * 61134279
   */
  totalRequestCount?: number;
  static names(): { [key: string]: string } {
    return {
      blockHighCount: 'BlockHighCount',
      blockLowCount: 'BlockLowCount',
      blockMediumCount: 'BlockMediumCount',
      monitorHighCount: 'MonitorHighCount',
      monitorLowCount: 'MonitorLowCount',
      monitorMediumCount: 'MonitorMediumCount',
      requestId: 'RequestId',
      totalRequestCount: 'TotalRequestCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blockHighCount: 'number',
      blockLowCount: 'number',
      blockMediumCount: 'number',
      monitorHighCount: 'number',
      monitorLowCount: 'number',
      monitorMediumCount: 'number',
      requestId: 'string',
      totalRequestCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

