// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeHyperNodeResponseBodyNodesDisks extends $dara.Model {
  /**
   * @remarks
   * The data packet classification. Valid values:
   * 
   * - **DOWNLINK_PACKET**: downlink packets
   * - **UPLINK_PACKET**: uplink packets
   * 
   * @example
   * DOWNLINK_PACKET
   */
  category?: string;
  /**
   * @remarks
   * The ID of the cloud disk.
   * 
   * @example
   * d-bp1564bcc2306uui4zpk
   */
  diskId?: string;
  /**
   * @remarks
   * Indicates whether the system cloud disk is encrypted. Valid values:
   * - true: The disk is encrypted.
   * - false: The disk is not encrypted.
   * 
   * Default value: false.
   * 
   * 
   * >Notice: When you create a cloud disk from an encrypted snapshot by using a shared encrypted image, you must specify the request parameter Encrypted=true for the cloud disk to ensure that the created cloud disk is encrypted by using the recipient\"s key.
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
   * If the Encrypted parameter is set to true and the KMSKeyId parameter is not specified, the default key is used for encryption, and the KMSKeyId value is returned after the instance is created.
   * - If the cloud disk is created from an unshared encrypted snapshot, the encryption key used for the snapshot is used by default.
   * - If the cloud disk is created from a shared encrypted snapshot, the service key is used by default.
   * - If the cloud disk is created in a region where account-level default encryption for Block Storage is enabled, the specified account-level key is used by default.
   * - In other cases, the service key is used by default.
   * 
   * @example
   * 67d1dc19-663a-447e-9f0c-7bee2d30c8aa
   */
  KMSKeyId?: string;
  /**
   * @remarks
   * The performance level of the ESSD when it is used as the system cloud disk. Valid values:
   * - PL0: A single disk can deliver up to 10,000 random read/write IOPS.
   * - PL1: A single disk can deliver up to 50,000 random read/write IOPS.
   * 
   * @example
   * PL0
   */
  performanceLevel?: string;
  /**
   * @remarks
   * The size of the cloud disk. Unit: GiB.
   * 
   * @example
   * 5
   */
  size?: number;
  /**
   * @remarks
   * The type of the cloud disk. Valid values:
   * 
   * - system: system cloud disk
   * - data: data cloud disk
   * 
   * @example
   * system
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      diskId: 'DiskId',
      encrypted: 'Encrypted',
      KMSKeyId: 'KMSKeyId',
      performanceLevel: 'PerformanceLevel',
      size: 'Size',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      diskId: 'string',
      encrypted: 'boolean',
      KMSKeyId: 'string',
      performanceLevel: 'string',
      size: 'number',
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

export class DescribeHyperNodeResponseBodyNodesNetworks extends $dara.Model {
  /**
   * @remarks
   * The name of the network interface.
   * 
   * @example
   * bond0
   */
  bondName?: string;
  /**
   * @remarks
   * The IP address of the machine in the VPC.
   * 
   * @example
   * 192.168.22.2
   */
  ip?: string;
  static names(): { [key: string]: string } {
    return {
      bondName: 'BondName',
      ip: 'Ip',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bondName: 'string',
      ip: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeHyperNodeResponseBodyNodes extends $dara.Model {
  /**
   * @remarks
   * The cloud disk information.
   */
  disks?: DescribeHyperNodeResponseBodyNodesDisks[];
  /**
   * @remarks
   * The hostname.
   * 
   * @example
   * 457db5ca-241d-11ed-9fd7-acde48001122
   */
  hostname?: string;
  /**
   * @remarks
   * The ID of the image.
   * 
   * @example
   * i190297201669099844192
   */
  imageId?: string;
  /**
   * @remarks
   * The name of the image.
   * 
   * @example
   * Alinux3_x86_gu8xf_P_Host_D3_C7E3_550.127_Legacy_N_241230
   */
  imageName?: string;
  /**
   * @remarks
   * The network information.
   */
  networks?: DescribeHyperNodeResponseBodyNodesNetworks;
  /**
   * @remarks
   * The ID of the node.
   * 
   * @example
   * e01-cn-zvp2tgykr0b
   */
  nodeId?: string;
  /**
   * @remarks
   * The status of the node.
   * 
   * @example
   * Using
   */
  operatingState?: string;
  /**
   * @remarks
   * The status.
   * 
   * @example
   * InProgress
   * 
   * @deprecated
   */
  status?: string;
  /**
   * @remarks
   * The user-defined script.
   * 
   * @example
   * #!/bin/bash
   * uptime
   * echo "aaaaaaa" >> /tmp/ttttttest.sh
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      disks: 'Disks',
      hostname: 'Hostname',
      imageId: 'ImageId',
      imageName: 'ImageName',
      networks: 'Networks',
      nodeId: 'NodeId',
      operatingState: 'OperatingState',
      status: 'Status',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      disks: { 'type': 'array', 'itemType': DescribeHyperNodeResponseBodyNodesDisks },
      hostname: 'string',
      imageId: 'string',
      imageName: 'string',
      networks: DescribeHyperNodeResponseBodyNodesNetworks,
      nodeId: 'string',
      operatingState: 'string',
      status: 'string',
      userData: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.disks)) {
      $dara.Model.validateArray(this.disks);
    }
    if(this.networks && typeof (this.networks as any).validate === 'function') {
      (this.networks as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeHyperNodeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the cluster.
   * 
   * @example
   * i119982311660892626523
   */
  clusterId?: string;
  /**
   * @remarks
   * The name of the cluster.
   * 
   * @example
   * Standard_Cluster
   */
  clusterName?: string;
  /**
   * @remarks
   * The creation time in ISO 8601 format. The Z in the example indicates UTC.
   * 
   * @example
   * 2022-11-30T02:00:00.852Z
   */
  createTime?: string;
  /**
   * @remarks
   * The expiration time in ISO 8601 format.
   * 
   * @example
   * 2125-06-24T16:52:44.318000
   */
  expireTime?: string;
  /**
   * @remarks
   * Indicates whether file system mounting is supported.
   * 
   * @example
   * True
   */
  fileSystemMountEnabled?: boolean;
  /**
   * @remarks
   * The hostname.
   * 
   * @example
   * alywlcb-lingjun-gpu-0025
   */
  hostname?: string;
  /**
   * @remarks
   * The cluster number.
   * 
   * @example
   * A1
   */
  hpnZone?: string;
  /**
   * @remarks
   * The ID of the supernode.
   * 
   * @example
   * e01-cn-zvp2tgykr08
   */
  hyperNodeId?: string;
  /**
   * @remarks
   * The machine type.
   * 
   * @example
   * efg1.nvga1
   */
  machineType?: string;
  /**
   * @remarks
   * The ID of the node group.
   * 
   * @example
   * ng-ec3c96ff0aa4c60d
   */
  nodeGroupId?: string;
  /**
   * @remarks
   * The name of the node group.
   * 
   * @example
   * lisan-nodegroup
   */
  nodeGroupName?: string;
  /**
   * @remarks
   * The list of nodes.
   */
  nodes?: DescribeHyperNodeResponseBodyNodes[];
  /**
   * @remarks
   * The status of the supernode.
   * 
   * @example
   * Using
   */
  operatingState?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * D6058705-1C45-35C9-9461-02504897D4D0
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmxno4vh5****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The status of the node.
   * 
   * @example
   * Operating
   * 
   * @deprecated
   */
  status?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-wulanchabu-c
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      clusterName: 'ClusterName',
      createTime: 'CreateTime',
      expireTime: 'ExpireTime',
      fileSystemMountEnabled: 'FileSystemMountEnabled',
      hostname: 'Hostname',
      hpnZone: 'HpnZone',
      hyperNodeId: 'HyperNodeId',
      machineType: 'MachineType',
      nodeGroupId: 'NodeGroupId',
      nodeGroupName: 'NodeGroupName',
      nodes: 'Nodes',
      operatingState: 'OperatingState',
      requestId: 'RequestId',
      resourceGroupId: 'ResourceGroupId',
      status: 'Status',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      clusterName: 'string',
      createTime: 'string',
      expireTime: 'string',
      fileSystemMountEnabled: 'boolean',
      hostname: 'string',
      hpnZone: 'string',
      hyperNodeId: 'string',
      machineType: 'string',
      nodeGroupId: 'string',
      nodeGroupName: 'string',
      nodes: { 'type': 'array', 'itemType': DescribeHyperNodeResponseBodyNodes },
      operatingState: 'string',
      requestId: 'string',
      resourceGroupId: 'string',
      status: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.nodes)) {
      $dara.Model.validateArray(this.nodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

