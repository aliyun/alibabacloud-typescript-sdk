// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetClusterInterceptionConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster IDs. Separate multiple cluster IDs with commas (,).
   * >You can call the [ListClusterInterceptionConfig](~~ListClusterInterceptionConfig~~) operation to retrieve this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * c60b77fe62093480db6164a3c2fa****
   */
  clusterIds?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The operation to perform on the switch. Valid values:
   * - **1**: Enable.
   * - **0**: Disable.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  switchOn?: number;
  /**
   * @remarks
   * The type of the switch to configure. Valid values:
   * - **0**: Interception feature switch.
   * - **1**: Interception type switch.
   * - **2**: Interception history switch.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  switchType?: number;
  static names(): { [key: string]: string } {
    return {
      clusterIds: 'ClusterIds',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      switchOn: 'SwitchOn',
      switchType: 'SwitchType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterIds: 'string',
      resourceDirectoryAccountId: 'number',
      switchOn: 'number',
      switchType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

