// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAffectedMaliciousFileImagesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the ID of the container cluster to query.
   * > You can call the [DescribeGroupedContainerInstances](~~DescribeGroupedContainerInstances~~) operation to obtain this parameter.
   * 
   * @example
   * c60b77fe62093480db6164a3c2fa5****
   */
  clusterId?: string;
  /**
   * @remarks
   * The cluster name.
   * 
   * @example
   * minikube
   */
  clusterName?: string;
  /**
   * @remarks
   * The container ID.
   * 
   * @example
   * cc20a1024011c44b6a8710d6f8b****
   */
  containerId?: string;
  /**
   * @remarks
   * Specifies the page number of the current page returned for a paging query. Pages start from **1**. Default value: **1**.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The container image name.
   * 
   * @example
   * registry.cn-wulanchabu.aliyuncs.com/sas_test/huxin-test-001:nuxeo6-****
   */
  image?: string;
  /**
   * @remarks
   * Specifies the image digest.
   * 
   * @example
   * 6a5e103187b31a94592a47a5858617f7a179ead61df7606****
   */
  imageDigest?: string;
  /**
   * @remarks
   * Specifies the image layer.
   * 
   * @example
   * 27213ad375b53628dd152a5ca****
   */
  imageLayer?: string;
  /**
   * @remarks
   * Specifies the image tag.
   * 
   * @example
   * 0.2
   */
  imageTag?: string;
  /**
   * @remarks
   * Specifies the language of the request and response. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The priority levels. Separate multiple values with commas (,). Valid values:
   * * **serious**: Urgent
   * * **suspicious**: Suspicious
   * * **remind**: Reminder
   * 
   * @example
   * serious,suspicious
   */
  levels?: string;
  /**
   * @remarks
   * Specifies the MD5 hash of the malicious file.
   * > You can call the [DescribeGroupedMaliciousFiles](~~DescribeGroupedMaliciousFiles~~) operation to obtain the MD5 hash of the malicious file.
   * 
   * @example
   * d836968041f7683b5459****
   */
  maliciousMd5?: string;
  /**
   * @remarks
   * The namespace.
   * 
   * @example
   * test-002
   */
  namespace?: string;
  /**
   * @remarks
   * Specifies the maximum number of entries to return on each page in a paging query. Default value: **20**.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: string;
  /**
   * @remarks
   * The pod.
   * 
   * @example
   * 22222-7xsqq
   */
  pod?: string;
  /**
   * @remarks
   * Specifies the ID of the image repository.
   * > You can call the [ListRepository](https://help.aliyun.com/document_detail/145293.html) operation of Container Registry to obtain the repository ID from the **RepoId** response parameter.
   * 
   * @example
   * crr-vridcl4****
   */
  repoId?: string;
  /**
   * @remarks
   * Specifies the ID of the Container Registry instance.
   * > You can call the [ListRepository](https://help.aliyun.com/document_detail/145293.html) operation of Container Registry to obtain the instance ID from the **InstanceId** response parameter.
   * 
   * @example
   * cri-datvailb****
   */
  repoInstanceId?: string;
  /**
   * @remarks
   * Specifies the name of the image repository.
   * > Fuzzy match is supported.
   * 
   * @example
   * centos
   */
  repoName?: string;
  /**
   * @remarks
   * Specifies the name of the namespace to which the image repository belongs.
   * > Fuzzy match is supported.
   * 
   * @example
   * hanghai-namespace
   */
  repoNamespace?: string;
  /**
   * @remarks
   * Specifies the region ID of the image repository. Valid values:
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
   * cn-hangzhou
   */
  repoRegionId?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The collection of scan scopes.
   */
  scanRange?: string[];
  /**
   * @remarks
   * The processing status of the malicious image sample. Valid values:
   * - **0**: Unhandled
   * - **1**: Handled
   * - **2**: Verifying
   * - **3**: Whitelisted
   * 
   * @example
   * 0
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      clusterName: 'ClusterName',
      containerId: 'ContainerId',
      currentPage: 'CurrentPage',
      image: 'Image',
      imageDigest: 'ImageDigest',
      imageLayer: 'ImageLayer',
      imageTag: 'ImageTag',
      lang: 'Lang',
      levels: 'Levels',
      maliciousMd5: 'MaliciousMd5',
      namespace: 'Namespace',
      pageSize: 'PageSize',
      pod: 'Pod',
      repoId: 'RepoId',
      repoInstanceId: 'RepoInstanceId',
      repoName: 'RepoName',
      repoNamespace: 'RepoNamespace',
      repoRegionId: 'RepoRegionId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      scanRange: 'ScanRange',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      clusterName: 'string',
      containerId: 'string',
      currentPage: 'number',
      image: 'string',
      imageDigest: 'string',
      imageLayer: 'string',
      imageTag: 'string',
      lang: 'string',
      levels: 'string',
      maliciousMd5: 'string',
      namespace: 'string',
      pageSize: 'string',
      pod: 'string',
      repoId: 'string',
      repoInstanceId: 'string',
      repoName: 'string',
      repoNamespace: 'string',
      repoRegionId: 'string',
      resourceDirectoryAccountId: 'number',
      scanRange: { 'type': 'array', 'itemType': 'string' },
      status: 'string',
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

