// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyInstanceAttributeRequestCpuOptions extends $dara.Model {
  /**
   * @remarks
   * The number of CPU cores. This parameter does not support custom settings and can only use the default value.
   * 
   * <props="china">Default value: See [Customize CPU options](https://help.aliyun.com/document_detail/145895.html).
   * 
   * @example
   * 2
   */
  core?: number;
  /**
   * @remarks
   * The number of threads per core. The number of vCPUs of the ECS instance is calculated by using the following formula: Number of vCPUs = Value of CpuOptions.Core × Value of CpuOptions.ThreadsPerCore.
   * 
   * - A value of 1 for CpuOptions.ThreadsPerCore indicates that CPU hyper-threading is disabled.
   * 
   * - Only specific instance types support the configuration of the number of threads per core.
   * 
   * <props="china">Valid values and default value: See [Customize CPU options](https://help.aliyun.com/document_detail/145895.html).
   * 
   * @example
   * 2
   */
  threadsPerCore?: number;
  /**
   * @remarks
   * The CPU topology type of the instance. Valid values:
   * 
   * - ContinuousCoreToHTMapping: In the CPU topology of the instance, the hyper-threads (HTs) of the same core are continuous.
   * - DiscreteCoreToHTMapping: The HTs of the same core are discrete.
   * 
   * Default value: none.
   * 
   * Take note of the following item when you use this parameter:
   * - The instance must be in the Stopped state.
   * 
   * > Only specific instance types support this parameter. For more information about the supported instance types, see [View and modify the CPU topology structure](https://help.aliyun.com/document_detail/2636059.html).
   * 
   * @example
   * DiscreteCoreToHTMapping
   */
  topologyType?: string;
  /**
   * @remarks
   * The list of allowed CPU platforms. This field is valid only for cross-platform instance types, which currently include only e instances.
   * 
   * @example
   * ["intel"]
   */
  allowedCpuPlatforms?: string[];
  /**
   * @remarks
   * > This parameter is in invitational preview and is not available.
   * 
   * @example
   * enabled
   */
  nestedVirtualization?: string;
  static names(): { [key: string]: string } {
    return {
      core: 'Core',
      threadsPerCore: 'ThreadsPerCore',
      topologyType: 'TopologyType',
      allowedCpuPlatforms: 'AllowedCpuPlatforms',
      nestedVirtualization: 'NestedVirtualization',
    };
  }

  static types(): { [key: string]: any } {
    return {
      core: 'number',
      threadsPerCore: 'number',
      topologyType: 'string',
      allowedCpuPlatforms: { 'type': 'array', 'itemType': 'string' },
      nestedVirtualization: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.allowedCpuPlatforms)) {
      $dara.Model.validateArray(this.allowedCpuPlatforms);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModifyInstanceAttributeRequestPrivateDnsNameOptions extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the resolution of instance ID-based domain names to IPv6 addresses. Valid values:
   *  
   * - true: enables the resolution.
   * - false: disables the resolution.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  enableInstanceIdDnsAAAARecord?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the resolution of instance ID-based domain names to IPv4 addresses. Valid values:
   *  
   * - true: enables the resolution.
   * - false: disables the resolution.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  enableInstanceIdDnsARecord?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the resolution of IP-based domain names to IPv4 addresses. Valid values:
   * - true: enables the resolution.
   * - false: disables the resolution.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  enableIpDnsARecord?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the reverse resolution of IPv4 addresses to IP-based domain names. Valid values:
   * - true: enables the resolution.
   * - false: disables the resolution.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  enableIpDnsPtrRecord?: boolean;
  /**
   * @remarks
   * The hostname type. Valid values:
   * 
   * - Custom: custom hostname.
   * - IpBased: IP-based hostname.
   * - InstanceIdBased: instance ID-based hostname.
   * 
   * Default value: Custom.
   * 
   * @example
   * Custom
   */
  hostnameType?: string;
  static names(): { [key: string]: string } {
    return {
      enableInstanceIdDnsAAAARecord: 'EnableInstanceIdDnsAAAARecord',
      enableInstanceIdDnsARecord: 'EnableInstanceIdDnsARecord',
      enableIpDnsARecord: 'EnableIpDnsARecord',
      enableIpDnsPtrRecord: 'EnableIpDnsPtrRecord',
      hostnameType: 'HostnameType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enableInstanceIdDnsAAAARecord: 'boolean',
      enableInstanceIdDnsARecord: 'boolean',
      enableIpDnsARecord: 'boolean',
      enableIpDnsPtrRecord: 'boolean',
      hostnameType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModifyInstanceAttributeRequestRemoteConnectionOptions extends $dara.Model {
  /**
   * @remarks
   * > This parameter is in invitational preview and is not available.
   * 
   * @example
   * hide
   */
  password?: string;
  /**
   * @remarks
   * > This parameter is in invitational preview and is not available.
   * 
   * @example
   * hide
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      password: 'Password',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      password: 'string',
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

export class ModifyInstanceAttributeRequest extends $dara.Model {
  cpuOptions?: ModifyInstanceAttributeRequestCpuOptions;
  /**
   * @remarks
   * The performance mode of the burstable instance. Valid values:
   * 
   * - Standard: standard mode.
   * - Unlimited: unlimited mode.
   * 
   * For more information about the performance modes of burstable instances, see [Overview of burstable instances](https://help.aliyun.com/document_detail/59977.html).
   * 
   * @example
   * Standard
   */
  creditSpecification?: string;
  /**
   * @remarks
   * The release protection attribute of the instance. Specifies whether the instance can be released from the ECS console or by calling the [DeleteInstance](https://help.aliyun.com/document_detail/25507.html) operation.
   * 
   * > This attribute applies only to pay-as-you-go instances and restricts only manual release operations. It does not take effect on system release operations.
   * 
   * @example
   * false
   */
  deletionProtection?: boolean;
  /**
   * @remarks
   * The instance description. The description must be 2 to 256 characters in length and can contain letters and Chinese characters. It cannot start with http:// or https://.
   * 
   * @example
   * testInstanceDescription
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether to enable the Jumbo Frame communication mode for the instance MTU. Valid values:
   * 
   * - true: enables the Jumbo Frame communication mode.
   * - false: disables the Jumbo Frame communication mode.
   * 
   * Take note of the following items when you use this parameter:
   * - The instance must be in the Running or Stopped state.
   * - The instance must be an ECS instance in a virtual private cloud (VPC).
   * - After you enable the Jumbo Frame feature, the MTU value of the instance is changed to 8500. After you disable the feature, the MTU value is rolled back to 1500.
   * Only specific instance types support the Jumbo Frame feature. For more information, see [ECS instance MTU](https://help.aliyun.com/document_detail/200512.html).
   * 
   * @example
   * false
   */
  enableJumboFrame?: boolean;
  /**
   * @remarks
   * Specifies whether to enable VPC network traffic encryption. Valid values:
   * 
   * - true: enables VPC network traffic encryption.
   * - false: disables VPC network traffic encryption.
   * > This parameter is in invitational preview and is not available.
   * 
   * @example
   * true
   */
  enableNetworkEncryption?: boolean;
  /**
   * @remarks
   * The hostname of the operating system. Take note of the following items when you use this parameter:
   * 
   * - The instance cannot be in the Pending or Starting state. Otherwise, the hostname and the /etc/hosts configuration may become invalid. You can call the [DescribeInstances](https://help.aliyun.com/document_detail/25506.html) operation to query the current state of the instance.
   * 
   * - The new hostname takes effect after you restart the instance. You can restart the instance in the ECS console (for more information, see [Restart an instance](https://help.aliyun.com/document_detail/25440.html)) or by calling the [RebootInstance](https://help.aliyun.com/document_detail/25502.html) operation. Restarting the instance from within the operating system does not take effect.
   * 
   * The hostname is subject to the following limits based on the operating system:
   * 
   * - Windows Server: The hostname must be 2 to 15 characters in length and can contain uppercase letters, lowercase letters, digits, and hyphens (-). It cannot start or end with a hyphen (-), contain consecutive hyphens (-), or contain only digits.
   * 
   * - Other operating systems such as Linux: The hostname must be 2 to 64 characters in length. You can use periods (.) to separate the hostname into multiple segments. Each segment can contain uppercase letters, lowercase letters, digits, and hyphens (-). Consecutive periods (.) or hyphens (-) are not allowed. The hostname cannot start or end with a period (.) or a hyphen (-).
   * 
   * @example
   * testHostName
   */
  hostName?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * i-bp67acfmxazb4ph****
   */
  instanceId?: string;
  /**
   * @remarks
   * The instance name. The name must be 2 to 128 characters in length and can contain letters and Chinese characters. It must start with a letter or a Chinese character and cannot start with http:// or https://. It can contain digits, colons (:), underscores (_), and hyphens (-).
   * 
   * @example
   * testInstanceName
   */
  instanceName?: string;
  /**
   * @remarks
   * The number of queues for the primary network interface controller (NIC). Take note of the following items when you use this parameter:
   * - The instance must be in the Stopped state.
   * - The value cannot exceed the maximum number of queues per NIC allowed for the instance type. The total number of queues for all NICs of the instance cannot exceed the total queue quota allowed for the instance type. You can call the [DescribeInstanceTypes](https://help.aliyun.com/document_detail/25620.html) operation to query the maximum number of queues per NIC and the total queue quota for the instance type.
   * - If you set this parameter to -1, the number of queues for the primary NIC is reset to the default value for the instance type. You can call the [DescribeInstanceTypes](https://help.aliyun.com/document_detail/25620.html) operation to query the default number of queues for the Elastic Network Interface (ENI) of the instance type.
   * 
   * @example
   * 8
   */
  networkInterfaceQueueNumber?: number;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The password of the instance. The password must be 8 to 30 characters in length and must contain at least three of the following character types: uppercase letters, lowercase letters, digits, and special characters. Special characters include: **()`~!@#$%^&*-_+=|{}[]:;\"<>,.?/**. For Windows instances, the password cannot start with a forward slash (/). Take note of the following items when you use this parameter:
   * 
   * - The instance cannot be in the Starting state.
   * - The new password takes effect after you restart the instance. You can restart the instance in the ECS console (for more information, see [Restart an instance](https://help.aliyun.com/document_detail/25440.html)) or by calling the [RebootInstance](https://help.aliyun.com/document_detail/25502.html) operation. Restarting the instance from within the operating system does not take effect.
   * 
   * > If you specify the Password parameter, use HTTPS to send the request to prevent password leaks.
   * 
   * @example
   * Test123456&$
   */
  password?: string;
  /**
   * @remarks
   * The private domain name configuration set of the instance.
   * 
   * For more information about private private domain resolution, see [Private private domain resolution for ECS](https://help.aliyun.com/document_detail/2844797.html).
   */
  privateDnsNameOptions?: ModifyInstanceAttributeRequestPrivateDnsNameOptions;
  /**
   * @remarks
   * > This parameter is in invitational preview and is not available.
   * 
   * @example
   * true
   */
  recyclable?: boolean;
  /**
   * @remarks
   * > This parameter is in invitational preview and is not available.
   */
  remoteConnectionOptions?: ModifyInstanceAttributeRequestRemoteConnectionOptions;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The IDs of the security groups to which the instance is to be added. Take note of the following items when you use this parameter:
   * 
   * - The security group IDs in the array must be unique. The length of the array is subject to the quota of security groups to which an instance can be added. For more information, see [Limits](~~25412#SecurityGroupQuota1~~).
   * - The instance is removed from its current security groups. To retain the current settings, add the IDs of the current security groups to the array.
   * - You can change the security group type, but the specified security group list cannot contain both basic security groups and advanced security groups.
   * - The security groups and the instance must belong to the same VPC.
   * 
   * > Changes to security groups take effect on the instance shortly, but a slight delay may occur.
   * 
   * @example
   * ["sg-bp15ed6xe1yxeycg7o****"]
   */
  securityGroupIds?: string[];
  /**
   * @remarks
   * The user data of the instance. Encode the user data in Base64 before passing it in. Take note of the following items when you use this parameter:
   * 
   * - The instance must meet the limits on user data. For more information, see [Generate instance user data](https://help.aliyun.com/document_detail/49121.html).
   * - After you restart the instance, the new user data is displayed on the instance but is not executed.
   * 
   * > The size of the raw data cannot exceed 32 KB before encoding. Do not pass sensitive information such as passwords and private keys in plaintext. If you must pass sensitive information, encrypt the information, encode it in Base64, and then pass it in. Decrypt the information in the same way within the instance.
   * 
   * @example
   * ZWNobyBoZWxsbyBlY3Mh
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      cpuOptions: 'CpuOptions',
      creditSpecification: 'CreditSpecification',
      deletionProtection: 'DeletionProtection',
      description: 'Description',
      enableJumboFrame: 'EnableJumboFrame',
      enableNetworkEncryption: 'EnableNetworkEncryption',
      hostName: 'HostName',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      networkInterfaceQueueNumber: 'NetworkInterfaceQueueNumber',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      password: 'Password',
      privateDnsNameOptions: 'PrivateDnsNameOptions',
      recyclable: 'Recyclable',
      remoteConnectionOptions: 'RemoteConnectionOptions',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      securityGroupIds: 'SecurityGroupIds',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cpuOptions: ModifyInstanceAttributeRequestCpuOptions,
      creditSpecification: 'string',
      deletionProtection: 'boolean',
      description: 'string',
      enableJumboFrame: 'boolean',
      enableNetworkEncryption: 'boolean',
      hostName: 'string',
      instanceId: 'string',
      instanceName: 'string',
      networkInterfaceQueueNumber: 'number',
      ownerAccount: 'string',
      ownerId: 'number',
      password: 'string',
      privateDnsNameOptions: ModifyInstanceAttributeRequestPrivateDnsNameOptions,
      recyclable: 'boolean',
      remoteConnectionOptions: ModifyInstanceAttributeRequestRemoteConnectionOptions,
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      securityGroupIds: { 'type': 'array', 'itemType': 'string' },
      userData: 'string',
    };
  }

  validate() {
    if(this.cpuOptions && typeof (this.cpuOptions as any).validate === 'function') {
      (this.cpuOptions as any).validate();
    }
    if(this.privateDnsNameOptions && typeof (this.privateDnsNameOptions as any).validate === 'function') {
      (this.privateDnsNameOptions as any).validate();
    }
    if(this.remoteConnectionOptions && typeof (this.remoteConnectionOptions as any).validate === 'function') {
      (this.remoteConnectionOptions as any).validate();
    }
    if(Array.isArray(this.securityGroupIds)) {
      $dara.Model.validateArray(this.securityGroupIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

