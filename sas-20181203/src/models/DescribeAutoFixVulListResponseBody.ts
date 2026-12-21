// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAutoFixVulListResponseBodyDataPageInfo extends $dara.Model {
  /**
   * @remarks
   * The actual number of vulnerability entries returned on the current page.
   * 
   * @example
   * 2
   */
  count?: number;
  /**
   * @remarks
   * The page number of the current page. Pages start from 1. Default value: 1. The value is 0 in empty result scenarios, such as when no matching vulnerability IDs are found.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The token for the next page. This token is returned when the current page is full and is the DES-encrypted ciphertext (in hexadecimal format) of the ID (PrimaryId) of the last vulnerability record on the current page. An empty value is returned if the page is not full or the list is empty. Note: The NextToken request parameter for this API is reserved and not consumed. This output value cannot be used for further pagination in this API. Use CurrentPage and PageSize for pagination.
   * 
   * @example
   * E17B501887A2D3AA5E8360A6EFA3B***
   */
  nextToken?: string;
  /**
   * @remarks
   * The number of vulnerability entries displayed per page during a paging query. Default value: 20. Maximum value: 1000.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of vulnerabilities that meet the query conditions.
   * 
   * @example
   * 2
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      nextToken: 'NextToken',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      nextToken: 'string',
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

export class DescribeAutoFixVulListResponseBodyDataVulRecordsExtendContentJsonNecessity extends $dara.Model {
  /**
   * @remarks
   * The asset importance factor. Valid values:
   * - **0.5**: Test asset.
   * - **1.0**: General asset. This is the default value.
   * - **1.5**: Important asset.
   * 
   * @example
   * 1.0
   */
  assetsFactor?: string;
  /**
   * @remarks
   * The CVSS factor. This is the CVSS3 base score (0 to 10) of the associated CVE that participates in the maximum product calculation. The CVE that maximizes the product of the CVSS3 score and the disclosure decay factor is selected.
   * 
   * @example
   * 7.8
   */
  cvssFactor?: string;
  /**
   * @remarks
   * The environment factor. Default value: 1.0. The value is 1.5 if the server has Internet connections (the number of connections is greater than 0).
   * 
   * @example
   * 1.0
   */
  enviromentFactor?: string;
  /**
   * @remarks
   * Indicates whether the vulnerability fix recommendation score has been calculated. Valid values:
   * - **0**: Not calculated.
   * - **1**: Calculated.
   * 
   * @example
   * 1
   */
  isCalc?: string;
  /**
   * @remarks
   * The calculation status of the necessity score. Valid values:
   * - **none**: No score generated. This is the default value.
   * - **pending**: Waiting for calculation.
   * - **normal**: Normal. The score is calculated.
   * - **miss**: Score data is missing.
   * 
   * @example
   * normal
   */
  status?: string;
  /**
   * @remarks
   * The disclosure decay factor of the vulnerability. This factor is calculated based on the number of days from the vulnerability disclosure date and the PoC publication date to the current date. A combined sigmoid and Weibull formula is used. If both dates are available, the average is used. If only one date is available, the single value is used. If neither date is available, no calculation is performed.
   * 
   * @example
   * 1.0
   */
  timeFactor?: string;
  /**
   * @remarks
   * The urgency score for fixing the vulnerability. The score is calculated as follows: max(CVSS3 score × disclosure decay factor) × environment factor × asset importance factor. Grading: If the score is greater than or equal to the high threshold, the priority is asap (high-priority vulnerability). If the score is greater than or equal to the low threshold, the priority is later (medium-priority vulnerability). Otherwise, the priority is nntf (low-priority vulnerability). The thresholds can be adjusted through server configurations. When the score is stored in the database, it is multiplied by 100 for actual risk determination. A score of 1350 or higher, which corresponds to 13.5, indicates an actual risk.
   * 
   * @example
   * 7.8
   */
  totalScore?: string;
  static names(): { [key: string]: string } {
    return {
      assetsFactor: 'AssetsFactor',
      cvssFactor: 'CvssFactor',
      enviromentFactor: 'EnviromentFactor',
      isCalc: 'IsCalc',
      status: 'Status',
      timeFactor: 'TimeFactor',
      totalScore: 'TotalScore',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetsFactor: 'string',
      cvssFactor: 'string',
      enviromentFactor: 'string',
      isCalc: 'string',
      status: 'string',
      timeFactor: 'string',
      totalScore: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAutoFixVulListResponseBodyDataVulRecordsExtendContentJsonRpmEntityList extends $dara.Model {
  /**
   * @remarks
   * The container name. This is an extended key reported by the collection agent and is common in application and component vulnerability scenarios. This key is typically not output for CVE records in this API.
   * 
   * @example
   * k8s_67895c4_xxx
   */
  containerName?: string;
  /**
   * @remarks
   * The extended information of the vulnerable package. This is a JSON string containing component detection flags reported by the collection agent, such as log4j check items. This key is typically not output for CVE records in this API.
   * 
   * @example
   * {"msg_no_lookups_configured_CVE_2021_44228": "false", "jndi_class_not_exist": "false"}
   */
  extendField?: string;
  /**
   * @remarks
   * The full version number of the package, including the release number such as the el7 suffix.
   * 
   * @example
   * 3.10.0-693.2.2.el7
   */
  fullVersion?: string;
  /**
   * @remarks
   * The image name. This is an extended key reported by the collection agent and is common in container and image scanning scenarios. This key is typically not output for CVE records in this API.
   * 
   * @example
   * registry_387ytb_xxx
   */
  imageName?: string;
  /**
   * @remarks
   * The detailed information about the vulnerability hit, which is the description text of the version comparison hit.
   * 
   * @example
   * python-perf version less than 0:3.10.0-693.21.1.el7
   */
  matchDetail?: string;
  /**
   * @remarks
   * The list of rule hits, which is a deduplicated set of character strings.
   */
  matchList?: string[];
  /**
   * @remarks
   * The name of the RPM package.
   * 
   * @example
   * python-perf
   */
  name?: string;
  /**
   * @remarks
   * The path where the vulnerable software is located.
   * 
   * @example
   * /usr/lib64/python2.7/site-packages
   */
  path?: string;
  /**
   * @remarks
   * The process ID. This is an extended key reported by the collection agent and is common in application and component vulnerability scenarios. This key is typically not output for CVE records in this API.
   * 
   * @example
   * 8664
   */
  pid?: string;
  /**
   * @remarks
   * The fix command, which is the package upgrade command. The format is similar to yum update <package_name>. For Ubuntu systems with tag=oval, the server regenerates this command when the switch is enabled.
   * 
   * @example
   * *** update python-perf
   */
  updateCmd?: string;
  /**
   * @remarks
   * The version number of the vulnerable package. This is the major version, which is different from the full version in FullVersion.
   * 
   * @example
   * 3.10.0
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      containerName: 'ContainerName',
      extendField: 'ExtendField',
      fullVersion: 'FullVersion',
      imageName: 'ImageName',
      matchDetail: 'MatchDetail',
      matchList: 'MatchList',
      name: 'Name',
      path: 'Path',
      pid: 'Pid',
      updateCmd: 'UpdateCmd',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      containerName: 'string',
      extendField: 'string',
      fullVersion: 'string',
      imageName: 'string',
      matchDetail: 'string',
      matchList: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
      path: 'string',
      pid: 'string',
      updateCmd: 'string',
      version: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.matchList)) {
      $dara.Model.validateArray(this.matchList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAutoFixVulListResponseBodyDataVulRecordsExtendContentJson extends $dara.Model {
  /**
   * @remarks
   * The absolute path of the package or file related to the vulnerability. This is used for Web-CMS and application vulnerability fix records. Shared schema key: This key is typically not output for CVE records in this API. The example is provided only for reference of the field format.
   * 
   * @example
   * /roo/www/web
   */
  absolutePath?: string;
  /**
   * @remarks
   * The name or alias of the vulnerability within the extended information. The semantics are the same as those of VulRecords.AliasName. Shared schema key: This key is typically not output for CVE records in this API. The example is provided only for reference of the field format.
   * 
   * @example
   * RHSA-2019:0230-Important: polkit security update
   */
  aliasName?: string;
  /**
   * @remarks
   * The list of CVE IDs associated with the vulnerability. These are the CVE inputs used to calculate the fix necessity.
   */
  cveList?: string[];
  /**
   * @remarks
   * The description text of the vulnerability, such as the kernel version description. Shared schema key: This key is typically not output for CVE records in this API. The example is provided only for reference of the field format.
   * 
   * @example
   * kernel version:5.10.84-10.2.al8.x86_64
   */
  description?: string;
  /**
   * @remarks
   * The verification signature or PoC echo text for emergency vulnerabilities. Shared schema key for emergency and application vulnerability scenarios: This key is typically not output for CVE records in this API.
   * 
   * @example
   * com.xxl.rpc.util.XxlRpcException: xxl-rpc request data is empty.\n\tat com.xxl.rpc.remoting.net.impl.servlet.serve"
   */
  emgProof?: string;
  /**
   * @remarks
   * The public IP address of the asset associated with the vulnerability, which is the original IP address reported by the collection agent. Shared schema key for application vulnerability scenarios: This key is typically not output for CVE records in this API.
   * 
   * @example
   * 1.2.XX.XX
   */
  ip?: string;
  /**
   * @remarks
   * The timestamp when the vulnerability was last detected. This is a redundant field within the extended information, and the semantics are the same as those of VulRecords.LastTs. The value is in milliseconds. Shared schema key: This key is typically not output for CVE records in this API. The example is provided only for reference of the field format.
   * 
   * @example
   * 1620404763000
   */
  lastTs?: number;
  /**
   * @remarks
   * The score factor object for the vulnerability fix necessity. The total score is calculated as follows: TotalScore = max(CVSS3 score × disclosure decay factor) × environment factor × asset importance factor.
   */
  necessity?: DescribeAutoFixVulListResponseBodyDataVulRecordsExtendContentJsonNecessity;
  /**
   * @remarks
   * The name of the operating system. Valid values: debian, ubuntu, asia, rhel, redhat, centos, ali, neokylin, suse, aliyun, and alpine.
   * 
   * @example
   * centos
   */
  os?: string;
  /**
   * @remarks
   * The description of the operating system version, such as CentOS major version 7.
   * 
   * @example
   * 7
   */
  osRelease?: string;
  /**
   * @remarks
   * The ID of the vulnerability record, which is a redundant primary key within the extended information. The semantics are the same as those of VulRecords.PrimaryId. Shared schema key: This key is typically not output for CVE records in this API. The example is provided only for reference of the field format.
   * 
   * @example
   * 111
   */
  primaryId?: number;
  /**
   * @remarks
   * The list of vulnerable RPM packages. Each item includes the package name, version, path, hit details, and fix command.
   */
  rpmEntityList?: DescribeAutoFixVulListResponseBodyDataVulRecordsExtendContentJsonRpmEntityList[];
  /**
   * @remarks
   * The vulnerability status in string format. The enumeration semantics are the same as those of VulRecords.Status. Shared schema key: This key is typically not output for CVE records in this API. The example is provided only for reference of the field format.
   * 
   * @example
   * 1
   */
  status?: string;
  /**
   * @remarks
   * The vulnerability tag within the extended information. The semantics are the same as those of VulRecords.Tag (oval or custom). Shared schema key: This key is typically not output for CVE records in this API. The example is provided only for reference of the field format.
   * 
   * @example
   * oval
   */
  tag?: string;
  /**
   * @remarks
   * The vulnerability address, which is the target URL for application vulnerabilities. Shared schema key for application vulnerability scenarios: This key is typically not output for CVE records in this API.
   * 
   * @example
   * http://39.99.XX.XX:30005/toLogin
   */
  target?: string;
  static names(): { [key: string]: string } {
    return {
      absolutePath: 'AbsolutePath',
      aliasName: 'AliasName',
      cveList: 'CveList',
      description: 'Description',
      emgProof: 'EmgProof',
      ip: 'Ip',
      lastTs: 'LastTs',
      necessity: 'Necessity',
      os: 'Os',
      osRelease: 'OsRelease',
      primaryId: 'PrimaryId',
      rpmEntityList: 'RpmEntityList',
      status: 'Status',
      tag: 'Tag',
      target: 'Target',
    };
  }

  static types(): { [key: string]: any } {
    return {
      absolutePath: 'string',
      aliasName: 'string',
      cveList: { 'type': 'array', 'itemType': 'string' },
      description: 'string',
      emgProof: 'string',
      ip: 'string',
      lastTs: 'number',
      necessity: DescribeAutoFixVulListResponseBodyDataVulRecordsExtendContentJsonNecessity,
      os: 'string',
      osRelease: 'string',
      primaryId: 'number',
      rpmEntityList: { 'type': 'array', 'itemType': DescribeAutoFixVulListResponseBodyDataVulRecordsExtendContentJsonRpmEntityList },
      status: 'string',
      tag: 'string',
      target: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.cveList)) {
      $dara.Model.validateArray(this.cveList);
    }
    if(this.necessity && typeof (this.necessity as any).validate === 'function') {
      (this.necessity as any).validate();
    }
    if(Array.isArray(this.rpmEntityList)) {
      $dara.Model.validateArray(this.rpmEntityList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAutoFixVulListResponseBodyDataVulRecords extends $dara.Model {
  /**
   * @remarks
   * The alias of the vulnerability, which is the title of the Security notices. If the requested language is Chinese (zh) and a Chinese risk description exists, the Chinese description overwrites this field. If no advisory is available, the value backoffs to the "CVE ID: title" format.
   * 
   * @example
   * RHSA-2019:0230-Important: polkit security update
   */
  aliasName?: string;
  /**
   * @remarks
   * The Security Center authorization edition bound to the asset. Valid values:
   * - **1**: Free Edition.
   * - **6**: Anti-virus Edition.
   * - **5**: Premium Edition.
   * - **3**: Enterprise Edition.
   * - **7**: Ultimate Edition.
   * - **8**: Multi-edition.
   * - **10**: Value-added Service Edition.
   * - **33**: Free Enterprise Edition.
   * 
   * @example
   * 3
   */
  authVersion?: string;
  /**
   * @remarks
   * Indicates whether the asset is bound to an authorization. Valid values:
   * - **true**: Bound.
   * - **false**: Unbound. The authorization is not purchased.
   */
  bind?: boolean;
  /**
   * @remarks
   * The extended information object of the vulnerability, which is parsed from the extended content string of the vulnerability record. For CVE records, the content includes the list of CVE IDs (CveList), the list of vulnerable RPM packages (RpmEntityList), operating system information, and the fix necessity score factors (Necessity).
   */
  extendContentJson?: DescribeAutoFixVulListResponseBodyDataVulRecordsExtendContentJson;
  /**
   * @remarks
   * The timestamp when the vulnerability was first detected. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1554189334000
   */
  firstTs?: number;
  /**
   * @remarks
   * The ID of the group to which the asset belongs.
   * 
   * @example
   * 281801
   */
  groupId?: number;
  /**
   * @remarks
   * The image information in the format of image repository address:tag. This field is not populated for the CVE (host Linux software vulnerability) path of this API and is always empty. The example is provided only for reference of the field format.
   * 
   * @example
   * registry-cn-**-vpc.ack.**.com/acs/ack-node-problem-detector:v0.8.16-8ed7053-**
   */
  image?: string;
  /**
   * @remarks
   * The ID of the asset instance, which is the ECS instance ID.
   * 
   * @example
   * i-bp18t***
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the asset instance, which is the server name.
   * 
   * @example
   * testInstance
   */
  instanceName?: string;
  /**
   * @remarks
   * The public IP address of the asset.
   * 
   * @example
   * 1.2.XX.XX
   */
  internetIp?: string;
  /**
   * @remarks
   * The private IP address of the asset.
   * 
   * @example
   * 1.2.XX.XX
   */
  intranetIp?: string;
  /**
   * @remarks
   * The ID of the cluster associated with the container. This field is populated only when the vulnerability record is associated with a container (containerId is not empty). It is empty for non-container vulnerabilities.
   * 
   * @example
   * c863dc93bed3843de9934d4346dc4****
   */
  k8sClusterId?: string;
  /**
   * @remarks
   * The namespace associated with the container. This field is populated only when the vulnerability record is associated with a container. It is empty for non-container vulnerabilities.
   * 
   * @example
   * default
   */
  k8sNamespace?: string;
  /**
   * @remarks
   * Instance ID of the node associated with the container, which is instance ID of the ECS instance where the container resides. This field is populated only when the vulnerability record is associated with a container. It is empty for non-container vulnerabilities.
   * 
   * @example
   * i-bp1ifm6suw9mnbsr****
   */
  k8sNodeId?: string;
  /**
   * @remarks
   * The name of the node associated with the container. This field is populated only when the vulnerability record is associated with a container. It is empty for non-container vulnerabilities.
   * 
   * @example
   * deployment-riskai-7b67d68975-m****
   */
  k8sNodeName?: string;
  /**
   * @remarks
   * The name of the pod associated with the container. This field is populated only when the vulnerability record is associated with a container. It is empty for non-container vulnerabilities.
   * 
   * @example
   * deployment-riskai-7b67d68975-m****
   */
  k8sPodName?: string;
  /**
   * @remarks
   * The timestamp when the vulnerability was last detected. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1620404763000
   */
  lastTs?: number;
  /**
   * @remarks
   * The timestamp when the vulnerability status was modified. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1620404763000
   */
  modifyTs?: number;
  /**
   * @remarks
   * The vulnerability name, which is the OVAL definition ID. The format is similar to oval:com.redhat.rhsa:def:YYYYNNNN.
   * 
   * @example
   * oval:com.redhat.rhsa:def:20170574
   */
  name?: string;
  /**
   * @remarks
   * The namespace in image or Kubernetes module vulnerability scenarios. This field is not populated for the CVE (host Linux software vulnerability) path of this API and is always empty. The example is provided only for reference of the field format.
   * 
   * @example
   * kube-system
   */
  namespace?: string;
  /**
   * @remarks
   * The necessity level for fixing the vulnerability. Valid values:
   * - **asap**: High-priority vulnerability.
   * - **later**: Medium-priority vulnerability.
   * - **nntf**: Low-priority vulnerability.
   * 
   * @example
   * asap
   */
  necessity?: string;
  /**
   * @remarks
   * Indicates whether the Security Center agent on the asset is online. Valid values:
   * - **true**: Online.
   * - **false**: Offline.
   */
  online?: boolean;
  /**
   * @remarks
   * The name of the asset operating system, such as CentOS 7.2 64-bit.
   * 
   * @example
   * CentOS 7.2 64-bit
   */
  osName?: string;
  /**
   * @remarks
   * The operating system type of the asset. Note that the field name may be misleading, as it represents the system type rather than the version number. Valid values:
   * - **linux**: Linux.
   * - **win**: Windows. The server normalizes "windows" to "win".
   * 
   * @example
   * linux
   */
  osVersion?: string;
  /**
   * @remarks
   * The ID of the vulnerability record, which is the primary key of the vulnerability record table.
   * 
   * @example
   * 101162078
   */
  primaryId?: number;
  /**
   * @remarks
   * The percentage of the vulnerability fix progress. Valid values range from 0 to 100. The value is 0 when the status is Fixing or Verifying (status 4 or 6) and an active fix batch exists. Otherwise, the value increases linearly from 0 to 99 in 8-minute windows starting from the time the status was modified. The value is always 100 for other statuses.
   * 
   * @example
   * 100
   */
  progress?: number;
  /**
   * @remarks
   * Specifies whether the vulnerability rule supports Runtime Application Self-Protection (RASP) real-time protection. Valid values:
   * - **1**: Supported.
   * - **0**: Not supported.
   * This field is not populated for the CVE vulnerability path in this API and is always the default value 0.
   * 
   * @example
   * 0
   */
  raspDefend?: number;
  /**
   * @remarks
   * The real-time Defense mode of the RASP client. Valid values:
   * - **0**: Unprotected.
   * - **1**: Monitoring.
   * - **2**: Block.
   * - **3**: Disabled.
   * No padding is applied to this field for the CVE (host Linux software vulnerability) path in this API, and it is always empty. The example is provided only for reference of the field pattern.
   * 
   * @example
   * 1
   */
  raspStatus?: number;
  /**
   * @remarks
   * Indicates whether the vulnerability poses a real risk. Valid values:
   * - **true**: Yes. The vulnerability is not an image vulnerability and the fix priority score is greater than or equal to 13.5.
   * - **false**: No.
   */
  realRisk?: boolean;
  /**
   * @remarks
   * The region ID of the instance.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The list of CVE IDs associated with the vulnerability. Multiple IDs are separated by commas (,).
   * 
   * @example
   * CVE-2017-7518,CVE-2017-12188
   */
  related?: string;
  /**
   * @remarks
   * The timestamp when the vulnerability was fixed. The value is a UNIX timestamp in milliseconds. This field is populated only when the fix is initiated from the console.
   * 
   * @example
   * 1541207563000
   */
  repairTs?: number;
  /**
   * @remarks
   * The return code of the fix operation. A value of **0** indicates a successful fix. A non-zero value indicates a failure code. Known failure codes include: 202 (check timeout), 8038 or 9003 (version mismatch), 9000 (incomplete fix information), 9001 (package not ready), 9002 (execution timeout), 9004 (communication failure), 9005 (system version too low), 9006 (fix exception), 9007 (retry timeout), and 9008 (RPM collection timeout). The pre-check success code is 8888. The pre_ prefix is removed during display.
   * 
   * @example
   * 0
   */
  resultCode?: string;
  /**
   * @remarks
   * The return message of the fix operation, which corresponds to the ResultCode. Example: timeout.
   * 
   * @example
   * timeout
   */
  resultMessage?: string;
  /**
   * @remarks
   * The vulnerability rule tag, such as **AI** (AI component vulnerabilities). This field is not populated for the CVE (host Linux software vulnerability) path of this API and is always empty. The example is provided only for reference of the field format.
   * 
   * @example
   * AI
   */
  ruleTag?: string;
  /**
   * @remarks
   * The vulnerability status. This API returns only the following valid values:
   * - **1**: Unfixed.
   * - **2**: Fix failed.
   * - **4**: Fixing.
   * - **6**: Verifying.
   * - **7**: Fixed.
   * - **8**: Fixed and pending restart.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The vulnerability label, which indicates the source of the matching pattern. Valid values:
   * - **oval**: system vulnerability matched by using the OVAL pattern.
   * - **custom**: Vulnerabilities matched by using the custom pattern.
   * This field can be empty for vulnerabilities from other sources or historical data.
   * 
   * @example
   * oval
   */
  tag?: string;
  /**
   * @remarks
   * The vulnerability type. This value is fixed as **cve** (Linux software vulnerability) for this API.
   * 
   * @example
   * cve
   */
  type?: string;
  /**
   * @remarks
   * The UUID of the asset instance (server), which is the same as the Uuid request parameter.
   * 
   * @example
   * 04c56617-23fc-43a5-ab9b-****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      aliasName: 'AliasName',
      authVersion: 'AuthVersion',
      bind: 'Bind',
      extendContentJson: 'ExtendContentJson',
      firstTs: 'FirstTs',
      groupId: 'GroupId',
      image: 'Image',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      internetIp: 'InternetIp',
      intranetIp: 'IntranetIp',
      k8sClusterId: 'K8sClusterId',
      k8sNamespace: 'K8sNamespace',
      k8sNodeId: 'K8sNodeId',
      k8sNodeName: 'K8sNodeName',
      k8sPodName: 'K8sPodName',
      lastTs: 'LastTs',
      modifyTs: 'ModifyTs',
      name: 'Name',
      namespace: 'Namespace',
      necessity: 'Necessity',
      online: 'Online',
      osName: 'OsName',
      osVersion: 'OsVersion',
      primaryId: 'PrimaryId',
      progress: 'Progress',
      raspDefend: 'RaspDefend',
      raspStatus: 'RaspStatus',
      realRisk: 'RealRisk',
      regionId: 'RegionId',
      related: 'Related',
      repairTs: 'RepairTs',
      resultCode: 'ResultCode',
      resultMessage: 'ResultMessage',
      ruleTag: 'RuleTag',
      status: 'Status',
      tag: 'Tag',
      type: 'Type',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliasName: 'string',
      authVersion: 'string',
      bind: 'boolean',
      extendContentJson: DescribeAutoFixVulListResponseBodyDataVulRecordsExtendContentJson,
      firstTs: 'number',
      groupId: 'number',
      image: 'string',
      instanceId: 'string',
      instanceName: 'string',
      internetIp: 'string',
      intranetIp: 'string',
      k8sClusterId: 'string',
      k8sNamespace: 'string',
      k8sNodeId: 'string',
      k8sNodeName: 'string',
      k8sPodName: 'string',
      lastTs: 'number',
      modifyTs: 'number',
      name: 'string',
      namespace: 'string',
      necessity: 'string',
      online: 'boolean',
      osName: 'string',
      osVersion: 'string',
      primaryId: 'number',
      progress: 'number',
      raspDefend: 'number',
      raspStatus: 'number',
      realRisk: 'boolean',
      regionId: 'string',
      related: 'string',
      repairTs: 'number',
      resultCode: 'string',
      resultMessage: 'string',
      ruleTag: 'string',
      status: 'number',
      tag: 'string',
      type: 'string',
      uuid: 'string',
    };
  }

  validate() {
    if(this.extendContentJson && typeof (this.extendContentJson as any).validate === 'function') {
      (this.extendContentJson as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAutoFixVulListResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The pagination information object. Fields may be empty in scenarios with no results, such as when no matching batches are found or the Uuid is empty.
   */
  pageInfo?: DescribeAutoFixVulListResponseBodyDataPageInfo;
  /**
   * @remarks
   * The list of vulnerability records. Each item represents a CVE (Linux software) vulnerability record for the server, including the status, fix progress, fix necessity, extended information, and server and container information. This list includes only vulnerabilities covered by automatic fix batches and with a status of 1, 2, 4, 6, 7, or 8.
   */
  vulRecords?: DescribeAutoFixVulListResponseBodyDataVulRecords[];
  static names(): { [key: string]: string } {
    return {
      pageInfo: 'PageInfo',
      vulRecords: 'VulRecords',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageInfo: DescribeAutoFixVulListResponseBodyDataPageInfo,
      vulRecords: { 'type': 'array', 'itemType': DescribeAutoFixVulListResponseBodyDataVulRecords },
    };
  }

  validate() {
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    if(Array.isArray(this.vulRecords)) {
      $dara.Model.validateArray(this.vulRecords);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAutoFixVulListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code. A value of **200** indicates success. Any other value indicates failure. You can use this field to determine the cause of the failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The data object returned in the response, which includes pagination information (PageInfo) and a list of vulnerability records (VulRecords).
   */
  data?: DescribeAutoFixVulListResponseBodyData;
  /**
   * @remarks
   * The ID of the request. This unique identifier is generated by Alibaba Cloud for the request and can be used to troubleshoot issues.
   * 
   * @example
   * 2F26AB2A-1075-488F-8472-40E5DB486ACC
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the API call is successful. Valid values:
   * - **true**: The API call is successful.
   * - **false**: The API call failed.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: DescribeAutoFixVulListResponseBodyData,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

