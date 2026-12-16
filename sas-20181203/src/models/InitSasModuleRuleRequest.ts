// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InitSasModuleRuleRequestInstances extends $dara.Model {
  /**
   * @remarks
   * The number of CPU cores of the asset.
   * 
   * @example
   * 4
   */
  cores?: number;
  /**
   * @remarks
   * The ID of the ECS instance.
   * 
   * @example
   * i-bp18ifsr1tu1dx39****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region ID of the asset instance.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The UUID of the asset instance, which is the Server Guard agent UUID.
   * > You can call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to obtain this parameter.
   * 
   * @example
   * 1587bedb-fdb4-48c4-9330-****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      cores: 'Cores',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cores: 'number',
      instanceId: 'string',
      regionId: 'string',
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

export class InitSasModuleRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The automatic binding mode for protecting new assets. Valid values:
   * - **0**: Do not bind.
   * - **1**: Bind only for the Free Edition.
   * - **2**: Bind for paid editions.
   * 
   * @example
   * 1
   */
  autoBind?: number;
  /**
   * @remarks
   * The list of asset instances.
   */
  instances?: InitSasModuleRuleRequestInstances[];
  /**
   * @remarks
   * Specifies whether to activate the service in trial mode. Valid values:
   * - **true**: Trial.
   * - **false**: Official activation.
   */
  isTrial?: boolean;
  static names(): { [key: string]: string } {
    return {
      autoBind: 'AutoBind',
      instances: 'Instances',
      isTrial: 'IsTrial',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoBind: 'number',
      instances: { 'type': 'array', 'itemType': InitSasModuleRuleRequestInstances },
      isTrial: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.instances)) {
      $dara.Model.validateArray(this.instances);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

