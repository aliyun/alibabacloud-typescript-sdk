// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RunRCInstancesRequestCreateAckEdgeParam extends $dara.Model {
  /**
   * @remarks
   * The ID of the destination ACK Edge cluster.
   * 
   * @example
   * c463aaa89e2b84cacacfbf23c4867****
   */
  clusterId?: string;
  /**
   * @remarks
   * The ID of the destination edge node pool in the ACK Edge cluster.
   * 
   * @example
   * np47e018268fb34e2289ff4c4d22b5****
   */
  nodePoolId?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      nodePoolId: 'NodePoolId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      nodePoolId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RunRCInstancesRequestDataDisk extends $dara.Model {
  /**
   * @remarks
   * The category of the data cloud disk. Valid values:
   * 
   * - **cloud_efficiency**: Ultra disk.
   * - **cloud_ssd**: standard SSD.
   * - **cloud_essd** (default): ESSD.
   * - **cloud_auto**: premium performance disk.
   * 
   * @example
   * cloud_essd
   */
  category?: string;
  /**
   * @remarks
   * A reserved parameter. This parameter is not supported.
   * 
   * @example
   * null
   */
  deleteWithInstance?: boolean;
  /**
   * @remarks
   * The mount point of the data cloud disk.
   * 
   * > This parameter is applicable only to full image scenarios. You can set this parameter to the mount point of the data cloud disk in the full image, and modify the corresponding **DataDisk.Size** and **DataDisk.Category** parameters to change the category and size of the data cloud disk in the full image.
   * 
   * @example
   * /dev/xvdb
   */
  device?: string;
  /**
   * @remarks
   * Specifies whether to encrypt the cloud disk. Valid values:
   * - **true**: Yes.
   * - **false** (default): No.
   * 
   * @example
   * false
   */
  encrypted?: string;
  /**
   * @remarks
   * The performance level of the data cloud disk when it is an Enhanced SSD (ESSD). For more information about the performance differences among Enhanced SSDs (ESSDs), see [Enhanced SSDs (ESSDs)](https://help.aliyun.com/document_detail/2859916.html). Valid values:
   * 
   * - **PL0**
   * - **PL1** (default)
   * - **PL2**
   * - **PL3**
   * 
   * @example
   * PL1
   */
  performanceLevel?: string;
  /**
   * @remarks
   * Snapshot size of the data cloud disk. Unit: GiB. Valid values:
   * 
   * - cloud_efficiency: 20 to 32,768.
   * - cloud_ssd: 20 to 32,768.
   * - cloud_auto: 1 to 65,536.
   * - cloud_essd: The valid values vary based on the value of **DataDisk.PerformanceLevel**.
   *   - PL0: 1 to 65,536.
   *   - PL1: 20 to 65,536.
   *   - PL2: 461 to 65,536.
   *   - PL3: 1,261 to 65,536.
   * 
   * If you specify the **DataDisk.SnapshotId** parameter and snapshot size of the snapshot specified by this parameter is larger than the value of **DataDisk.Size**, the created cloud disk has the same size as the snapshot. If snapshot size of the snapshot is smaller than the value of **DataDisk.Size**, the created cloud disk has snapshot size specified by **DataDisk.Size**.
   * 
   * @example
   * 20
   */
  size?: number;
  /**
   * @remarks
   * The ID of the snapshot used to create the data cloud disk.
   * 
   * - If snapshot size of the snapshot specified by **DataDisk.SnapshotId** is larger than the value of **DataDisk.Size**, the created cloud disk has the same size as the snapshot. If snapshot size of the snapshot is smaller than the value of **DataDisk.Size**, the created cloud disk has snapshot size specified by **DataDisk.Size**.
   * - You cannot use a snapshot to create an elastic ephemeral disk.
   * - Snapshots created on or before July 15, 2013 cannot be used to create cloud disks.
   * 
   * @example
   * s-bp17441ohwka0yuh****
   */
  snapshotId?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      deleteWithInstance: 'DeleteWithInstance',
      device: 'Device',
      encrypted: 'Encrypted',
      performanceLevel: 'PerformanceLevel',
      size: 'Size',
      snapshotId: 'SnapshotId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      deleteWithInstance: 'boolean',
      device: 'string',
      encrypted: 'string',
      performanceLevel: 'string',
      size: 'number',
      snapshotId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RunRCInstancesRequestNetworkOptions extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the Jumbo Frame feature for the instance. Valid values:
   * 
   * false: Disables the Jumbo Frame feature. The maximum transmission unit (MTU) of all ENIs (including the primary ENI and secondary ENIs) on the instance is set to 1500.
   * 
   * true: Enables the Jumbo Frame feature. The MTU of all ENIs (including the primary ENI and secondary ENIs) on the instance is set to 8500.
   * 
   * Default value: false.
   * 
   * Note
   * Only specific instance types of the eighth generation and later support the Jumbo Frame feature. For more information, see ECS instance MTU.
   */
  enableJumboFrame?: boolean;
  static names(): { [key: string]: string } {
    return {
      enableJumboFrame: 'EnableJumboFrame',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enableJumboFrame: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RunRCInstancesRequestSystemDisk extends $dara.Model {
  /**
   * @remarks
   * The category of the system cloud disk. Valid values:
   * 
   * - **cloud_efficiency**: Ultra disk.
   * - **cloud_ssd**: standard SSD.
   * - **cloud_essd** (default): ESSD.
   * - **cloud_auto**: premium performance disk.
   * 
   * @example
   * cloud_essd
   */
  category?: string;
  /**
   * @remarks
   * The performance level of the system cloud disk when it is an Enhanced SSD (ESSD). For more information about the performance differences among Enhanced SSDs (ESSDs), see [Enhanced SSDs (ESSDs)](https://help.aliyun.com/document_detail/2859916.html). Valid values:
   * 
   * - **PL0**
   * - **PL1** (default)
   * - **PL2**
   * - **PL3**
   * 
   * @example
   * PL1
   */
  performanceLevel?: string;
  /**
   * @remarks
   * The size of the system cloud disk. Unit: GiB. The value must be greater than or equal to the size of the image specified by the **ImageId** parameter. Valid values:
   * 
   * - **cloud_efficiency**: 20 to 2048.
   * - **cloud_ssd**: 20 to 2048.
   * - **cloud_auto**: 1 to 2048.
   * - **cloud_essd**: The valid values vary based on the value of **SystemDisk.PerformanceLevel**.
   *   - PL0: 1 to 2048.
   *   - PL1: 20 to 2048.
   *   - PL2: 461 to 2048.
   *   - PL3: 1,261 to 2048.
   * 
   * @example
   * 20
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      performanceLevel: 'PerformanceLevel',
      size: 'Size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      performanceLevel: 'string',
      size: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RunRCInstancesRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key. You can create up to N tag keys at a time. Valid values of N: **1** to **20**. Empty strings are not allowed.
   * 
   * @example
   * Testkey1
   */
  key?: string;
  /**
   * @remarks
   * The tag value that corresponds to the tag key. You can create up to N tag values at a time. Valid values of N: **1** to **20**. Empty strings are allowed.
   * 
   * @example
   * Testvalue1
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RunRCInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * The ACU type.
   * 
   * @example
   * gn8is
   */
  acuType?: string;
  /**
   * @remarks
   * The number of RDS Custom instances to create. This parameter is applicable only when you create multiple RDS Custom instances at a time.
   * 
   * Valid values: **1** to **30**. Default value: **1**.
   * 
   * @example
   * 1
   */
  amount?: number;
  /**
   * @remarks
   * Specifies whether to automatically pay for the order. Valid values:
   * - **true** (default): Automatic payment. You must ensure that your account balance is sufficient.
   * - **false**: The order is generated but no payment is deducted.
   * > If the balance of your payment method is insufficient, you can set the AutoPay parameter to false. In this case, an unpaid order is generated, and you can log on to the ApsaraDB RDS console to complete the payment.
   * 
   * @example
   * true
   */
  autoPay?: boolean;
  /**
   * @remarks
   * Specifies whether to enable auto-renewal for the instance. Valid values:
   * 
   * * **true** (default): Yes.
   * * **false**: No.
   * 
   * @example
   * true
   */
  autoRenew?: boolean;
  /**
   * @remarks
   * Specifies whether to automatically use coupons. Valid values:
   * * **true** (default): Yes.
   * * **false**: No.
   * 
   * > If you use a coupon and then downgrade the instance configuration, the amount deducted by the voucher will not be refunded.
   * 
   * @example
   * true
   */
  autoUseCoupon?: boolean;
  /**
   * @remarks
   * The business information.
   * 
   * @example
   * {"rds_ai_app":"true"}
   */
  businessInfo?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the token, but you must ensure that the token is unique among different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * ETnLKlblzczshOTUbOCz****
   */
  clientToken?: string;
  /**
   * @remarks
   * The information about the ACK Edge cluster.
   */
  createAckEdgeParam?: RunRCInstancesRequestCreateAckEdgeParam;
  /**
   * @remarks
   * A reserved parameter. This parameter is not supported.
   * 
   * @example
   * None
   */
  createExtraParam?: string;
  /**
   * @remarks
   * Specifies whether the instance is allowed to be added to an ACK cluster. When the parameter is set to **1**, the created instance can be added to an ACK cluster by calling the **AttachRCInstances** API operation, which enables efficient management of containerized applications.
   * 
   * - **1**: Yes.
   * - **0** (default): No.
   * 
   * @example
   * 0
   */
  createMode?: string;
  /**
   * @remarks
   * The list of data cloud disks.
   */
  dataDisk?: RunRCInstancesRequestDataDisk[];
  /**
   * @remarks
   * Specifies whether to enable release protection. Valid values:
   * * **true**: Enabled.
   * * **false** (default): Disabled.
   * 
   * @example
   * false
   */
  deletionProtection?: boolean;
  /**
   * @remarks
   * The ID of the deployment set.
   * 
   * @example
   * ds-uf6670sipmph********
   */
  deploymentSetId?: string;
  /**
   * @remarks
   * The description of the instance. The description must be 2 to 256 characters in length and cannot start with http:// or https://.
   * 
   * @example
   * Instance_Description
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run before creating the instance. Valid values:
   * * **true**: Performs a dry run without creating the instance. The check items include the request parameters, request format, service limits, and available resources.
   * * **false** (default): Sends a normal request and creates the instance directly after the request passes the check.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The hostname of the instance. The hostname must be 2 to 64 characters in length.
   * 
   * - It can be separated into multiple segments by periods (.). Each segment can contain letters, digits, and hyphens (-).
   * - It cannot start or end with a period (.) or a hyphen (-), and cannot contain consecutive periods (.) or hyphens (-).
   * 
   * @example
   * testHost1
   */
  hostName?: string;
  /**
   * @remarks
   * The ID of the image used by the instance.
   * 
   * @example
   * image-dsvjzw2ii8n4******
   */
  imageId?: string;
  /**
   * @remarks
   * The billing method of the instance. Valid values:
   * * **Prepaid**: Subscription.
   * * **Postpaid**: Pay-as-you-go.
   * 
   * @example
   * Prepaid
   */
  instanceChargeType?: string;
  /**
   * @remarks
   * The name must be 2 to 128 characters in length. It must start with a letter or a Chinese character, and can contain letters, Chinese characters, digits, periods (.), underscores (_), colons (:), and hyphens (-). The default value is the instance ID. When you create multiple RDS Custom instances, you can specify sequential instance names in batches. The names can contain square brackets ([]) and commas (,). For more information, see [Create an RDS Custom instance](https://www.alibabacloud.com/help/en/rds/apsaradb-rds-for-mysql/create-an-rds-custom-instance#00481f9ba381u).
   * 
   * @example
   * rc-node-[99,1]-rchost
   */
  instanceName?: string;
  /**
   * @remarks
   * The instance type. For more information about the instance types supported by RDS Custom instances, see [RDS Custom instance types](https://help.aliyun.com/document_detail/2844823.html).
   * 
   * This parameter is required.
   * 
   * @example
   * mysql.i8.large.2cm
   */
  instanceType?: string;
  /**
   * @remarks
   * A reserved parameter. This parameter is not supported.
   * 
   * @example
   * null
   */
  internetChargeType?: string;
  /**
   * @remarks
   * The maximum outbound public bandwidth for Custom for SQL Server. Unit: Mbit/s.
   * 
   * Valid values: 0 to 1024. Default value: 0.
   * 
   * @example
   * 0
   */
  internetMaxBandwidthOut?: number;
  /**
   * @remarks
   * A reserved parameter. This parameter is not supported.
   * 
   * @example
   * null
   */
  ioOptimized?: string;
  /**
   * @remarks
   * The name of the key pair. Only a single name is supported.
   * 
   * @example
   * dell5502
   */
  keyPairName?: string;
  /**
   * @remarks
   * The network-related properties.
   */
  networkOptions?: RunRCInstancesRequestNetworkOptions;
  /**
   * @remarks
   * The password of the instance account. The password must be 8 to 30 characters in length and must contain at least three of the following character types: uppercase letters, lowercase letters, digits, and special characters. Special characters include: `()~!@#$%^&*-_+=|{}[]:;\"<>,.?/`.
   * 
   * @example
   * TestRDS123!
   */
  password?: string;
  /**
   * @remarks
   * Specifies whether to use the password preset in the image. If you specify this parameter, you must leave the Password parameter empty and ensure that the image has a preset password. Default value: false.
   */
  passwordInherit?: boolean;
  /**
   * @remarks
   * The subscription duration of the instance. Default value: **1**.
   * 
   * @example
   * 1
   */
  period?: number;
  /**
   * @remarks
   * The time unit of the billing duration for the subscription billing method. Valid values:
   * - **Year**: Year.
   * - **Month** (default): Month.
   * 
   * @example
   * Month
   */
  periodUnit?: string;
  /**
   * @remarks
   * The private IP address of the instance. When you specify a private IP address for a VPC-connected ECS instance, the IP address must be selected from the idle CIDR block of the vSwitch specified by VSwitchId.
   * 
   * @example
   * `10.1.**.**`
   */
  privateIpAddress?: string;
  /**
   * @remarks
   * The coupon code.
   * 
   * @example
   * 72329885****
   */
  promotionCode?: string;
  /**
   * @remarks
   * The region ID. You can call the DescribeRegions operation to query the region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmy****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The scheduled scaling rule.
   * 
   * @example
   * {"rule":[{"beginTime":"09:00","endTime":"17:00","acu":4}]}
   */
  scheduledRule?: string;
  /**
   * @remarks
   * A reserved parameter. This parameter is not supported.
   * 
   * @example
   * null
   */
  securityEnhancementStrategy?: string;
  /**
   * @remarks
   * The ID of the security group to which the instance belongs. Instances in the same security group can access each other. The maximum number of instances that a security group can contain depends on the security group type. For more information, see the "Security groups" section in [Limits](https://help.aliyun.com/document_detail/25412.html).
   * > The SecurityGroupId parameter determines the network type of the instance. For example, if the network type of the specified security group is VPC, the instance is a VPC-connected instance, and you must also specify the VSwitchId parameter.
   * 
   * @example
   * sg-uf6av412xaxixu******
   */
  securityGroupId?: string;
  /**
   * @remarks
   * The security groups to which the instance is added. You can add the instance to up to 10 security groups.
   * Note: You cannot specify both SecurityGroupId and SecurityGroupIds.N at the same time.
   */
  securityGroupIds?: string[];
  /**
   * @remarks
   * The bidding policy for the pay-as-you-go instance. This parameter takes effect only when the **InstanceChargeType** parameter is set to **PostPaid**. Valid values:
   * 
   * - **NoSpot**: Regular pay-as-you-go instance.
   * - **SpotAsPriceGo**: The system automatically places a bid based on the current market price.
   * 
   * Default value: **NoSpot**.
   * 
   * @example
   * NoSpot
   */
  spotStrategy?: string;
  /**
   * @remarks
   * The form of RDS Custom. Valid values:
   * 
   * - **eni**: Dual ENI.
   * - **edge**: Edge node pool.
   * - **share**: VPC.
   * 
   * @example
   * share
   */
  supportCase?: string;
  /**
   * @remarks
   * The system cloud disk configurations.
   */
  systemDisk?: RunRCInstancesRequestSystemDisk;
  /**
   * @remarks
   * The list of tags.
   */
  tag?: RunRCInstancesRequestTag[];
  /**
   * @remarks
   * The instance user data. The raw data can be up to 32 KB in size.
   * 
   * Do not pass confidential information such as passwords and private keys in plaintext. If you must pass such information, encrypt the information, encode the characters in Base64, and then pass it. Perform decryption inside the instance before use. The following example shows how to transform a script to a Base64 string:
   * 
   * ```
   * echo -n \"#!/bin/sh
   * echo "Hello World"\" | base64 -w 0
   * ```
   * 
   * @example
   * IyEvYmluL3NoCmVjaG8gIkhlbGxvIFdvcmxkLiBUaGUgdGltZSBpcyBub3cgJChkYXRlIC1SKSIhIHwgdGVlIC9yb290L3VzZXJkYXRhX3Rlc3QudHh0
   */
  userData?: string;
  /**
   * @remarks
   * Specifies whether the user data is encoded in Base64.
   * 
   * - **true**: Yes.
   * - **false** (default): No.
   * 
   * @example
   * true
   */
  userDataInBase64?: boolean;
  /**
   * @remarks
   * The ID of the vSwitch to which the target instance belongs. If you create a VPC-connected RDS Custom instance, you must specify the vSwitch ID, and the security group and the vSwitch must belong to the same VPC.
   * > If you configure the VSwitchId parameter, the ZoneId parameter must be set to the zone where the vSwitch resides. You can also leave the ZoneId parameter empty, and the system automatically selects the zone where the specified vSwitch resides.
   * 
   * This parameter is required.
   * 
   * @example
   * vsw-2vcd61ngm890sk****
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The zone ID of the instance. You can call the DescribeZones operation to query the zone list.
   * > If you specify the VSwitchId parameter, the ZoneId parameter must be set to the zone where the vSwitch resides. You can also leave the ZoneId parameter empty, and the system automatically selects the zone where the specified vSwitch resides.
   * 
   * @example
   * cn-beijing-f
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      acuType: 'AcuType',
      amount: 'Amount',
      autoPay: 'AutoPay',
      autoRenew: 'AutoRenew',
      autoUseCoupon: 'AutoUseCoupon',
      businessInfo: 'BusinessInfo',
      clientToken: 'ClientToken',
      createAckEdgeParam: 'CreateAckEdgeParam',
      createExtraParam: 'CreateExtraParam',
      createMode: 'CreateMode',
      dataDisk: 'DataDisk',
      deletionProtection: 'DeletionProtection',
      deploymentSetId: 'DeploymentSetId',
      description: 'Description',
      dryRun: 'DryRun',
      hostName: 'HostName',
      imageId: 'ImageId',
      instanceChargeType: 'InstanceChargeType',
      instanceName: 'InstanceName',
      instanceType: 'InstanceType',
      internetChargeType: 'InternetChargeType',
      internetMaxBandwidthOut: 'InternetMaxBandwidthOut',
      ioOptimized: 'IoOptimized',
      keyPairName: 'KeyPairName',
      networkOptions: 'NetworkOptions',
      password: 'Password',
      passwordInherit: 'PasswordInherit',
      period: 'Period',
      periodUnit: 'PeriodUnit',
      privateIpAddress: 'PrivateIpAddress',
      promotionCode: 'PromotionCode',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      scheduledRule: 'ScheduledRule',
      securityEnhancementStrategy: 'SecurityEnhancementStrategy',
      securityGroupId: 'SecurityGroupId',
      securityGroupIds: 'SecurityGroupIds',
      spotStrategy: 'SpotStrategy',
      supportCase: 'SupportCase',
      systemDisk: 'SystemDisk',
      tag: 'Tag',
      userData: 'UserData',
      userDataInBase64: 'UserDataInBase64',
      vSwitchId: 'VSwitchId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acuType: 'string',
      amount: 'number',
      autoPay: 'boolean',
      autoRenew: 'boolean',
      autoUseCoupon: 'boolean',
      businessInfo: 'string',
      clientToken: 'string',
      createAckEdgeParam: RunRCInstancesRequestCreateAckEdgeParam,
      createExtraParam: 'string',
      createMode: 'string',
      dataDisk: { 'type': 'array', 'itemType': RunRCInstancesRequestDataDisk },
      deletionProtection: 'boolean',
      deploymentSetId: 'string',
      description: 'string',
      dryRun: 'boolean',
      hostName: 'string',
      imageId: 'string',
      instanceChargeType: 'string',
      instanceName: 'string',
      instanceType: 'string',
      internetChargeType: 'string',
      internetMaxBandwidthOut: 'number',
      ioOptimized: 'string',
      keyPairName: 'string',
      networkOptions: RunRCInstancesRequestNetworkOptions,
      password: 'string',
      passwordInherit: 'boolean',
      period: 'number',
      periodUnit: 'string',
      privateIpAddress: 'string',
      promotionCode: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      scheduledRule: 'string',
      securityEnhancementStrategy: 'string',
      securityGroupId: 'string',
      securityGroupIds: { 'type': 'array', 'itemType': 'string' },
      spotStrategy: 'string',
      supportCase: 'string',
      systemDisk: RunRCInstancesRequestSystemDisk,
      tag: { 'type': 'array', 'itemType': RunRCInstancesRequestTag },
      userData: 'string',
      userDataInBase64: 'boolean',
      vSwitchId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    if(this.createAckEdgeParam && typeof (this.createAckEdgeParam as any).validate === 'function') {
      (this.createAckEdgeParam as any).validate();
    }
    if(Array.isArray(this.dataDisk)) {
      $dara.Model.validateArray(this.dataDisk);
    }
    if(this.networkOptions && typeof (this.networkOptions as any).validate === 'function') {
      (this.networkOptions as any).validate();
    }
    if(Array.isArray(this.securityGroupIds)) {
      $dara.Model.validateArray(this.securityGroupIds);
    }
    if(this.systemDisk && typeof (this.systemDisk as any).validate === 'function') {
      (this.systemDisk as any).validate();
    }
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

