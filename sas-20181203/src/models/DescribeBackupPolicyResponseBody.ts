// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeBackupPolicyResponseBodyBackupPolicyDetail extends $dara.Model {
  /**
   * @remarks
   * The status of the anti-ransomware client. Valid values:
   * 
   * - **running**: normal
   * 
   * - **exception**: abnormal
   * 
   * @example
   * running
   */
  clientStatus?: string;
  /**
   * @remarks
   * The ID of the anti-ransomware backup policy.
   * 
   * @example
   * 51880
   */
  id?: number;
  /**
   * @remarks
   * The policy name.
   * 
   * @example
   * testBuckUp
   */
  name?: string;
  /**
   * @remarks
   * The content of the anti-ransomware protection policy. The value is in JSON format. The following fields are included:
   * 
   * - **IsDefault**: The type of the protection policy. Valid values:
   *     - **1**: recommended policy
   *     - **0**: custom policy
   * - **Include**: The types of files to be protected. To protect all file types, set this parameter to [].
   * - **Source**: The server directories to be protected. To protect all directories, set this parameter to [].
   * - **ExcludeSystemPath**: Specifies whether to exclude the specified directories. To exclude the directories, set this parameter to **true**. If you do not want to exclude the directories, you do not need to set this parameter.
   * - **Exclude**: The specified protection directory addresses. If no protection directory addresses are specified, set this parameter to [].
   * - **Schedule**: The execution time and interval of the data backup task. Specify a non-integer hour during off-peak hours. Examples:
   *     - Example 1: I|1583216092|P21D indicates that the data backup starts at 14:14:52 on March 3, 2020, and the execution interval of the backup policy is 3 weeks.
   *     - Example 2: I|1583216092|PT24H indicates that the data backup starts at 14:14:52 on March 3, 2020, and the execution interval of the backup policy is 24 hours.
   * - **Retention**: The retention period of backup data. Unit: days. A value of 7 indicates 1 week, 365 indicates 1 year, and -1 indicates permanent retention.
   * -  **SpeedLimiter**: The backup network bandwidth limit. For example, 0:24:30720 indicates that the network bandwidth limit for the backup network is 30 MByte/s from 00:00 to 24:00.
   * - **UseVss**: Specifies whether to enable the Volume Shadow Copy Service (VSS) feature for Windows. Valid values:
   *     -  **true**: enabled
   *     -  **false**: disabled
   * 
   * > The VSS feature is available only for Windows. Enabling this feature effectively reduces the issue where individual file backups fail due to process occupation. We recommend that you enable this feature. After this feature is enabled, file backup for exFAT and FAT32 disk formats is not supported.
   * 
   * @example
   * {
   *       "Exclude": [
   *             "/bin/",
   *             "/usr/bin/",
   *             "/sbin/",
   *             "/boot/",
   *             "/proc/",
   *             "/sys/",
   *             "/srv/",
   *             "/lib/",
   *             "/selinux/",
   *             "/usr/sbin/",
   *             "/run/",
   *             "/lib32/",
   *             "/lib64/",
   *             "/lost+found/",
   *             "/var/lib/kubelet/",
   *             "/var/lib/ntp/proc",
   *             "/var/lib/container",
   *             "Windows\\",
   *             "Python27\\",
   *             "Program Files (x86)\\",
   *             "Program Files\\",
   *             "Boot\\",
   *             "$RECYCLE.BIN",
   *             "System Volume Information\\",
   *             "Users\\Administrator\\NTUSER.DAT*",
   *             "ProgramData\\",
   *             "pagefile.sys",
   *             "Users\\Default\\NTUSER.DAT*",
   *             "Users\\Administrator\\ntuser.*"
   *       ],
   *       "ExcludeSystemPath": true,
   *       "Include": [],
   *       "IsDefault": 1,
   *       "Retention": 7,
   *       "Schedule": "I|1630689360|PT24H",
   *       "Source": [],
   *       "SpeedLimiter": "",
   *       "UseVss": true
   * }
   */
  policy?: string;
  /**
   * @remarks
   * The version of the protection policy.
   * 
   * - **1.0.0**
   * - **2.0.0**
   * 
   * @example
   * 2.0.0
   */
  policyVersion?: string;
  /**
   * @remarks
   * The region ID of the backup service.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The status of the anti-ransomware protection policy.
   * 
   * - **enabled**: The policy is manually enabled.
   * 
   * - **disabled**: The policy is manually disabled. After the policy is disabled, running backup tasks are stopped.
   * 
   * - **closed**: The policy is disabled by the system because the anti-ransomware capacity is exceeded.
   * 
   * @example
   * closed
   */
  status?: string;
  /**
   * @remarks
   * The list of UUIDs of the servers for which the backup policy is enabled.
   */
  uuidList?: string[];
  static names(): { [key: string]: string } {
    return {
      clientStatus: 'ClientStatus',
      id: 'Id',
      name: 'Name',
      policy: 'Policy',
      policyVersion: 'PolicyVersion',
      regionId: 'RegionId',
      status: 'Status',
      uuidList: 'UuidList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientStatus: 'string',
      id: 'number',
      name: 'string',
      policy: 'string',
      policyVersion: 'string',
      regionId: 'string',
      status: 'string',
      uuidList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.uuidList)) {
      $dara.Model.validateArray(this.uuidList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeBackupPolicyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the policy.
   */
  backupPolicyDetail?: DescribeBackupPolicyResponseBodyBackupPolicyDetail;
  /**
   * @remarks
   * The ID of the request. This is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot and locate issues.
   * 
   * @example
   * A4EB8B1C-1DEC-5E18-BCD0-D1BBB3936FA7
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      backupPolicyDetail: 'BackupPolicyDetail',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupPolicyDetail: DescribeBackupPolicyResponseBodyBackupPolicyDetail,
      requestId: 'string',
    };
  }

  validate() {
    if(this.backupPolicyDetail && typeof (this.backupPolicyDetail as any).validate === 'function') {
      (this.backupPolicyDetail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

