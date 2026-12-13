// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateOpenSearchRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable auto-renewal. Default value: true. Valid values:
   * 
   * - **true**: yes
   * - **false**: no
   * 
   * @example
   * true
   */
  autoRenew?: boolean;
  /**
   * @remarks
   * The client token used to ensure the idempotence of the request. Keep the token unique for each creation request.
   * 
   * @example
   * FEA5DC20-6D8A-5979-97AA-FC57546ADC20
   */
  clientToken?: string;
  /**
   * @remarks
   * The description of the instance.
   * 
   * @example
   * Test instance
   */
  DBInstanceDescription?: string;
  /**
   * @remarks
   * The specification code of a single data node for PolarDBX Search. The specifications and the corresponding CPU and memory are as follows:
   * 
   * | Specification code | CPU (cores) | Memory (GiB) |
   * | --- | --- | --- |
   * | polarx.search.x4.xlarge | 4 | 16 |
   * | polarx.search.x8.xlarge | 4 | 32 |
   * | polarx.search.x2.2xlarge | 8 | 16 |
   * | polarx.search.x4.4xlarge | 8 | 32 |
   * | polarx.search.x8.2xlarge | 8 | 64 |
   * | polarx.search.x2.8xlarge | 16 | 32 |
   * | polarx.search.x4.8xlarge | 16 | 64 |
   * | polarx.search.x8.4xlarge | 16 | 128 |
   * | polarx.search.x2.16xlarge | 32 | 64 |
   * | polarx.search.x4.16xlarge | 32 | 128 |
   * | polarx.search.x8.8xlarge | 32 | 256 |
   * | polarx.search.x2.32xlarge | 64 | 128 |
   * | polarx.search.x4.32xlarge | 64 | 256 |
   * 
   * Use the specifications available in the target region. The actual available specifications are subject to the sales configuration of the region.
   * 
   * This parameter is required.
   * 
   * @example
   * polarx.search.x4.xlarge
   */
  DBNodeClass?: string;
  /**
   * @remarks
   * The engine version. This is a compatibility parameter and can be left empty. By default, the latest 3.7 version is created.
   * 
   * @example
   * 3.7
   */
  engineVersion?: string;
  /**
   * @remarks
   * The instance specification. This is a compatible parameter and currently does not take effect. Specify the node specifications for PolarDBX Search by using DBNodeClass.
   * 
   * @example
   * polarx.search.x4.xlarge
   */
  instanceSpec?: string;
  /**
   * @remarks
   * The number of data nodes for PolarDBX Search. The value must be a positive integer and an integer multiple of the number of selected zones.
   * 
   * This parameter is required.
   * 
   * @example
   * 3
   */
  nodeCount?: number;
  /**
   * @remarks
   * The billing method of the instance. Valid values:
   * 
   * - **PREPAY**: subscription
   * - **POSTPAY**: pay-as-you-go
   * 
   * This parameter is required.
   * 
   * @example
   * PREPAY
   */
  payType?: string;
  /**
   * @remarks
   * The billing cycle. For subscription instances, valid values are Year and Month. For pay-as-you-go instances, the default value is Hour.
   * 
   * @example
   * Month
   */
  period?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The resource group ID. This parameter can be left empty and is not supported.
   * 
   * @example
   * rg-xxxxx
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The storage space per node, in GB. The value must be a positive integer.
   * 
   * @example
   * 20
   */
  storageSpace?: number;
  /**
   * @remarks
   * The storage type. Default value: cloud_auto.
   * 
   * @example
   * cloud_auto
   */
  storageType?: string;
  /**
   * @remarks
   * The topology type. Valid values:
   * 
   * - **1azone**: single active zone.
   * - **3azones**: Three-zone deployment.
   * 
   * @example
   * 3azones
   */
  topologyType?: string;
  /**
   * @remarks
   * The subscription duration. This parameter is valid only for subscription instances. You can specify a duration in months or years.
   * 
   * > If Period is set to Year, valid values are 1, 2, and 3.
   * 
   * @example
   * 1
   */
  usedTime?: number;
  /**
   * @remarks
   * The VPC ID.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc-*****
   */
  VPCId?: string;
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * This parameter is required.
   * 
   * @example
   * vsw-*********
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The secondary zone. This parameter is required when TopologyType is set to 3azones, and the value must be different from other zones.
   * 
   * @example
   * cn-hangzhou-i
   */
  zone2?: string;
  /**
   * @remarks
   * The third active zone. This parameter is required for a Three-zone deployment when TopologyType is set to 3azones, and the value must be different from other active zones.
   * 
   * @example
   * cn-hangzhou-j
   */
  zone3?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing-h
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      autoRenew: 'AutoRenew',
      clientToken: 'ClientToken',
      DBInstanceDescription: 'DBInstanceDescription',
      DBNodeClass: 'DBNodeClass',
      engineVersion: 'EngineVersion',
      instanceSpec: 'InstanceSpec',
      nodeCount: 'NodeCount',
      payType: 'PayType',
      period: 'Period',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      storageSpace: 'StorageSpace',
      storageType: 'StorageType',
      topologyType: 'TopologyType',
      usedTime: 'UsedTime',
      VPCId: 'VPCId',
      vSwitchId: 'VSwitchId',
      zone2: 'Zone2',
      zone3: 'Zone3',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoRenew: 'boolean',
      clientToken: 'string',
      DBInstanceDescription: 'string',
      DBNodeClass: 'string',
      engineVersion: 'string',
      instanceSpec: 'string',
      nodeCount: 'number',
      payType: 'string',
      period: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      storageSpace: 'number',
      storageType: 'string',
      topologyType: 'string',
      usedTime: 'number',
      VPCId: 'string',
      vSwitchId: 'string',
      zone2: 'string',
      zone3: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

