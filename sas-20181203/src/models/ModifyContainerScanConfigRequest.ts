// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyContainerScanConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The names of the container applications.
   * > Note: This parameter is actually required. If it is not provided, the operation returns error code -101 (HTTP 400) and the error message "illegal parameter, param is appNames".
   * 
   * @example
   * [\"logtail-ds\",\"alicloud-monitor-controller\",\"storage-snapshot-manager\"]
   */
  appNames?: string;
  /**
   * @remarks
   * The ID of the container cluster.
   * > You can call the [DescribeGroupedContainerInstances](~~DescribeGroupedContainerInstances~~) operation to query the value of this parameter.
   * > Note: This parameter is actually required. If it is not provided, the operation returns error code -101 (HTTP 400) and the error message "illegal parameter, param is clusterId".
   * 
   * @example
   * cfb7a55a81f7246b5ac18845ea79a****
   */
  clusterId?: string;
  /**
   * @remarks
   * Sets the language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      appNames: 'AppNames',
      clusterId: 'ClusterId',
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appNames: 'string',
      clusterId: 'string',
      lang: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

