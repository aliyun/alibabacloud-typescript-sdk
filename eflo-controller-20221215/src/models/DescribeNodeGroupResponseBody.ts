// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNodeGroupResponseBodyNetworkInterface extends $dara.Model {
  /**
   * @remarks
   * The communication mode of the network interface. Valid values: Standard: uses the TCP communication mode. HighPerformance: enables the Elastic RDMA Interface (ERI) and uses the RDMA communication mode.
   * 
   * @example
   * Standard
   */
  networkInterfaceTrafficMode?: string;
  /**
   * @remarks
   * The type of the elastic network interface (ENI). Valid value: Primary: primary ENI.
   * 
   * @example
   * Primary
   */
  networkInterfaceType?: string;
  /**
   * @remarks
   * The number of queue pairs for the RDMA network interface. If you want to attach multiple RDMA network interfaces to the instance, we recommend that you manually specify the QueuePairNumber for each network interface based on the maximum QueuePairNumber supported by the instance type and the planned number of network interfaces. Ensure that the total number of queue pairs for all network interfaces does not exceed the maximum value allowed for the instance type. Call the DescribeNodeType operation to view the upper limit of the instance type.
   * 
   * @example
   * 120
   */
  queuePairNumber?: number;
  static names(): { [key: string]: string } {
    return {
      networkInterfaceTrafficMode: 'NetworkInterfaceTrafficMode',
      networkInterfaceType: 'NetworkInterfaceType',
      queuePairNumber: 'QueuePairNumber',
    };
  }

  static types(): { [key: string]: any } {
    return {
      networkInterfaceTrafficMode: 'string',
      networkInterfaceType: 'string',
      queuePairNumber: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNodeGroupResponseBodyNetworkOptions extends $dara.Model {
  /**
   * @remarks
   * Specifies whether jumbo frames are enabled for the current group. If the machine type supports jumbo frames, the value is determined based on whether jumbo frames are enabled for the group. If jumbo frames are not configured for the group, the cluster configuration is returned. If the machine type does not support jumbo frames, false is returned.
   * 
   * @example
   * true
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

export class DescribeNodeGroupResponseBodySystemDisk extends $dara.Model {
  /**
   * @remarks
   * The category of the cloud disk.
   * 
   * @example
   * system
   */
  category?: string;
  /**
   * @remarks
   * Specifies whether the system cloud disk is encrypted. Valid values:
   * - true: The system cloud disk is encrypted.
   * - false: The system cloud disk is not encrypted.
   * 
   * Default value: false.
   * 
   * 
   * >Notice: When you use a shared encrypted image to create a cloud disk based on an encrypted snapshot, you must set the Encrypted request parameter to true for the cloud disk. This ensures that the created cloud disk uses the key of the recipient account.
   * 
   * > System cloud disk encryption during instance creation is not supported in Hong Kong (China) Zone D and Singapore Zone A.
   * 
   * @example
   * false
   */
  encrypted?: boolean;
  /**
   * @remarks
   * The KMS key ID corresponding to the system cloud disk.
   * 
   * If Encrypted is set to true and KMSKeyId is not specified, the default key is used for encryption, and the KMSKeyId value is returned after the instance is created.
   * - If the cloud disk is created from a non-shared encrypted snapshot, the encryption key used by the snapshot is used by default.
   * - If the cloud disk is created from a shared encrypted snapshot, the service key is used by default.
   * - If the cloud disk is created in a region where account-level default encryption for Elastic Block Storage (EBS) is enabled, the specified account-level key is used by default.
   * - In other cases, the service key is used by default.
   * 
   * @example
   * 2d504554-333a-47c8-8d98-de36a23a1a4f
   */
  KMSKeyId?: string;
  /**
   * @remarks
   * The performance level settings when an ESSD is used as the system cloud disk. Valid values:
   * - PL0: A single ESSD can deliver up to 10,000 random read/write IOPS.
   * - PL1: A single ESSD can deliver up to 50,000 random read/write IOPS.
   * 
   * @example
   * PL0
   */
  performanceLevel?: string;
  /**
   * @remarks
   * The size of the system cloud disk. Unit: GiB. Valid values:
   * 
   * - Ultra disk: 20 to 500.
   * - ESSD:
   *   - PL0: 1 to 2048.
   *   - PL1: 20 to 2048.
   *   - PL2: 461 to 2048.
   *   - PL3: 1261 to 2048.
   * - ESSD AutoPL: 1 to 2048.
   * - Other cloud disk types: 20 to 2048.
   * 
   * Default value: the maximum value between 20 and the size of the image specified by the ImageId parameter.
   * 
   * @example
   * 1024
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      encrypted: 'Encrypted',
      KMSKeyId: 'KMSKeyId',
      performanceLevel: 'PerformanceLevel',
      size: 'Size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      encrypted: 'boolean',
      KMSKeyId: 'string',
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

export class DescribeNodeGroupResponseBody extends $dara.Model {
  /**
   * @remarks
   * The zone.
   * 
   * @example
   * cn-wulanchabu-a
   */
  az?: string;
  /**
   * @remarks
   * The ID of the cluster.
   * 
   * @example
   * i111987311754895199538
   */
  clusterId?: string;
  /**
   * @remarks
   * The name of the cluster.
   * 
   * @example
   * aliyun-basic-cluster
   */
  clusterName?: string;
  /**
   * @remarks
   * The creation time. The time follows the ISO 8601 standard.
   * 
   * @example
   * 2025-07-07T17:19:42.980000
   */
  createTime?: string;
  /**
   * @remarks
   * Specifies whether file storage mounting is supported.
   * 
   * @example
   * True
   */
  fileSystemMountEnabled?: boolean;
  /**
   * @remarks
   * The ID of the image.
   * 
   * @example
   * i190720111752146430748
   */
  imageId?: string;
  /**
   * @remarks
   * The name of the image.
   * 
   * @example
   * Alinux3_x86_5.10.134-16.3_NV_RunC_D3_E3C7_570.133.20_V1.0_250428
   */
  imageName?: string;
  /**
   * @remarks
   * The name of the key pair.
   * 
   * @example
   * k8s-key
   */
  keyPairName?: string;
  /**
   * @remarks
   * Valid values:
   * - password: The current group supports only password logon. 
   * - keypair: The current group supports only key pair logon. 
   * - both: The current group supports both password and key pair logon.
   * 
   * If this parameter is empty, no logon method is configured for the group.
   * 
   * @example
   * password
   */
  loginType?: string;
  /**
   * @remarks
   * The machine type.
   * 
   * @example
   * efg2.NH2cn
   */
  machineType?: string;
  /**
   * @remarks
   * The network interface parameters.
   */
  networkInterface?: DescribeNodeGroupResponseBodyNetworkInterface[];
  /**
   * @remarks
   * The network attribute configurations.
   */
  networkOptions?: DescribeNodeGroupResponseBodyNetworkOptions;
  /**
   * @remarks
   * The number of nodes.
   * 
   * @example
   * 1
   */
  nodeCount?: string;
  /**
   * @remarks
   * The description of the node group.
   * 
   * @example
   * lingjun alinux node group
   */
  nodeGroupDescription?: string;
  /**
   * @remarks
   * The ID of the node group.
   * 
   * @example
   * i120982301752461697971
   */
  nodeGroupId?: string;
  /**
   * @remarks
   * The name of the node group.
   * 
   * @example
   * test-ack
   */
  nodeGroupName?: string;
  /**
   * @remarks
   * The name of the node RAM role. You can call the ListRoles operation of Resource Access Management (RAM) to query the node RAM roles that you have created.
   * 
   * @example
   * xianwen-test-ram-role
   */
  ramRoleName?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 83896080-59E3-5775-BDDC-8084691C3D96
   */
  requestId?: string;
  /**
   * @remarks
   * The system cloud disk information.
   */
  systemDisk?: DescribeNodeGroupResponseBodySystemDisk;
  /**
   * @remarks
   * The update time. The time follows the ISO 8601 standard.
   * 
   * @example
   * 2025-08-20T11:18:11.164000
   */
  updateTime?: string;
  /**
   * @remarks
   * The custom user data script.
   * 
   * @example
   * #!/bin/bash
   * uptime
   * echo "aaaaaaa" >> /tmp/tttest.sh
   */
  userData?: string;
  /**
   * @remarks
   * Specifies whether GPU virtualization and splitting are supported.
   * 
   * @example
   * False
   */
  virtualGpuEnabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      az: 'Az',
      clusterId: 'ClusterId',
      clusterName: 'ClusterName',
      createTime: 'CreateTime',
      fileSystemMountEnabled: 'FileSystemMountEnabled',
      imageId: 'ImageId',
      imageName: 'ImageName',
      keyPairName: 'KeyPairName',
      loginType: 'LoginType',
      machineType: 'MachineType',
      networkInterface: 'NetworkInterface',
      networkOptions: 'NetworkOptions',
      nodeCount: 'NodeCount',
      nodeGroupDescription: 'NodeGroupDescription',
      nodeGroupId: 'NodeGroupId',
      nodeGroupName: 'NodeGroupName',
      ramRoleName: 'RamRoleName',
      requestId: 'RequestId',
      systemDisk: 'SystemDisk',
      updateTime: 'UpdateTime',
      userData: 'UserData',
      virtualGpuEnabled: 'VirtualGpuEnabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      az: 'string',
      clusterId: 'string',
      clusterName: 'string',
      createTime: 'string',
      fileSystemMountEnabled: 'boolean',
      imageId: 'string',
      imageName: 'string',
      keyPairName: 'string',
      loginType: 'string',
      machineType: 'string',
      networkInterface: { 'type': 'array', 'itemType': DescribeNodeGroupResponseBodyNetworkInterface },
      networkOptions: DescribeNodeGroupResponseBodyNetworkOptions,
      nodeCount: 'string',
      nodeGroupDescription: 'string',
      nodeGroupId: 'string',
      nodeGroupName: 'string',
      ramRoleName: 'string',
      requestId: 'string',
      systemDisk: DescribeNodeGroupResponseBodySystemDisk,
      updateTime: 'string',
      userData: 'string',
      virtualGpuEnabled: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.networkInterface)) {
      $dara.Model.validateArray(this.networkInterface);
    }
    if(this.networkOptions && typeof (this.networkOptions as any).validate === 'function') {
      (this.networkOptions as any).validate();
    }
    if(this.systemDisk && typeof (this.systemDisk as any).validate === 'function') {
      (this.systemDisk as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

