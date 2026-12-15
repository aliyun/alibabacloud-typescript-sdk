// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyAutoSnapshotPolicyExRequestCopyEncryptionConfigurationArn extends $dara.Model {
  /**
   * @remarks
   * This parameter is not available.
   * 
   * @example
   * 1000000000
   */
  assumeRoleFor?: number;
  /**
   * @remarks
   * This parameter is not available.
   * 
   * @example
   * hide
   */
  roleType?: string;
  /**
   * @remarks
   * This parameter is not available.
   * 
   * @example
   * hide
   */
  rolearn?: string;
  static names(): { [key: string]: string } {
    return {
      assumeRoleFor: 'AssumeRoleFor',
      roleType: 'RoleType',
      rolearn: 'Rolearn',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assumeRoleFor: 'number',
      roleType: 'string',
      rolearn: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModifyAutoSnapshotPolicyExRequestCopyEncryptionConfiguration extends $dara.Model {
  /**
   * @remarks
   * This parameter is not available.
   */
  arn?: ModifyAutoSnapshotPolicyExRequestCopyEncryptionConfigurationArn[];
  /**
   * @remarks
   * Specifies whether to enable encryption for cross-region snapshot replication. Valid values:
   * 
   * - true: Encryption is enabled. 
   * - false: Encryption is disabled. 
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  encrypted?: boolean;
  /**
   * @remarks
   * The KMS key ID used for encrypted cross-region snapshot replication.
   * 
   * @example
   * 0e478b7a-4262-4802-b8cb-00d3fb40826X
   */
  KMSKeyId?: string;
  static names(): { [key: string]: string } {
    return {
      arn: 'Arn',
      encrypted: 'Encrypted',
      KMSKeyId: 'KMSKeyId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      arn: { 'type': 'array', 'itemType': ModifyAutoSnapshotPolicyExRequestCopyEncryptionConfigurationArn },
      encrypted: 'boolean',
      KMSKeyId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.arn)) {
      $dara.Model.validateArray(this.arn);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModifyAutoSnapshotPolicyExRequestTargetTags extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * Valid values of N: 1 to 5.
   * 
   * The tag key cannot be an empty string. It can be up to 128 characters in length, and cannot start with aliyun or acs: or contain http:// or https://.
   * 
   * @example
   * Environment
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * Valid values of N: 1 to 5.
   * 
   * It can be up to 128 characters in length and cannot contain `http://` or `https://`.
   * 
   * > If this parameter is left empty or set to an empty string, it indicates any value.
   * 
   * @example
   * Production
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

export class ModifyAutoSnapshotPolicyExRequest extends $dara.Model {
  /**
   * @remarks
   * The retention period of the cross-region replicated snapshots. Unit: days. Valid values:
   * 
   * - -1: The snapshots are permanently retained.
   * - 1 to 65535: The snapshots are retained for the specified number of days.
   * 
   * Default value: -1.
   * 
   * @example
   * 30
   */
  copiedSnapshotsRetentionDays?: number;
  /**
   * @remarks
   * The encryption configuration for cross-region snapshot replication.
   */
  copyEncryptionConfiguration?: ModifyAutoSnapshotPolicyExRequestCopyEncryptionConfiguration;
  /**
   * @remarks
   * Specifies whether to enable cross-region replication for automatic snapshots. Valid values:
   * 
   * - true: Cross-region replication is enabled.
   * - false: Cross-region replication is disabled.
   * 
   * @example
   * false
   */
  enableCrossRegionCopy?: boolean;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The destination region for cross-region snapshot replication. You can specify only one destination region.
   * 
   * @example
   * ["cn-hangzhou"]
   */
  targetCopyRegions?: string;
  /**
   * @remarks
   * The list of target resource tags. The automatic snapshot policy matches target resources based on tags.
   */
  targetTags?: ModifyAutoSnapshotPolicyExRequestTargetTags[];
  /**
   * @remarks
   * The ID of the automatic snapshot policy. You can call the [DescribeAutoSnapshotPolicyEx](https://help.aliyun.com/document_detail/25530.html) operation to query the available automatic snapshot policies.
   * 
   * This parameter is required.
   * 
   * @example
   * sp-bp12m37ccmxvbmi5****
   */
  autoSnapshotPolicyId?: string;
  /**
   * @remarks
   * The name of the automatic snapshot policy. If this parameter is left empty, the name is not modified.
   * 
   * @example
   * SPTestName
   */
  autoSnapshotPolicyName?: string;
  /**
   * @remarks
   * The region ID of the automatic snapshot policy. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/25609.html) operation to query the most recent region list.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The days of the week on which automatic snapshots are created. Valid values: 1 to 7, which correspond to Monday to Sunday. For example, 1 indicates Monday.
   * 
   * If you want to create automatic snapshots on multiple days within a week, you can specify multiple days:
   * 
   * - You can specify up to 7 days.
   * - Specify multiple days in a JSON array format, such as `"1", "2", … "7"`. Separate the days with commas (,).
   * 
   * @example
   * ["1", "7"]
   */
  repeatWeekdays?: string;
  /**
   * @remarks
   * The retention period of automatic snapshots. Unit: days. Valid values:
   * 
   * - -1: The snapshots are permanently retained.
   * - 1 to 65536: The snapshots are retained for the specified number of days.
   * 
   * Default value: -1.
   * 
   * @example
   * 30
   */
  retentionDays?: number;
  /**
   * @remarks
   * The points in time at which automatic snapshots are created. The time is in UTC+8 and measured in hours. Valid values: 0 to 23, which represent 24 points in time from 00:00 to 23:00. For example, 1 indicates 01:00.
   * 
   * If you want to create multiple automatic snapshots within a day, you can specify multiple points in time:
   * 
   * - You can specify up to 24 points in time.
   * - Specify multiple points in time in a JSON array format, such as `"0", "1", … "23"`. Separate the points in time with commas (,).
   * 
   * @example
   * ["0", "1"]
   */
  timePoints?: string;
  static names(): { [key: string]: string } {
    return {
      copiedSnapshotsRetentionDays: 'CopiedSnapshotsRetentionDays',
      copyEncryptionConfiguration: 'CopyEncryptionConfiguration',
      enableCrossRegionCopy: 'EnableCrossRegionCopy',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      targetCopyRegions: 'TargetCopyRegions',
      targetTags: 'TargetTags',
      autoSnapshotPolicyId: 'autoSnapshotPolicyId',
      autoSnapshotPolicyName: 'autoSnapshotPolicyName',
      regionId: 'regionId',
      repeatWeekdays: 'repeatWeekdays',
      retentionDays: 'retentionDays',
      timePoints: 'timePoints',
    };
  }

  static types(): { [key: string]: any } {
    return {
      copiedSnapshotsRetentionDays: 'number',
      copyEncryptionConfiguration: ModifyAutoSnapshotPolicyExRequestCopyEncryptionConfiguration,
      enableCrossRegionCopy: 'boolean',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      targetCopyRegions: 'string',
      targetTags: { 'type': 'array', 'itemType': ModifyAutoSnapshotPolicyExRequestTargetTags },
      autoSnapshotPolicyId: 'string',
      autoSnapshotPolicyName: 'string',
      regionId: 'string',
      repeatWeekdays: 'string',
      retentionDays: 'number',
      timePoints: 'string',
    };
  }

  validate() {
    if(this.copyEncryptionConfiguration && typeof (this.copyEncryptionConfiguration as any).validate === 'function') {
      (this.copyEncryptionConfiguration as any).validate();
    }
    if(Array.isArray(this.targetTags)) {
      $dara.Model.validateArray(this.targetTags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

