// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyPropertyScheduleConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the resource folder member accounts (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The collection frequency of Asset Fingerprints. Valid values:
   * 
   * - **0**: disabled. No periodic automatic collection of Asset Fingerprints is performed.
   * - **1**: collected once every hour
   * - **3**: collected once every 3 hours
   * - **12**: collected once every 12 hours
   * - **24**: collected once a day
   * - **168**: collected once every 7 days
   * 
   * This parameter is required.
   * 
   * @example
   * 3
   */
  scheduleTime?: string;
  /**
   * @remarks
   * The type of Asset Fingerprints for which the automatic collection frequency is to be modified. Valid values:
   * 
   * - **scheduler_port_period**: listening ports
   * - **scheduler_process_period**: running processes
   * - **scheduler_account_period**: account assets
   * - **scheduler_software_period**: software assets
   * - **scheduler_cron_period**: scheduled tasks
   * - **scheduler_sca_period**: middleware, databases, and web services
   * - **scheduler_autorun_period**: startup items
   * - **scheduler_lkm_period**: kernel modules
   * - **scheduler_sca_proxy_period**: web sites
   * 
   * This parameter is required.
   * 
   * @example
   * scheduler_port_period
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      scheduleTime: 'ScheduleTime',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      scheduleTime: 'string',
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

