// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGroupedMaliciousFilesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the cluster to which the server whose abnormal events you want to query belongs.
   * 
   * @example
   * c556c8133b5ad4378b7fc533ddbda****
   */
  clusterId?: string;
  /**
   * @remarks
   * The page number of the page to return. Pages start from page **1**. Default value: **1**.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The name of the malicious file to query.
   * > Fuzzy search is supported.
   * 
   * @example
   * Mining
   */
  fuzzyMaliciousName?: string;
  /**
   * @remarks
   * The digest of the image.
   * 
   * @example
   * 6a5e103187b31a94592a47a5858617f7****
   */
  imageDigest?: string;
  /**
   * @remarks
   * The layer of the image.
   * 
   * @example
   * 27213ad375b53628dd152a5ca****
   */
  imageLayer?: string;
  /**
   * @remarks
   * The tag of the image.
   * 
   * @example
   * 0.2
   */
  imageTag?: string;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The severity levels of the malicious samples in images to query. You can specify multiple values separated by commas (,). Valid values:
   * - **serious**: Urgent
   * - **suspicious**: Suspicious
   * - **remind**: Reminder
   * 
   * @example
   * serious
   */
  levels?: string;
  /**
   * @remarks
   * The MD5 hash of the malicious file.
   * 
   * @example
   * d836968041f7683b5459****
   */
  maliciousMd5?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page during paging in a paged query. Default value: **20**.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: string;
  /**
   * @remarks
   * The ID of the image repository.
   * > You can call the [ListRepository](https://help.aliyun.com/document_detail/145293.html) operation of Container Registry to obtain the repository ID from the **RepoId** response parameter.
   * 
   * @example
   * crr-vridcl4****
   */
  repoId?: string;
  /**
   * @remarks
   * The ID of the Container Registry instance.
   * > You can call the [ListRepository](https://help.aliyun.com/document_detail/145293.html) operation of Container Registry to obtain the instance ID from the **InstanceId** response parameter.
   * 
   * @example
   * cri-datvailb****
   */
  repoInstanceId?: string;
  /**
   * @remarks
   * The name of the image repository.
   * > Fuzzy search is supported.
   * 
   * @example
   * centos
   */
  repoName?: string;
  /**
   * @remarks
   * The name of the namespace to which the image repository belongs.
   * > Fuzzy search is supported.
   * 
   * @example
   * hanghai-namespace
   */
  repoNamespace?: string;
  /**
   * @remarks
   * The region ID of the image repository. Valid values:
   * - **cn-beijing**: China (Beijing)
   * - **cn-zhangjiakou**: China (Zhangjiakou)
   * - **cn-hangzhou**: China (Hangzhou)
   * - **cn-shanghai**: China (Shanghai)
   * - **cn-shenzhen**: China (Shenzhen)
   * - **cn-hongkong**: Hong Kong (China)
   * - **ap-southeast-1**: Singapore
   * - **ap-southeast-5**: Indonesia (Jakarta)
   * - **us-east-1**: US (Virginia)
   * - **us-west-1**: US (Silicon Valley)
   * - **eu-central-1**: Germany (Frankfurt)
   * - **eu-west-1**: UK (London)
   * 
   * @example
   * cn-shanghai
   */
  repoRegionId?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The scan scopes.
   */
  scanRange?: string[];
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      currentPage: 'CurrentPage',
      fuzzyMaliciousName: 'FuzzyMaliciousName',
      imageDigest: 'ImageDigest',
      imageLayer: 'ImageLayer',
      imageTag: 'ImageTag',
      lang: 'Lang',
      levels: 'Levels',
      maliciousMd5: 'MaliciousMd5',
      pageSize: 'PageSize',
      repoId: 'RepoId',
      repoInstanceId: 'RepoInstanceId',
      repoName: 'RepoName',
      repoNamespace: 'RepoNamespace',
      repoRegionId: 'RepoRegionId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      scanRange: 'ScanRange',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      currentPage: 'number',
      fuzzyMaliciousName: 'string',
      imageDigest: 'string',
      imageLayer: 'string',
      imageTag: 'string',
      lang: 'string',
      levels: 'string',
      maliciousMd5: 'string',
      pageSize: 'string',
      repoId: 'string',
      repoInstanceId: 'string',
      repoName: 'string',
      repoNamespace: 'string',
      repoRegionId: 'string',
      resourceDirectoryAccountId: 'number',
      scanRange: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.scanRange)) {
      $dara.Model.validateArray(this.scanRange);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

