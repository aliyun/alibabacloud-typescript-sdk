// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAttackPathSensitiveAssetConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the sensitive asset configuration for the attack path.
   * 
   * @example
   * apsac-123
   */
  attackPathSensitiveAssetConfigId?: string;
  /**
   * @remarks
   * The configuration type. Valid values:
   * - asset_instance: asset.
   * 
   * This parameter is required.
   * 
   * @example
   * asset_instance
   */
  configType?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      attackPathSensitiveAssetConfigId: 'AttackPathSensitiveAssetConfigId',
      configType: 'ConfigType',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attackPathSensitiveAssetConfigId: 'string',
      configType: 'string',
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

