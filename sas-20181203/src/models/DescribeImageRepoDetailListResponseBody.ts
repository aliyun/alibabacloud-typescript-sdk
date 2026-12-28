// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeImageRepoDetailListResponseBodyImageRepoResponses extends $dara.Model {
  /**
   * @remarks
   * The number of security alerts for the image repository.
   * 
   * @example
   * 0
   */
  alarmCount?: number;
  /**
   * @remarks
   * Indicates whether the image repository has security alerts. Valid values:
   * - **YES**: Yes.
   * - **NO**: No.
   * 
   * @example
   * NO
   */
  alarmStatus?: string;
  /**
   * @remarks
   * The address of the image repository.
   * 
   * @example
   * [
   *       {
   *             "domains": [
   *                   "****.cn-shenzhen.cr.aliyuncs.com"
   *             ],
   *             "type": "internet"
   *       },
   *       {
   *             "domains": [
   *                   "****.cn-shenzhen.cr.aliyuncs.com"
   *             ],
   *             "type": "intranet"
   *       },
   *       {
   *             "domains": [
   *                   "****.cn-shenzhen.cr.aliyuncs.com"
   *             ],
   *             "type": "vpc"
   *       }
   * ]
   */
  endpoints?: string;
  /**
   * @remarks
   * The number of risky images in the image repository.
   * 
   * @example
   * 2
   */
  hasRiskImageCount?: number;
  /**
   * @remarks
   * The number of baseline risks in the image repository.
   * 
   * @example
   * 0
   */
  hcCount?: number;
  /**
   * @remarks
   * Indicates whether the image repository has baseline risks. Valid values:
   * 
   * - **NO**: No.
   * - **YES**: Yes.
   * 
   * @example
   * NO
   */
  hcStatus?: string;
  /**
   * @remarks
   * The number of images.
   * 
   * @example
   * 3
   */
  imageCount?: number;
  /**
   * @remarks
   * The instance ID of the image asset.
   * 
   * @example
   * i-uf6fsg6xlmorug5****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region ID of the image instance.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The type of the image repository. Valid values:
   * - **acr**: acr.
   * - **harbor**: harbor.
   * - **quay**: quay.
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
   * crr-2chlzf47w2rk****
   */
  repoId?: string;
  /**
   * @remarks
   * The name of the image repository.
   * 
   * @example
   * zeus
   */
  repoName?: string;
  /**
   * @remarks
   * The namespace of the image repository.
   * 
   * @example
   * test-dev
   */
  repoNamespace?: string;
  /**
   * @remarks
   * Indicates whether the image repository has security risks. Valid values:
   * 
   * - **YES**: Yes.
   * - **NO**: No.
   * 
   * @example
   * NO
   */
  riskStatus?: string;
  /**
   * @remarks
   * The image business purpose tag.
   * 
   * @example
   * PAI
   */
  sourceBizTag?: string;
  /**
   * @remarks
   * The number of vulnerabilities in the image repository.
   * 
   * @example
   * 0
   */
  vulCount?: number;
  /**
   * @remarks
   * Indicates whether the image repository has vulnerabilities. Valid values:
   * - **YES**: Yes.
   * - **NO**: No.
   * 
   * @example
   * NO
   */
  vulStatus?: string;
  static names(): { [key: string]: string } {
    return {
      alarmCount: 'AlarmCount',
      alarmStatus: 'AlarmStatus',
      endpoints: 'Endpoints',
      hasRiskImageCount: 'HasRiskImageCount',
      hcCount: 'HcCount',
      hcStatus: 'HcStatus',
      imageCount: 'ImageCount',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      registryType: 'RegistryType',
      repoId: 'RepoId',
      repoName: 'RepoName',
      repoNamespace: 'RepoNamespace',
      riskStatus: 'RiskStatus',
      sourceBizTag: 'SourceBizTag',
      vulCount: 'VulCount',
      vulStatus: 'VulStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alarmCount: 'number',
      alarmStatus: 'string',
      endpoints: 'string',
      hasRiskImageCount: 'number',
      hcCount: 'number',
      hcStatus: 'string',
      imageCount: 'number',
      instanceId: 'string',
      regionId: 'string',
      registryType: 'string',
      repoId: 'string',
      repoName: 'string',
      repoNamespace: 'string',
      riskStatus: 'string',
      sourceBizTag: 'string',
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

export class DescribeImageRepoDetailListResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of entries returned on the current page in a paging query.
   * 
   * @example
   * 2
   */
  count?: number;
  /**
   * @remarks
   * The current page number in a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The maximum number of entries returned per page in a paging query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of image repositories.
   * 
   * @example
   * 19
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

export class DescribeImageRepoDetailListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of image repositories.
   */
  imageRepoResponses?: DescribeImageRepoDetailListResponseBodyImageRepoResponses[];
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: DescribeImageRepoDetailListResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request, which is a unique identifier generated by Alibaba Cloud for the request. You can use the ID to troubleshoot issues.
   * 
   * @example
   * 0B48AB3C-84FC-424D-A01D-B9270EF46038
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      imageRepoResponses: 'ImageRepoResponses',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageRepoResponses: { 'type': 'array', 'itemType': DescribeImageRepoDetailListResponseBodyImageRepoResponses },
      pageInfo: DescribeImageRepoDetailListResponseBodyPageInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.imageRepoResponses)) {
      $dara.Model.validateArray(this.imageRepoResponses);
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

