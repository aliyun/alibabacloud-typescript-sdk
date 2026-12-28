// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PublicSyncAndCreateImageScanTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The information about the image to be imported to the asset center. This parameter is in JSON format and contains the following fields:
   * 
   * - **RegistryType**: The type of the image repository. Valid values:
   *     - acr: ACR Enterprise Edition
   *     - defaultAcr: default ACR
   *     - acrInner: internal ACR
   *     - harbor: Harbor
   *     - quay: Quay
   *     - gitlab: GitLab
   *     - dockerhub: Docker Hub
   * - **RepoId**: The ID of the image repository.
   * - **InstanceId**: The ID of the ACR image repository instance, which is the ID of the ACR Enterprise instance (in the cri-xxx format). The server uses this ID to invoke the ACR Enterprise Edition GetRepository operation to verify the image repository. If the verification failed, IllegalParameter (HTTP 400, error code -101) is returned. Numeric IDs of other image repository types cannot pass this verification.
   * - **RepoNamespace**: The namespace of the image repository.
   * - **RegionId**: The region ID of the image.
   * - **RepoName**: The name of the image repository.
   * - **Digest**: The summary of the image.
   * - **Tag**: The label of the image.
   * - **CreateTime**: The UNIX timestamp when the image was created. Unit: milliseconds.
   * - **UpdateTime**: The UNIX timestamp when the image was updated. Unit: milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"registryType":"acr","repoId":"crr-red9kgqqi0fh75d5","instanceId":"cri-1x2qtjd75ofqvfa8","repoNamespace":"1125","regionId":"cn-hangzhou","repoName":"script1","digest":"b1064a5007786b6f82a50772858e8156bc1e5fbddb7dd20af6922761ad197fe4","tag":"v0113-ver2","createTime":1641267666666,"updateTime":1641267909090}]
   */
  images?: string;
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
   * The IP address of the access source.
   * 
   * @example
   * 1.2.X.X
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      images: 'Images',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      images: 'string',
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

