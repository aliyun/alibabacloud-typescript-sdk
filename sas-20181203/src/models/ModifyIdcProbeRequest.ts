// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyIdcProbeRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the IDC data center.
   * 
   * @example
   * test
   */
  idcName?: string;
  /**
   * @remarks
   * The region.
   * 
   * @example
   * Hangzhou
   */
  idcRegion?: string;
  /**
   * @remarks
   * The scan interval.
   * 
   * @example
   * 1
   */
  intervalPeriod?: number;
  /**
   * @remarks
   * The CIDR block settings.
   * 
   * @example
   * 192.168.XX.XX/24
   */
  ipSegments?: string;
  /**
   * @remarks
   * The Linux port.
   * 
   * @example
   * 80
   */
  linuxPort?: string;
  /**
   * @remarks
   * The unit of the scan interval. Valid values:
   * - **day**: Day.
   * - **hour**: Hour.
   * 
   * @example
   * day
   */
  periodUnit?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The member accounts are Alibaba Cloud accounts.
   * > Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The usage status. Valid values:
   * 
   * - **0**: Enabled.
   * - **1**: Disabled.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The UUIDs of the servers. Separate multiple UUIDs with commas (,).
   * > Call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 5b6d4072118f487094199cedf90c****,f6310b7976144639867beea2f346****
   */
  uuids?: string;
  /**
   * @remarks
   * The Windows port.
   * 
   * @example
   * 40
   */
  winPort?: string;
  static names(): { [key: string]: string } {
    return {
      idcName: 'IdcName',
      idcRegion: 'IdcRegion',
      intervalPeriod: 'IntervalPeriod',
      ipSegments: 'IpSegments',
      linuxPort: 'LinuxPort',
      periodUnit: 'PeriodUnit',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      status: 'Status',
      uuids: 'Uuids',
      winPort: 'WinPort',
    };
  }

  static types(): { [key: string]: any } {
    return {
      idcName: 'string',
      idcRegion: 'string',
      intervalPeriod: 'number',
      ipSegments: 'string',
      linuxPort: 'string',
      periodUnit: 'string',
      resourceDirectoryAccountId: 'number',
      status: 'number',
      uuids: 'string',
      winPort: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

