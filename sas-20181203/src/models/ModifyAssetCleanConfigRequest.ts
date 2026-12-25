// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyAssetCleanConfigRequestAssetCleanConfigs extends $dara.Model {
  /**
   * @remarks
   * The number of offline days after which servers outside Alibaba Cloud are automatically cleaned up. Valid values: integers from 1 to 30.
   * 
   * @example
   * 7
   */
  cleanDays?: number;
  /**
   * @remarks
   * Specifies whether to enable automatic cleanup of offline servers outside Alibaba Cloud. Valid values:
   * 
   * - **0**: no
   * - **1**: yes
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The type of server to clean up. Valid values:
   * 
   * · **1**: servers outside Alibaba Cloud
   * 
   * @example
   * 1
   */
  type?: number;
  static names(): { [key: string]: string } {
    return {
      cleanDays: 'CleanDays',
      status: 'Status',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cleanDays: 'number',
      status: 'number',
      type: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModifyAssetCleanConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The list of asset cleanup configurations.
   */
  assetCleanConfigs?: ModifyAssetCleanConfigRequestAssetCleanConfigs[];
  /**
   * @remarks
   * The ID of the resource folder member accounts (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      assetCleanConfigs: 'AssetCleanConfigs',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetCleanConfigs: { 'type': 'array', 'itemType': ModifyAssetCleanConfigRequestAssetCleanConfigs },
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.assetCleanConfigs)) {
      $dara.Model.validateArray(this.assetCleanConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

