// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InitSasPostPaidAsyncRequestInstances extends $dara.Model {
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
   * The UUID of the asset instance, which is the UUID of the Server Guard agent.
   * > You can call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to retrieve this parameter.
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

export class InitSasPostPaidAsyncRequest extends $dara.Model {
  /**
   * @remarks
   * The method for automatically binding protection to new assets. Valid values:
   * - **0**: Do not bind.
   * - **1**: Bind only for the free edition.
   * - **2**: Bind for both free and paid editions.
   * 
   * @example
   * 1
   */
  autoBind?: number;
  /**
   * @remarks
   * Specifies whether to automatically disable the service when the trial plan expires. A value of 1 indicates that the feature is enabled. A value of 0 indicates that the feature is disabled. Default value: 1.
   * 
   * @example
   * 1
   */
  autoCloseSwitch?: number;
  /**
   * @remarks
   * The list of asset instances.
   */
  instances?: InitSasPostPaidAsyncRequestInstances[];
  /**
   * @remarks
   * Specifies whether to activate the service as a trial. Valid values:
   * - **true**: Trial.
   * - **false**: Official activation.
   */
  isTrial?: boolean;
  static names(): { [key: string]: string } {
    return {
      autoBind: 'AutoBind',
      autoCloseSwitch: 'AutoCloseSwitch',
      instances: 'Instances',
      isTrial: 'IsTrial',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoBind: 'number',
      autoCloseSwitch: 'number',
      instances: { 'type': 'array', 'itemType': InitSasPostPaidAsyncRequestInstances },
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

