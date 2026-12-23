// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAttackPathSensitiveAssetConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the attack path sensitive asset setting.
   * > You can call the [GetAttackPathSensitiveAssetConfig](~~GetAttackPathSensitiveAssetConfig~~) operation with ConfigType set to asset_instance to query configured sensitive asset settings and obtain this ID.
   * 
   * This parameter is required.
   * 
   * @example
   * apsac-123
   */
  attackPathSensitiveAssetConfigId?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource directory (folder) (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      attackPathSensitiveAssetConfigId: 'AttackPathSensitiveAssetConfigId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attackPathSensitiveAssetConfigId: 'string',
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

