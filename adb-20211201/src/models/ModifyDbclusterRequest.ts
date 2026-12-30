// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDBClusterRequest extends $dara.Model {
  /**
   * @remarks
   * The number of AI nodes.
   * 
   * @example
   * 3
   */
  AINodeNumber?: number;
  /**
   * @remarks
   * The AI node specifications.
   * 
   * @example
   * ADB.MLPlus.4
   */
  AINodeSpec?: string;
  /**
   * @remarks
   * The reserved computing resources. Valid values: 0 ACU to 4096 ACU. Step size: 16. 1 ACU is approximately equal to 1 core and 4 GB of memory.
   * > Specify the unit when you set this parameter.
   * 
   * @example
   * 16ACU
   */
  computeResource?: string;
  /**
   * @remarks
   * The ID of the Data Lakehouse Edition cluster.
   * > You can call the [DescribeDBClusters](https://help.aliyun.com/document_detail/454250.html) operation to query the ID of the Data Lakehouse Edition cluster.
   * 
   * This parameter is required.
   * 
   * @example
   * amv-bp1r053byu48p****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * Specifies whether to allocate all reserved computing resources to the default resource group (user_default). Valid values:
   * - true (default): Yes.
   * - false: No.
   * 
   * @example
   * true
   */
  enableDefaultResourcePool?: boolean;
  /**
   * @remarks
   * The product form. Valid values:
   * - **IntegrationForm**: Integration form.
   * - **LegacyForm**: Data Lakehouse Edition.
   * 
   * @example
   * LegacyForm
   */
  productForm?: string;
  /**
   * @remarks
   * The target product edition. When you switch from LegacyForm to IntegrationForm Enterprise Edition in-place, set this parameter to enterprise_version, and specify ProductForm, ReservedNodeSize, and ReservedNodeCount at the same time.
   * 
   * @example
   * enterprise_version
   */
  productVersion?: string;
  /**
   * @remarks
   * The region ID.
   * > You can call the [DescribeRegions](https://help.aliyun.com/document_detail/454314.html) operation to query the region ID of the specified Data Lakehouse Edition cluster.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The number of reserved nodes. 
   * - For Enterprise Edition, the default value is 3, and the step size is 3.
   * - For Basic Edition, the default value is 1.
   * > This parameter is required only when ProductForm is set to IntegrationForm.
   * 
   * @example
   * 3
   */
  reservedNodeCount?: number;
  /**
   * @remarks
   * The node specifications for reserved storage resources. Valid values: 8 ACU, 12 ACU, and 16 ACU.
   * > Specify the unit when you set this parameter. This parameter is required only when ProductForm is set to IntegrationForm.
   * 
   * @example
   * 8ACU
   */
  reservedNodeSize?: string;
  /**
   * @remarks
   * The total number of paid routing controller (RC) nodes after the specification change. Valid values: 0 to 128. The actual available quantity is subject to instance limits. You can set this parameter to 0 when applicable, and free nodes are calculated separately. You can omit this parameter if you do not want to change the quantity. When you migrate a Data Warehouse Edition cluster to Enterprise Edition, you must purchase at least one paid routing controller node and specify this parameter together with RoutingControllerNodeSize.
   * 
   * @example
   * 2
   */
  routingControllerNodeCountPaid?: number;
  /**
   * @remarks
   * The target specification of a single routing controller (RC) node after the specification change, in ACUs. Pass a pure numeric string. For example, `4` indicates 4 ACUs. The available specifications are subject to the sales configurations in the region where the instance resides. You can omit this parameter if you do not want to change the specification. When you migrate a Data Warehouse Edition cluster to Enterprise Edition, you must specify this parameter together with RoutingControllerNodeCountPaid.
   * 
   * @example
   * 4
   */
  routingControllerNodeSize?: string;
  /**
   * @remarks
   * The reserved storage resources. Valid values: 0 ACU to 2064 ACU. Step size: 24. 1 ACU is approximately equal to 1 core and 4 GB of memory.
   * > Specify the unit when you set this parameter.
   * 
   * @example
   * 24ACU
   */
  storageResource?: string;
  static names(): { [key: string]: string } {
    return {
      AINodeNumber: 'AINodeNumber',
      AINodeSpec: 'AINodeSpec',
      computeResource: 'ComputeResource',
      DBClusterId: 'DBClusterId',
      enableDefaultResourcePool: 'EnableDefaultResourcePool',
      productForm: 'ProductForm',
      productVersion: 'ProductVersion',
      regionId: 'RegionId',
      reservedNodeCount: 'ReservedNodeCount',
      reservedNodeSize: 'ReservedNodeSize',
      routingControllerNodeCountPaid: 'RoutingControllerNodeCountPaid',
      routingControllerNodeSize: 'RoutingControllerNodeSize',
      storageResource: 'StorageResource',
    };
  }

  static types(): { [key: string]: any } {
    return {
      AINodeNumber: 'number',
      AINodeSpec: 'string',
      computeResource: 'string',
      DBClusterId: 'string',
      enableDefaultResourcePool: 'boolean',
      productForm: 'string',
      productVersion: 'string',
      regionId: 'string',
      reservedNodeCount: 'number',
      reservedNodeSize: 'string',
      routingControllerNodeCountPaid: 'number',
      routingControllerNodeSize: 'string',
      storageResource: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

