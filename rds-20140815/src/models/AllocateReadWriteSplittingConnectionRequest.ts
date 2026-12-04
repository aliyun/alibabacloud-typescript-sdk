// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AllocateReadWriteSplittingConnectionRequest extends $dara.Model {
  /**
   * @remarks
   * The prefix of the read-only endpoint. The prefix must be unique and can contain only lowercase letters and hyphens. It must start with a letter and be up to 30 characters in length.
   * 
   * > By default, the prefix consists of the instance name followed by "rw".
   * 
   * @example
   * rr-m5e****-rw.mysql.rds.aliyuncs.com
   */
  connectionStringPrefix?: string;
  /**
   * @remarks
   * Instance ID of the primary instance. You can call the DescribeDBInstances operation to query instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-uf6wjk5****
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The read weight distribution mode. Valid values:
   * 
   * - **Standard**: automatic distribution based on instance specifications
   * - **Custom**: custom weight distribution
   * 
   * @example
   * Standard
   */
  distributionType?: string;
  /**
   * @remarks
   * The latency threshold. Valid values: 0 to 7200. Unit: seconds. Default value: 30.
   * 
   * > When the latency of a read-only instance exceeds this threshold, read traffic is not routed to the instance.
   * 
   * @example
   * 30
   */
  maxDelayTime?: string;
  /**
   * @remarks
   * The network type of the read-only endpoint. Valid values:
   * 
   * - **Internet**: public network
   * - **Intranet**: internal network
   * 
   * > Default value: Intranet. The internal network type is consistent with that of the primary instance.
   * 
   * @example
   * Intranet
   */
  netType?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The port of the read-only endpoint. Valid values: 1000 to 5999. Default value: 1433.
   * 
   * @example
   * 1433
   */
  port?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The read weight distribution, which specifies the ratio of read requests routed to the primary and read-only instances. The value must be a multiple of 100. Maximum value: 10000.
   * 
   * * Format for ApsaraDB RDS instances: `{"<Read-only instance ID>":<Weight>,"master":<Weight>,"slave":<Weight>}`
   * * Format for ApsaraDB MyBase instances: `[{"instanceName":"<Primary instance ID>","weight":<Weight>,"role":"master"},{"instanceName":"<Primary instance ID>","weight":<Weight>,"role":"slave"},{"instanceName":"<Read-only instance ID>","weight":<Weight>,"role":"master"}]`
   * 
   * > - If **DistributionType** is set to **Custom**, this parameter is required.
   * > - If **DistributionType** is set to **Standard**, this parameter is invalid.
   * 
   * @example
   * {
   *       "rm-bp1****": 800,
   *       "master": 400,
   *       "slave": 400
   * }
   */
  weight?: string;
  static names(): { [key: string]: string } {
    return {
      connectionStringPrefix: 'ConnectionStringPrefix',
      DBInstanceId: 'DBInstanceId',
      distributionType: 'DistributionType',
      maxDelayTime: 'MaxDelayTime',
      netType: 'NetType',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      port: 'Port',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      weight: 'Weight',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectionStringPrefix: 'string',
      DBInstanceId: 'string',
      distributionType: 'string',
      maxDelayTime: 'string',
      netType: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      port: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      weight: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

