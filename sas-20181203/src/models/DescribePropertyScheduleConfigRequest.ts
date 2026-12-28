// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePropertyScheduleConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The ID is an Alibaba Cloud account ID.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The type of Asset Fingerprints for the automatic collection frequency. Valid values:
   * 
   * - **scheduler_port_period**: listening ports
   * - **scheduler_process_period**: running processes
   * - **scheduler_account_period**: account assets
   * - **scheduler_software_period**: software assets
   * - **scheduler_cron_period**: scheduled tasks
   * - **scheduler_sca_period**: middleware
   * - **scheduler_autorun_period**: startup items
   * - **scheduler_lkm_period**: kernel modules
   * - **scheduler_sca_proxy_period**: web sites
   * 
   * This parameter is required.
   * 
   * @example
   * scheduler_autorun_period
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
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

