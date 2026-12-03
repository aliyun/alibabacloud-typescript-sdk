// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateVirtualResourceRequestResources extends $dara.Model {
  /**
   * @remarks
   * The instance type of the public resource group.
   * >Notice: You must specify exactly one of the InstanceType, ResourceId, and QuotaId fields.</notice>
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
   * The Lingjun resource quota ID.
   * >Notice: You must specify exactly one of the InstanceType, ResourceId, and QuotaId fields.</notice>
   * 
   * @example
   * quota185lqf994k6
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
   * >Notice: You must specify exactly one of the InstanceType, ResourceId, and QuotaId fields.</notice>
   * 
   * @example
   * eas-r-g55ieatgg3butwrn7a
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

export class UpdateVirtualResourceRequest extends $dara.Model {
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
   * The list of resources contained in the virtual resource group.
   * >Notice: If specified, the previous data will be overwritten.</notice>
   */
  resources?: UpdateVirtualResourceRequestResources[];
  /**
   * @remarks
   * The new name of the virtual resource group.
   * 
   * @example
   * NewMyVirtualResource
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
      resources: { 'type': 'array', 'itemType': UpdateVirtualResourceRequestResources },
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

