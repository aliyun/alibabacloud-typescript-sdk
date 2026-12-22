// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class NodeAttributes extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable encryption for the data cloud disk. For more information, see <props="china">[Encrypt encrypted data cloud disk](https://www.alibabacloud.com/help/en/ecs/user-guide/encrypt-a-data-disk)<props="intl">[Encrypt encrypted data cloud disk](https://www.alibabacloud.com/help/en/ecs/user-guide/encryption-overview). Valid values:
   * - true: Enables encryption.
   * - false: Disables encryption. This is the default value.
   * 
   * @example
   * false
   */
  dataDiskEncrypted?: boolean;
  /**
   * @remarks
   * The KMS key ID for the data cloud disk.
   * 
   * @example
   * 0e478b7a-4262-4802-b8cb-00d3fb40****
   */
  dataDiskKMSKeyId?: string;
  /**
   * @remarks
   * The ECS SSH logon key.
   * 
   * @example
   * emr_login
   */
  keyPairName?: string;
  /**
   * @remarks
   * The root password of the master node. This parameter is returned as empty in API responses.
   * 
   * @example
   * EAQ#86****
   */
  masterRootPassword?: string;
  /**
   * @remarks
   * The RAM role bound for ECS resource access. Default value: AliyunECSInstanceForEMRRole.
   * 
   * @example
   * AliyunECSInstanceForEMRRole
   */
  ramRole?: string;
  /**
   * @remarks
   * The security group ID. EMR supports only common security groups and does not support advanced security groups.
   * 
   * This parameter is required.
   * 
   * @example
   * sg-hp3abbae8lb6lmb1****
   */
  securityGroupId?: string;
  /**
   * @remarks
   * Specifies whether to enable encryption for the system cloud disk. Valid values:
   * - true: Enables encryption.
   * - false: Disables encryption. This is the default value.
   * 
   * @example
   * false
   */
  systemDiskEncrypted?: boolean;
  /**
   * @remarks
   * The KMS key ID.
   * 
   * @example
   * 0e478b7a-4262-4802-b8cb-00d3fb40****
   */
  systemDiskKMSKeyId?: string;
  /**
   * @remarks
   * The VPC ID.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc-bp1tgey2p0ytxmdo5****
   */
  vpcId?: string;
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
      dataDiskEncrypted: 'DataDiskEncrypted',
      dataDiskKMSKeyId: 'DataDiskKMSKeyId',
      keyPairName: 'KeyPairName',
      masterRootPassword: 'MasterRootPassword',
      ramRole: 'RamRole',
      securityGroupId: 'SecurityGroupId',
      systemDiskEncrypted: 'SystemDiskEncrypted',
      systemDiskKMSKeyId: 'SystemDiskKMSKeyId',
      vpcId: 'VpcId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataDiskEncrypted: 'boolean',
      dataDiskKMSKeyId: 'string',
      keyPairName: 'string',
      masterRootPassword: 'string',
      ramRole: 'string',
      securityGroupId: 'string',
      systemDiskEncrypted: 'boolean',
      systemDiskKMSKeyId: 'string',
      vpcId: 'string',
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

