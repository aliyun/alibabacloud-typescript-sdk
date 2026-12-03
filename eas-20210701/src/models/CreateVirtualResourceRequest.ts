// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateVirtualResourceRequestResources extends $dara.Model {
  /**
   * @remarks
   * The instance type of the public resource group.
   * <notice>You must specify exactly one of the InstanceType, ResourceId, and QuotaId fields.</notice>
   * 
   * @example
   * ecs.s6-c1m2.xlarge
   */
  instanceType?: string;
  /**
   * @remarks
   * The resource scheduling priority. A larger value indicates a higher scheduling priority.
   * 
   * @example
   * 6
   */
  priority?: number;
  /**
   * @remarks
   * The ID of the Lingjun resource quota.
   * <notice>You must specify exactly one of the InstanceType, ResourceId, and QuotaId fields.</notice>
   * 
   * @example
   * quota185lqxxxxxx
   */
  quotaId?: string;
  /**
   * @remarks
   * The region where the resource resides.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The ID of the dedicated resource group. For more information about how to query the ID of a dedicated resource group, see [ListResources](https://help.aliyun.com/document_detail/412133.html).
   * <notice>You must specify exactly one of the InstanceType, ResourceId, and QuotaId fields.</notice>
   * 
   * @example
   * eas-r-g55ieatgg3buxxxxxx
   */
  resourceId?: string;
  /**
   * @remarks
   * The maximum price for spot instances in the public resource group.
   * <notice>If this parameter is not specified, spot instances are not used.</notice>
   * 
   * @example
   * 10.05
   */
  spotPriceLimit?: number;
  static names(): { [key: string]: string } {
    return {
      instanceType: 'InstanceType',
      priority: 'Priority',
      quotaId: 'QuotaId',
      region: 'Region',
      resourceId: 'ResourceId',
      spotPriceLimit: 'SpotPriceLimit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceType: 'string',
      priority: 'number',
      quotaId: 'string',
      region: 'string',
      resourceId: 'string',
      spotPriceLimit: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateVirtualResourceRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to disable the protection period for spot instances.
   * 
   * @example
   * true
   */
  disableSpotProtectionPeriod?: boolean;
  /**
   * @remarks
   * The list of resources included in the virtual resource group.
   */
  resources?: CreateVirtualResourceRequestResources[];
  /**
   * @remarks
   * The name of the virtual resource group. Default value: the ID of the virtual resource group.
   * 
   * @example
   * MyVirtualResource
   */
  virtualResourceName?: string;
  static names(): { [key: string]: string } {
    return {
      disableSpotProtectionPeriod: 'DisableSpotProtectionPeriod',
      resources: 'Resources',
      virtualResourceName: 'VirtualResourceName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      disableSpotProtectionPeriod: 'boolean',
      resources: { 'type': 'array', 'itemType': CreateVirtualResourceRequestResources },
      virtualResourceName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.resources)) {
      $dara.Model.validateArray(this.resources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

