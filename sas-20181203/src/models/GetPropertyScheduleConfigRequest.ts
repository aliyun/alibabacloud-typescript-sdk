// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPropertyScheduleConfigRequest extends $dara.Model {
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
   * The type of the Asset Fingerprints for which the automatic collection frequency is configured. Valid values:
   * 
   * - **scheduler_port_period**: listening ports
   * - **scheduler_process_period**: running processes
   * - **scheduler_account_period**: account assets
   * - **scheduler_software_period**: software assets
   * - **scheduler_cron_period**: scheduled nodes
   * - **scheduler_sca_period**: middleware
   * - **scheduler_autorun_period**: startup items
   * - **scheduler_lkm_period**: kernel modules
   * - **scheduler_sca_proxy_period**: web sites
   * 
   * @example
   * scheduler_sca_period
   */
  type?: string;
  /**
   * @remarks
   * The UUID of the server to query.
   * > You can call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to obtain this parameter.
   * 
   * @example
   * 50d213b4-3a35-427a-b8a5-04b0c7e1****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      type: 'string',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

