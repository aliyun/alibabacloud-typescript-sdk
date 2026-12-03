// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitCheckRequest extends $dara.Model {
  /**
   * @remarks
   * The policy ID. This parameter takes effect only when ScanRange is set to POLICY. You can obtain the value by calling the ListCheckConfigs operation. If this parameter is not specified or is set to default, the scan is triggered based on the system default policy. If the default policy does not exist, NoDefaultStrategy is returned. If another value is specified, the scan is triggered based on the check items of the specified policy. If the policy does not exist or does not belong to the current account, IllegalParam is returned. This parameter is ignored when ScanRange is set to FULL or FREE.
   * 
   * @example
   * 22222f91-57af-4907-87f1-f9046da****
   */
  configId?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud account to which the member accounts of the resource folder belong.
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The check scope. Valid values:
   * - **FULL**: Scans all check items.
   * - **POLICY**: Scans check items of custom configurations.
   * 
   * @example
   * POLICY
   */
  scanRange?: string;
  /**
   * @remarks
   * The source of the task. Valid values:
   * 
   * - **YAO_CHI**: ApsaraDB console.
   * 
   * @example
   * YAO_CHI
   */
  taskSource?: string;
  static names(): { [key: string]: string } {
    return {
      configId: 'ConfigId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      scanRange: 'ScanRange',
      taskSource: 'TaskSource',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configId: 'string',
      resourceDirectoryAccountId: 'number',
      scanRange: 'string',
      taskSource: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

