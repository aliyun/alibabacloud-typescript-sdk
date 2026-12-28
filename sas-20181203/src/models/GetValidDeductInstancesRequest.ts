// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetValidDeductInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * Instance ID of the resource plan instance. You can call the [QueryResourcePackageInstances](https://www.alibabacloud.com/help/en/user-center/developer-reference/api-bssopenapi-2017-12-14-queryresourcepackageinstances) operation to query instance ID.
   * 
   * @example
   * sas_cspm_dp_cn-***80001
   */
  instanceId?: string;
  /**
   * @remarks
   * The code of the resource plan name. Valid values:
   * 
   * - **sas_vul_dp_cn**: vulnerability resource plan
   * - **sas_cspm_dp_cn**: CSPM resource plan
   * - **sas_viruspackage_dp_cn**: Anti-virus Edition resource plan
   * 
   * @example
   * sas_vul_dp_cn
   */
  modules?: string;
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
   * The status of the resource plan. Default value: valid. This parameter cannot be modified.
   * 
   * @example
   * 1
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      modules: 'Modules',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      modules: 'string',
      resourceDirectoryAccountId: 'number',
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

