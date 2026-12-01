// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListNodeTypesRequest extends $dara.Model {
  /**
   * @remarks
   * The accelerator type, such as CPU or GPU.
   * 
   * @example
   * GPU
   */
  acceleratorType?: string;
  /**
   * @remarks
   * The GPU type. Fuzzy match is supported.
   * 
   * @example
   * A10
   */
  GPUType?: string;
  /**
   * @remarks
   * The list of resource node specifications, separated by commas. If this parameter is not specified, a list of machines for all resource node specifications is returned.
   * 
   * @example
   * ecs.c6.large,ecs.gn7i-c32g1.8xlarge
   */
  nodeTypes?: string;
  /**
   * @remarks
   * The resource quota ID. You must specify either this parameter or the `ResourceGroupIds` parameter.
   * 
   * @example
   * quota123
   */
  quotaId?: string;
  /**
   * @remarks
   * The list of resource group IDs, separated by commas. You must specify either this parameter or the `QuotaIds` parameter. Constraints: The `UserId` of the specified `ResourceGroupId` must match the `UserId` of the request. The types of the specified resource groups must be consistent. The VPCs recorded for the specified resource groups must be consistent.
   * 
   * @example
   * rg123,rg456
   */
  resourceGroupIds?: string;
  static names(): { [key: string]: string } {
    return {
      acceleratorType: 'AcceleratorType',
      GPUType: 'GPUType',
      nodeTypes: 'NodeTypes',
      quotaId: 'QuotaId',
      resourceGroupIds: 'ResourceGroupIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acceleratorType: 'string',
      GPUType: 'string',
      nodeTypes: 'string',
      quotaId: 'string',
      resourceGroupIds: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

