// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAttackPathSensitiveAssetConfigResponseBodyAttackPathSensitiveAssetConfigAttackPathAssetList extends $dara.Model {
  /**
   * @remarks
   * The subtype of the cloud service asset.
   * 
   * @example
   * 0
   */
  assetSubType?: number;
  /**
   * @remarks
   * The type of the cloud service asset.
   * 
   * @example
   * 17
   */
  assetType?: number;
  /**
   * @remarks
   * The instance ID of the cloud service asset.
   * 
   * @example
   * i-bp174zui735kvf3v****
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the cloud service asset instance.
   * 
   * @example
   * test
   */
  instanceName?: string;
  /**
   * @remarks
   * The region ID of the cloud service asset instance.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The vendor of the cloud service asset.
   * 
   * @example
   * 4
   */
  vendor?: number;
  static names(): { [key: string]: string } {
    return {
      assetSubType: 'AssetSubType',
      assetType: 'AssetType',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      regionId: 'RegionId',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetSubType: 'number',
      assetType: 'number',
      instanceId: 'string',
      instanceName: 'string',
      regionId: 'string',
      vendor: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAttackPathSensitiveAssetConfigResponseBodyAttackPathSensitiveAssetConfig extends $dara.Model {
  /**
   * @remarks
   * The list of cloud service assets in the attack path.
   */
  attackPathAssetList?: GetAttackPathSensitiveAssetConfigResponseBodyAttackPathSensitiveAssetConfigAttackPathAssetList[];
  /**
   * @remarks
   * The ID of the sensitive asset setting for the attack path.
   * 
   * @example
   * apsac-123
   */
  attackPathSensitiveAssetConfigId?: string;
  /**
   * @remarks
   * The configuration type. Valid values:
   * - asset_instance: Asset.
   * 
   * @example
   * asset_instance
   */
  configType?: string;
  static names(): { [key: string]: string } {
    return {
      attackPathAssetList: 'AttackPathAssetList',
      attackPathSensitiveAssetConfigId: 'AttackPathSensitiveAssetConfigId',
      configType: 'ConfigType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attackPathAssetList: { 'type': 'array', 'itemType': GetAttackPathSensitiveAssetConfigResponseBodyAttackPathSensitiveAssetConfigAttackPathAssetList },
      attackPathSensitiveAssetConfigId: 'string',
      configType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.attackPathAssetList)) {
      $dara.Model.validateArray(this.attackPathAssetList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAttackPathSensitiveAssetConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The configuration data of sensitive assets in the attack path.
   */
  attackPathSensitiveAssetConfig?: GetAttackPathSensitiveAssetConfigResponseBodyAttackPathSensitiveAssetConfig;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 3956048F-9D73-5EDB-834B-4827BB48****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      attackPathSensitiveAssetConfig: 'AttackPathSensitiveAssetConfig',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attackPathSensitiveAssetConfig: GetAttackPathSensitiveAssetConfigResponseBodyAttackPathSensitiveAssetConfig,
      requestId: 'string',
    };
  }

  validate() {
    if(this.attackPathSensitiveAssetConfig && typeof (this.attackPathSensitiveAssetConfig as any).validate === 'function') {
      (this.attackPathSensitiveAssetConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

