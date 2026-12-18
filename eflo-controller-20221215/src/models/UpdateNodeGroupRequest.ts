// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateNodeGroupRequestNetworkOptions extends $dara.Model {
  /**
   * @remarks
   * The group-level jumbo frame settings. If the instance type supports jumbo frames, you can enable or disable jumbo frames. If the instance type does not support jumbo frames, explicitly passing true or false is rejected and a 400 InvalidParameter error is returned. You can call ListMachineNetworkInfo to check whether the instance type supports jumbo frames. The modification takes effect only on nodes that are added to the group later. Existing nodes are not affected.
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

export class UpdateNodeGroupRequestSystemDisk extends $dara.Model {
  /**
   * @remarks
   * The type of the system cloud disk.
   * 
   * @example
   * cloud_essd
   */
  category?: string;
  /**
   * @remarks
   * Specifies whether to encrypt the system cloud disk. Valid values:
   * - true: Encrypts the system cloud disk.
   * - false: Does not encrypt the system cloud disk.
   * 
   * Default value: false.
   * 
   * 
   * >Notice: When you use a shared encrypted image to create a cloud disk based on an encrypted snapshot, you must specify the request parameter Encrypted=true for the cloud disk. This ensures that the created cloud disk uses the key of the recipient account.
   * 
   * > System cloud disk encryption during instance creation is not active in Hong Kong (China) Zone D and Singapore Zone A.
   * 
   * @example
   * false
   */
  encrypted?: boolean;
  /**
   * @remarks
   * The KMS key ID corresponding to the system cloud disk.
   * 
   * If the Encrypted Settings is set to true but KMSKeyId is not specified, the default key is used for encryption, and the KMSKeyId value is returned after the instance is created.
   * - If the cloud disk is created from an unshared encrypted snapshot, the encryption key used by the snapshot is used by default.
   * - If the cloud disk is created from a shared encrypted snapshot, the service key is used by default.
   * - If the cloud disk is created in a region where account-level default encryption for Block Storage is enabled, the specified account-level key is used by default.
   * - In other cases, the service key is used by default.
   * 
   * @example
   * de1a73c4-9590-45da-8859-d39b5ec4751e
   */
  KMSKeyId?: string;
  /**
   * @remarks
   * The performance level.
   * 
   * @example
   * PL1
   */
  performanceLevel?: string;
  /**
   * @remarks
   * The size of the disk.
   * 
   * @example
   * 100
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

export class UpdateNodeGroupRequest extends $dara.Model {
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
   * The default image ID of the node group. If you do not specify this parameter, the image ID remains unchanged.
   * 
   * @example
   * i1232142432432
   */
  imageId?: string;
  /**
   * @remarks
   * The name of the key pair.
   * 
   * @example
   * test
   */
  keyPairName?: string;
  /**
   * @remarks
   * The logon password for the machines in the node group.
   * 
   * @example
   * Password
   */
  loginPassword?: string;
  /**
   * @remarks
   * The network property settings.
   */
  networkOptions?: UpdateNodeGroupRequestNetworkOptions;
  /**
   * @remarks
   * The name of the node group.
   * 
   * @example
   * test-update
   */
  newNodeGroupName?: string;
  /**
   * @remarks
   * The ID of the node group.
   * 
   * @example
   * i120021051733814190732
   */
  nodeGroupId?: string;
  /**
   * @remarks
   * The name of the RAM role for the node. You can call the ListRoles operation of RAM to query the RAM roles that you have created. The trusted entity of the role must be Lingjun Intelligent Computing.
   * <warning>Submitting an empty string "" clears the RAM role of the node group.</warning>
   * 
   * @example
   * xianwen-test-ram-role
   */
  ramRoleName?: string;
  /**
   * @remarks
   * The system cloud disk configuration.
   */
  systemDisk?: UpdateNodeGroupRequestSystemDisk;
  /**
   * @remarks
   * The custom executable shell script. The script must be Base64-encoded. The maximum size of the raw data is 16 KB.
   * 
   * @example
   * ZWNobyBoZWxsbyBlY3Mh
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      fileSystemMountEnabled: 'FileSystemMountEnabled',
      imageId: 'ImageId',
      keyPairName: 'KeyPairName',
      loginPassword: 'LoginPassword',
      networkOptions: 'NetworkOptions',
      newNodeGroupName: 'NewNodeGroupName',
      nodeGroupId: 'NodeGroupId',
      ramRoleName: 'RamRoleName',
      systemDisk: 'SystemDisk',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileSystemMountEnabled: 'boolean',
      imageId: 'string',
      keyPairName: 'string',
      loginPassword: 'string',
      networkOptions: UpdateNodeGroupRequestNetworkOptions,
      newNodeGroupName: 'string',
      nodeGroupId: 'string',
      ramRoleName: 'string',
      systemDisk: UpdateNodeGroupRequestSystemDisk,
      userData: 'string',
    };
  }

  validate() {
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

