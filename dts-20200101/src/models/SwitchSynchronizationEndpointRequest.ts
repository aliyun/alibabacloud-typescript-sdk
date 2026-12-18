// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SwitchSynchronizationEndpointRequestEndpoint extends $dara.Model {
  /**
   * @remarks
   * The IP address of the new database.
   * > This parameter is required and available only when **Endpoint.InstanceType** is set to **Express**.
   * 
   * @example
   * 172.15.185.***
   */
  IP?: string;
  /**
   * @remarks
   * The ID of the ECS instance or virtual private cloud (VPC).
   * > - If **Endpoint.InstanceType** is set to **ECS**, specify the ID of the ECS instance.
   * - If **Endpoint.InstanceType** is set to **Express**, specify the ID of the VPC.
   * 
   * This parameter is required.
   * 
   * @example
   * i-bp11haem1kpkhoup****
   */
  instanceId?: string;
  /**
   * @remarks
   * The type of the instance on which the new database is deployed. Valid values:
   * 
   * - **LocalInstance**: a self-managed database with a public IP address.
   * - **ECS**: a self-managed database hosted on an ECS instance.
   * - **Express**: a self-managed database connected over an Express Connect circuit.
   * 
   * This parameter is required.
   * 
   * @example
   * ECS
   */
  instanceType?: string;
  /**
   * @remarks
   * The port that is used to access the new database.
   * 
   * This parameter is required.
   * 
   * @example
   * 3306
   */
  port?: string;
  /**
   * @remarks
   * The instance whose connection information is to be changed. Valid values:
   * 
   * - **Source**: the source instance.
   * - **Destination**: the destination instance.
   * 
   * This parameter is required.
   * 
   * @example
   * Destination
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      IP: 'IP',
      instanceId: 'InstanceId',
      instanceType: 'InstanceType',
      port: 'Port',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      IP: 'string',
      instanceId: 'string',
      instanceType: 'string',
      port: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SwitchSynchronizationEndpointRequestSourceEndpoint extends $dara.Model {
  /**
   * @remarks
   * If the source and destination instances belong to different Alibaba Cloud accounts, you must specify this parameter to indicate the ID of the Alibaba Cloud account to which the source instance belongs.
   * 
   * @example
   * 14069264****
   */
  ownerID?: string;
  /**
   * @remarks
   * If the source and destination instances belong to different Alibaba Cloud accounts, you must specify this parameter to specify the authorization role of the source instance. This way, the Alibaba Cloud account to which the destination instance belongs can access the information about the source instance.
   * > For more information about the permissions required by the role and how to grant the permissions, see [How to configure RAM authorization for data migration or synchronization across Alibaba Cloud accounts](https://help.aliyun.com/document_detail/48468.html).
   * 
   * @example
   * ram-for-dts
   */
  role?: string;
  static names(): { [key: string]: string } {
    return {
      ownerID: 'OwnerID',
      role: 'Role',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ownerID: 'string',
      role: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SwitchSynchronizationEndpointRequest extends $dara.Model {
  endpoint?: SwitchSynchronizationEndpointRequestEndpoint;
  sourceEndpoint?: SwitchSynchronizationEndpointRequestSourceEndpoint;
  /**
   * @remarks
   * The Alibaba Cloud account ID. You do not need to specify this parameter because it will be deprecated.
   * 
   * @example
   * 12323344****
   */
  accountId?: string;
  ownerId?: string;
  /**
   * @remarks
   * The region ID. Specify this parameter to indicate the region where the instance resides. For more information, see [Supported regions](https://help.aliyun.com/document_detail/141033.html).
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-acfmzawhxxc****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The synchronization direction. Valid values:
   * - **Forward**: forward.
   * - **Reverse**: reverse.
   * 
   * > Default value: **Forward**. The value **Reverse** takes effect only when the synchronization topology of the data synchronization instance is two-way synchronization.
   * 
   * @example
   * Forward
   */
  synchronizationDirection?: string;
  /**
   * @remarks
   * Instance ID of the data synchronization instance. You can call the DescribeSynchronizationJobs operation to query instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * dtsexjk1alb116****
   */
  synchronizationJobId?: string;
  static names(): { [key: string]: string } {
    return {
      endpoint: 'Endpoint',
      sourceEndpoint: 'SourceEndpoint',
      accountId: 'AccountId',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      synchronizationDirection: 'SynchronizationDirection',
      synchronizationJobId: 'SynchronizationJobId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpoint: SwitchSynchronizationEndpointRequestEndpoint,
      sourceEndpoint: SwitchSynchronizationEndpointRequestSourceEndpoint,
      accountId: 'string',
      ownerId: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      synchronizationDirection: 'string',
      synchronizationJobId: 'string',
    };
  }

  validate() {
    if(this.endpoint && typeof (this.endpoint as any).validate === 'function') {
      (this.endpoint as any).validate();
    }
    if(this.sourceEndpoint && typeof (this.sourceEndpoint as any).validate === 'function') {
      (this.sourceEndpoint as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

