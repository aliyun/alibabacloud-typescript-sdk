// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeImageInstancesResponseBodyImageInstanceList extends $dara.Model {
  /**
   * @remarks
   * The number of security alerts for the image.
   * 
   * @example
   * 0
   */
  alarmCount?: number;
  /**
   * @remarks
   * Specifies whether security alerts exist for the image. Valid values:
   * - **YES**: Security alerts exist.
   * - **NO**: No security alerts exist.
   * 
   * @example
   * NO
   */
  alarmStatus?: string;
  /**
   * @remarks
   * Specifies whether the image is deployed. Valid values:
   * - **0**: Not deployed.
   * - **1**: Deployed.
   * 
   * @example
   * 1
   */
  deployed?: number;
  /**
   * @remarks
   * The digest value of the image.
   * 
   * @example
   * a5ccdd9b166b67e02954aa9b618fe19b7968bd56a15463d2ad7f2643ba5b****
   */
  digest?: string;
  /**
   * @remarks
   * The endpoint of the image resource.
   * 
   * @example
   * []
   */
  endpoints?: string;
  /**
   * @remarks
   * The number of baseline risks.
   * 
   * @example
   * 0
   */
  hcCount?: number;
  /**
   * @remarks
   * The baseline risk status. Valid values:
   * 
   * - **NO**: No baseline risks exist.
   * - **YES**: Baseline risks exist.
   * 
   * @example
   * NO
   */
  hcStatus?: string;
  /**
   * @remarks
   * The timestamp when the image was created. Unit: milliseconds.
   * 
   * @example
   * 1600069948849
   */
  imageCreate?: string;
  /**
   * @remarks
   * The ID of the image.
   * 
   * @example
   * c20987f18b130f9d144c9828df630417e2a9523148930dc3963e9d0dab30****
   */
  imageId?: string;
  /**
   * @remarks
   * The size of the image. Unit: MB.
   * 
   * @example
   * 1604487690
   */
  imageSize?: string;
  /**
   * @remarks
   * The timestamp when the image was updated. Unit: milliseconds.
   * 
   * @example
   * 1600069948849
   */
  imageUpdate?: string;
  /**
   * @remarks
   * The instance ID of the image asset.
   * 
   * @example
   * 39010****
   */
  instanceId?: string;
  /**
   * @remarks
   * The timestamp of the latest scan. Unit: milliseconds.
   * 
   * @example
   * 1721363159000
   */
  lastScanTime?: number;
  /**
   * @remarks
   * The timestamp of the last successful scan. The value is a UNIX timestamp in milliseconds. If no successful scan records exist, this parameter is empty.
   * 
   * @example
   * 1796083200000
   */
  lastSuccessfulScanTime?: number;
  /**
   * @remarks
   * The region ID of the image.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The type of the image registry. Valid values:
   * - **acr**: ACR.
   * - **harbor**: Harbor.
   * - **quay**: Quay.
   * - **CI/CD**: CI/CD repository.
   * 
   * @example
   * acr
   */
  registryType?: string;
  /**
   * @remarks
   * The ID of the image repository.
   * 
   * @example
   * f2b86d20bf0855af6aa268ce90fd****
   */
  repoId?: string;
  /**
   * @remarks
   * The name of the image repository.
   * 
   * @example
   * sas-script-test
   */
  repoName?: string;
  /**
   * @remarks
   * The namespace of the image repository.
   * 
   * @example
   * sas-demo
   */
  repoNamespace?: string;
  /**
   * @remarks
   * The type of the repository. Valid values:
   * 
   * - **private**: Private repository.
   * - **public**: Public repository.
   * 
   * @example
   * private
   */
  repoType?: string;
  /**
   * @remarks
   * Specifies whether risks exist. Valid values:
   * 
   * - **NO**: No risks exist.
   * - **YES**: Risks exist.
   * 
   * @example
   * NO
   */
  riskStatus?: string;
  /**
   * @remarks
   * The scan progress of the image. Valid values: 0 to 100.
   * 
   * @example
   * 100
   */
  scaProgress?: number;
  /**
   * @remarks
   * The error code of the image scan result. Valid values:
   * 
   * - **TASK_NOT_EXISTS**: The task does not exist.
   * - **TASK_NOT_SUPPORT_REGION**: The task is not supported in the region.
   * - **forbid_create_repeat_task**: Duplicate tasks are not allowed.
   * 
   * @example
   * TASK_NOT_SUPPORT_REGION
   */
  scaResult?: string;
  /**
   * @remarks
   * The scan status of the image. Valid values:
   * - **INIT**: The image scan is pending.
   * - **START**: The image scan is started.
   * - **MESSAGE_SEND**: The image scan message is sent.
   * - **START_RUN**: The image analysis task is started.
   * - **DOWNLOAD**: The image is downloaded for scanning.
   * - **PRE_ANALYZER**: The image pre-analysis is started.
   * - **WEB_SHELL_ANALYZER**: The image webshell analysis is completed.
   * - **CVE_ANALYZER**: The image CVE analysis is completed.
   * - **BIN_ANALYZER**: The image binary analysis is completed.
   * - **OTHER_ANALYZER**: The image extended analysis is completed.
   * - **SUCCESS**: The image scan is completed.
   * - **PRE_ANALYZER_SUCCESS**: The image pre-analysis is completed.
   * - **FAIL**: The image scan failed.
   * - **TIMEOUT**: The image scan timed out.
   * 
   * @example
   * SUCCESS
   */
  scaStatus?: string;
  /**
   * @remarks
   * The business purpose tag of the image.
   * 
   * @example
   * PAI
   */
  sourceBizTag?: string;
  /**
   * @remarks
   * The status of the image. Valid values:
   * - **NORMAL**: Normal.
   * 
   * @example
   * NORMAL
   */
  status?: string;
  /**
   * @remarks
   * The tag of the image.
   * 
   * @example
   * mysql_5.7
   */
  tag?: string;
  /**
   * @remarks
   * The UUID of the server.
   * 
   * @example
   * 12f80307-60aa-4efa-863a-56d72fb****
   */
  uuid?: string;
  /**
   * @remarks
   * The number of vulnerabilities in the image.
   * 
   * @example
   * 0
   */
  vulCount?: number;
  /**
   * @remarks
   * Specifies whether vulnerabilities exist in the image. Valid values:
   * - **YES**: Vulnerabilities exist.
   * - **NO**: No vulnerabilities exist.
   * 
   * @example
   * NO
   */
  vulStatus?: string;
  static names(): { [key: string]: string } {
    return {
      alarmCount: 'AlarmCount',
      alarmStatus: 'AlarmStatus',
      deployed: 'Deployed',
      digest: 'Digest',
      endpoints: 'Endpoints',
      hcCount: 'HcCount',
      hcStatus: 'HcStatus',
      imageCreate: 'ImageCreate',
      imageId: 'ImageId',
      imageSize: 'ImageSize',
      imageUpdate: 'ImageUpdate',
      instanceId: 'InstanceId',
      lastScanTime: 'LastScanTime',
      lastSuccessfulScanTime: 'LastSuccessfulScanTime',
      regionId: 'RegionId',
      registryType: 'RegistryType',
      repoId: 'RepoId',
      repoName: 'RepoName',
      repoNamespace: 'RepoNamespace',
      repoType: 'RepoType',
      riskStatus: 'RiskStatus',
      scaProgress: 'ScaProgress',
      scaResult: 'ScaResult',
      scaStatus: 'ScaStatus',
      sourceBizTag: 'SourceBizTag',
      status: 'Status',
      tag: 'Tag',
      uuid: 'Uuid',
      vulCount: 'VulCount',
      vulStatus: 'VulStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alarmCount: 'number',
      alarmStatus: 'string',
      deployed: 'number',
      digest: 'string',
      endpoints: 'string',
      hcCount: 'number',
      hcStatus: 'string',
      imageCreate: 'string',
      imageId: 'string',
      imageSize: 'string',
      imageUpdate: 'string',
      instanceId: 'string',
      lastScanTime: 'number',
      lastSuccessfulScanTime: 'number',
      regionId: 'string',
      registryType: 'string',
      repoId: 'string',
      repoName: 'string',
      repoNamespace: 'string',
      repoType: 'string',
      riskStatus: 'string',
      scaProgress: 'number',
      scaResult: 'string',
      scaStatus: 'string',
      sourceBizTag: 'string',
      status: 'string',
      tag: 'string',
      uuid: 'string',
      vulCount: 'number',
      vulStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeImageInstancesResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of images returned on the current page.
   * 
   * @example
   * 4
   */
  count?: number;
  /**
   * @remarks
   * The page number of the current page in a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The number of images returned on each page in a paging query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of images returned.
   * 
   * @example
   * 69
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

export class DescribeImageInstancesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of images.
   */
  imageInstanceList?: DescribeImageInstancesResponseBodyImageInstanceList[];
  /**
   * @remarks
   * The pagination information of the query results.
   */
  pageInfo?: DescribeImageInstancesResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request, which is generated by Alibaba Cloud to uniquely identify the request. You can use this ID to troubleshoot issues.
   * 
   * @example
   * BE120DAB-F4E7-4C53-ADC3-A97578ABF384
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      imageInstanceList: 'ImageInstanceList',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageInstanceList: { 'type': 'array', 'itemType': DescribeImageInstancesResponseBodyImageInstanceList },
      pageInfo: DescribeImageInstancesResponseBodyPageInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.imageInstanceList)) {
      $dara.Model.validateArray(this.imageInstanceList);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

