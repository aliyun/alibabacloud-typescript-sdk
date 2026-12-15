// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StartTerminalSessionRequestEncryptionOptions extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable end-to-end encryption for the session connection.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The KMS key ID.
   * Precautions:
   * - Only KMS symmetric keys are supported.
   * - You can specify this parameter only when the encryption mode is set to Kms.
   * 
   * @example
   * 0e478b7a-4262-4802-b8cb-00d3fb40****
   */
  KMSKeyId?: string;
  /**
   * @remarks
   * The encryption pattern. Valid values:
   * - Auto: uses automatically negotiated secret key encryption for the session.
   * - Kms: uses KMS secret key encryption for the session.
   * - Default value: Auto.
   * 
   * Precautions:
   * - You can specify this parameter only when session encryption is enabled.
   * 
   * @example
   * Auto
   */
  mode?: string;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
      KMSKeyId: 'KMSKeyId',
      mode: 'Mode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      KMSKeyId: 'string',
      mode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class StartTerminalSessionRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the token, but you must ensure that it is unique among different requests. The **ClientToken** parameter can contain only ASCII characters and cannot exceed 64 characters in length. For more information, see [Ensure idempotence](https://help.aliyun.com/document_detail/25693.html).
   * 
   * @example
   * 123e4567-e89b-12d3-a456-426655440000
   */
  clientToken?: string;
  /**
   * @remarks
   * The command to execute after the session is initiated. The command cannot exceed 512 characters in length.
   * 
   * > If you specify `CommandLine`, you cannot specify `PortNumber` or `TargetServer`.
   * 
   * @example
   * ssh root@192.168.0.246
   */
  commandLine?: string;
  /**
   * @remarks
   * The network type of the WebSocket URL required for a remote connection to the instance.
   * - Internet: the Internet (default).
   * - Intranet: the internal network.
   * 
   * @example
   * Intranet
   */
  connectionType?: string;
  /**
   * @remarks
   * The session encryption configurations.
   */
  encryptionOptions?: StartTerminalSessionRequestEncryptionOptions;
  /**
   * @remarks
   * The instance IDs.
   * 
   * This parameter is required.
   */
  instanceId?: string[];
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The name of the user password when you use Session Manager on a Windows instance. The name cannot exceed 255 characters in length.
   * If you want to use Session Manager on a Windows instance as a user other than the default user (System), you must specify both Username and this parameter. To reduce the risk of password leakage, you must store the plaintext password in the parameter repository of the operations management system and specify only the password name here. For more information, see [Encrypted parameters](https://help.aliyun.com/document_detail/186828.html).
   * 
   * @example
   * axtSecretPassword
   */
  passwordName?: string;
  /**
   * @remarks
   * The port number of the ECS instance for port forwarding. If you specify this parameter, the Cloud Assistant agent forwards data to the specified port. For example, SSH uses port 22.
   * 
   * This parameter is empty by default, which indicates that the port number for port forwarding is not specified.
   * 
   * @example
   * 22
   */
  portNumber?: number;
  /**
   * @remarks
   * The region ID of the instance. You can call [DescribeRegions](https://help.aliyun.com/document_detail/25609.html) to query the most recent region list.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The destination service address in the VPC to access through the instance.
   * 
   * > If this parameter is not empty, `PortNumber` specifies the port number of the destination service in the VPC to access through the managed instance.
   * 
   * @example
   * 192.168.0.246
   */
  targetServer?: string;
  /**
   * @remarks
   * The username for the connection.
   * 
   * @example
   * testUser
   */
  username?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      commandLine: 'CommandLine',
      connectionType: 'ConnectionType',
      encryptionOptions: 'EncryptionOptions',
      instanceId: 'InstanceId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      passwordName: 'PasswordName',
      portNumber: 'PortNumber',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      targetServer: 'TargetServer',
      username: 'Username',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      commandLine: 'string',
      connectionType: 'string',
      encryptionOptions: StartTerminalSessionRequestEncryptionOptions,
      instanceId: { 'type': 'array', 'itemType': 'string' },
      ownerAccount: 'string',
      ownerId: 'number',
      passwordName: 'string',
      portNumber: 'number',
      regionId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      targetServer: 'string',
      username: 'string',
    };
  }

  validate() {
    if(this.encryptionOptions && typeof (this.encryptionOptions as any).validate === 'function') {
      (this.encryptionOptions as any).validate();
    }
    if(Array.isArray(this.instanceId)) {
      $dara.Model.validateArray(this.instanceId);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

