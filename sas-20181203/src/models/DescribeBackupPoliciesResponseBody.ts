// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeBackupPoliciesResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of data entries displayed on the current page during paged query paging.
   * 
   * @example
   * 3
   */
  count?: number;
  /**
   * @remarks
   * The page number of the returned page.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The number of backup policy items returned per page during paged queries. Default value: 10, which indicates that 10 backup policy items are returned on each page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of backup policies returned.
   * 
   * @example
   * 30
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeBackupPoliciesResponseBodyPolicies extends $dara.Model {
  /**
   * @remarks
   * The number of errors reported by the anti-ransomware client.
   * 
   * @example
   * 2
   */
  clientErrorCount?: number;
  /**
   * @remarks
   * The UUIDs of the clients in the **abnormal** state.
   */
  clientErrorUuidList?: string[];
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
   * The number of clients in the normal state.
   * 
   * @example
   * 2
   */
  healthClientCount?: number;
  /**
   * @remarks
   * The UUIDs of the clients in the **healthy** state.
   */
  healthClientUuidList?: string[];
  /**
   * @remarks
   * The ID of the anti-ransomware mitigation policies.
   * 
   * @example
   * 11
   */
  id?: number;
  /**
   * @remarks
   * The latest update time of the status of the anti-ransomware mitigation policies. Unit: milliseconds.
   * 
   * @example
   * 1719488535027
   */
  lastStatusSyncTime?: number;
  /**
   * @remarks
   * The name of the anti-ransomware mitigation policies.
   * 
   * @example
   * SecurityStrategy-20200303
   */
  name?: string;
  /**
   * @remarks
   * The content of the anti-ransomware protection policy. This parameter is in JSON format. The fields are described as follows:
   * 
   * - **IsDefault**: The type of the protection policy. Valid values:
   *     - **1**: Recommended policy.
   *     - **0**: Custom policy.
   * - **Include**: The file types to protect. To protect all file types, set this parameter to [].
   * - **Source**: The server directories to protect. To protect all directories, set this parameter to [].
   * - **ExcludeSystemPath**: Specifies whether to exclude specified directories. Set this parameter to **true** to exclude the directories. If you do not want to exclude the directories, you do not need to configure this parameter.
   * - **Exclude**: The directories to exclude from protection. If no directories are specified for exclusion, set this parameter to [].
   * - **Schedule**: The execution time and interval of the data backup task. We recommend that you schedule the task during off-peak hours and avoid exact hours. Examples:
   *     - Example 1: I|1583216092|P21D indicates that the data backup starts at 14:14:52 on March 3, 2020, and the backup interval is 3 weeks.
   *     - Example 2: I|1583216092|PT24H indicates that the data backup starts at 14:14:52 on March 3, 2020, and the backup interval is 24 hours.
   * - **Retention**: The retention period of the backup data, in days. A value of 7 indicates 1 week, 365 indicates 1 year, and -1 indicates permanent retention.
   * - **SpeedLimiter**: The bandwidth limit for backup network traffic. For example, 0:24:30720 indicates that the bandwidth limit for backup network traffic is 30 MByte/s from 00:00 to 24:00.
   * - **UseVss**: Specifies whether to enable the Volume Shadow Copy Service (VSS) feature for Windows. Valid values:
   *     - **true**: Enabled.
   *     - **false**: Disabled.
   * 
   * > The VSS feature is available only for Windows systems. Enabling this feature effectively reduces backup failures caused by file occupation by processes. We recommend that you enable this feature. After you enable this feature, file backup is not supported for disks formatted in exFAT or FAT32.
   * 
   * @example
   * {"Exclude":["/bin/","/usr/bin/","/sbin/","/boot/","/proc/","/sys/","/srv/","/lib/","/selinux/","/usr/sbin/","/run/","/lib32/","/lib64/","/lost+found/","/var/lib/kubelet/","/var/lib/ntp/proc","/var/lib/container","Windows\\","Python27\\","Program Files (x86)\\","Program Files\\","Boot\\","$RECYCLE.BIN","System Volume Information\\","Users\\Administrator\\NTUSER.DAT*","ProgramData\\","pagefile.sys","Users\\Default\\NTUSER.DAT*","Users\\Administrator\\ntuser.*"],"ExcludeSystemPath":true,"Include":[],"IsDefault":1,"Retention":7,"Schedule":"I|1630689360|PT24H","Source":[],"SpeedLimiter":"","UseVss":true}
   */
  policy?: string;
  /**
   * @remarks
   * The region ID of the backup service selected when the anti-ransomware client is installed on a server that is not provided by Alibaba Cloud.
   * 
   * @example
   * ch-hangzhou
   */
  policyRegionId?: string;
  /**
   * @remarks
   * The version of the mitigation policies. Valid values:
   * 
   * - 1.0.0
   * - 2.0.0
   * 
   * @example
   * 2.0.0
   */
  policyVersion?: string;
  /**
   * @remarks
   * The previous status of the anti-ransomware mitigation policies. Valid values:
   * 
   * - **enabled**: The mitigation policy is manually enabled.
   * 
   * - **disabled**: The mitigation policy is manually disabled. After the mitigation policy is disabled, running backup nodes are stopped.
   * 
   * - **closed**: The mitigation policy is disabled by the system because the anti-ransomware capacity is exceeded.
   * 
   * @example
   * disabled
   */
  preStatus?: string;
  /**
   * @remarks
   * The UUIDs of the servers returned after the MachineRemark request parameter is used for retrieval.
   */
  remarkedUuidList?: string[];
  /**
   * @remarks
   * The method used to cover assets. Valid values:
   * 
   * - **ALL_MACHINE**: all assets
   * 
   * > If the policy applies to **all assets**, the value of this parameter is **ALL_MACHINE**.
   * 
   * @example
   * ALL_MACHINE
   */
  selectType?: string;
  /**
   * @remarks
   * The server type. Valid values:
   * 
   * - **OUT_CLOUD**: server that is not provided by Alibaba Cloud
   * - **ALIYUN**: Alibaba Cloud server
   * - **TRIPARTITE**: Simple Application Server
   * 
   * @example
   * OUT_CLOUD
   */
  serverType?: string;
  /**
   * @remarks
   * The number of servers on which data backup is abnormal.
   * 
   * @example
   * 2
   */
  serviceErrorCount?: number;
  /**
   * @remarks
   * The UUIDs of the servers on which data backup is abnormal.
   */
  serviceErrorUuidList?: string[];
  /**
   * @remarks
   * The status of the anti-ransomware mitigation policies. Valid values:
   * 
   * - **enabled**: The mitigation policy is manually enabled.
   * 
   * - **disabled**: The mitigation policy is manually disabled. After the mitigation policy is disabled, running backup nodes are stopped.
   * 
   * - **closed**: The mitigation policy is disabled by the system because the anti-ransomware capacity is exceeded.
   * 
   * @example
   * enabled
   */
  status?: string;
  /**
   * @remarks
   * The upgrade status of the policy. Valid values:
   * 
   * - **NotUpgraded**: not upgraded
   * - **Upgrading**: upgrading
   * - **UpgradeFailed**: upgrade failed
   * - **UpgradeSuccess**: upgrade succeeded
   * 
   * @example
   * Upgrading
   */
  upgradeStatus?: string;
  /**
   * @remarks
   * The UUIDs of the servers protected by the anti-ransomware mitigation policies.
   */
  uuidList?: string[];
  static names(): { [key: string]: string } {
    return {
      clientErrorCount: 'ClientErrorCount',
      clientErrorUuidList: 'ClientErrorUuidList',
      clientStatus: 'ClientStatus',
      healthClientCount: 'HealthClientCount',
      healthClientUuidList: 'HealthClientUuidList',
      id: 'Id',
      lastStatusSyncTime: 'LastStatusSyncTime',
      name: 'Name',
      policy: 'Policy',
      policyRegionId: 'PolicyRegionId',
      policyVersion: 'PolicyVersion',
      preStatus: 'PreStatus',
      remarkedUuidList: 'RemarkedUuidList',
      selectType: 'SelectType',
      serverType: 'ServerType',
      serviceErrorCount: 'ServiceErrorCount',
      serviceErrorUuidList: 'ServiceErrorUuidList',
      status: 'Status',
      upgradeStatus: 'UpgradeStatus',
      uuidList: 'UuidList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientErrorCount: 'number',
      clientErrorUuidList: { 'type': 'array', 'itemType': 'string' },
      clientStatus: 'string',
      healthClientCount: 'number',
      healthClientUuidList: { 'type': 'array', 'itemType': 'string' },
      id: 'number',
      lastStatusSyncTime: 'number',
      name: 'string',
      policy: 'string',
      policyRegionId: 'string',
      policyVersion: 'string',
      preStatus: 'string',
      remarkedUuidList: { 'type': 'array', 'itemType': 'string' },
      selectType: 'string',
      serverType: 'string',
      serviceErrorCount: 'number',
      serviceErrorUuidList: { 'type': 'array', 'itemType': 'string' },
      status: 'string',
      upgradeStatus: 'string',
      uuidList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.clientErrorUuidList)) {
      $dara.Model.validateArray(this.clientErrorUuidList);
    }
    if(Array.isArray(this.healthClientUuidList)) {
      $dara.Model.validateArray(this.healthClientUuidList);
    }
    if(Array.isArray(this.remarkedUuidList)) {
      $dara.Model.validateArray(this.remarkedUuidList);
    }
    if(Array.isArray(this.serviceErrorUuidList)) {
      $dara.Model.validateArray(this.serviceErrorUuidList);
    }
    if(Array.isArray(this.uuidList)) {
      $dara.Model.validateArray(this.uuidList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeBackupPoliciesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: DescribeBackupPoliciesResponseBodyPageInfo;
  /**
   * @remarks
   * The details of the mitigation policy.
   */
  policies?: DescribeBackupPoliciesResponseBodyPolicies[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * BE120DAB-F4E7-4C53-ADC3-A97578ABF384
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      pageInfo: 'PageInfo',
      policies: 'Policies',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageInfo: DescribeBackupPoliciesResponseBodyPageInfo,
      policies: { 'type': 'array', 'itemType': DescribeBackupPoliciesResponseBodyPolicies },
      requestId: 'string',
    };
  }

  validate() {
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    if(Array.isArray(this.policies)) {
      $dara.Model.validateArray(this.policies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

