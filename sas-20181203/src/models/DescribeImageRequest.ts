// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeImageRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the Container Registry Enterprise Edition instance. The ID is in the cri-xxx format.
   * > You can obtain the instance ID by calling the ListInstance operation of Container Registry. The SAS asset ID returned by DescribeImageInstances is not applicable to this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * cri-hfs6gaawhyu6****
   */
  imageInstanceId?: string;
  /**
   * @remarks
   * The region ID of the Container Registry Enterprise Enterprise instance.
   * > The region ID must be the same as the region where the Enterprise Enterprise instance specified by ImageInstanceId is deployed, such as cn-hangzhou.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  imageRegionId?: string;
  /**
   * @remarks
   * The ID of the Container Registry Enterprise Edition repository. The ID is in the crr-xxx format.
   * > You can obtain the repository ID by calling the ListRepository operation of Container Registry. The repository ID returned by DescribeImageInstances is not applicable to this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * crr-7i88t7lx3fmf****
   */
  imageRepoId?: string;
  /**
   * @remarks
   * The tag of the image in the Container Registry Enterprise Edition repository.
   * > You can obtain the image tag by calling the ListRepoTag operation of Container Registry. The server verifies that the tag exists in the specified repository.
   * 
   * This parameter is required.
   * 
   * @example
   * 1.8.0.15
   */
  imageTag?: string;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      imageInstanceId: 'ImageInstanceId',
      imageRegionId: 'ImageRegionId',
      imageRepoId: 'ImageRepoId',
      imageTag: 'ImageTag',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageInstanceId: 'string',
      imageRegionId: 'string',
      imageRepoId: 'string',
      imageTag: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

