// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateInterceptionTargetRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the application name included in the network object.
   * 
   * @example
   * frontend
   */
  appName?: string;
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * cc20a1024011c44b6a8710d6f8b****
   */
  clusterId?: string;
  /**
   * @remarks
   * The cluster name.
   * 
   * @example
   * sas-test-cnnf
   */
  clusterName?: string;
  /**
   * @remarks
   * Specifies the list of images included in the network object.
   */
  imageList?: string[];
  /**
   * @remarks
   * Specifies the namespace included in the network object.
   * 
   * This parameter is required.
   * 
   * @example
   * default
   */
  namespace?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to query this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * Specifies the list of tags included in the network object.
   */
  tagList?: string[];
  /**
   * @remarks
   * The name of the interception target.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  targetName?: string;
  /**
   * @remarks
   * The object type. Valid values:
   * - **IMAGE**: image
   * 
   * This parameter is required.
   * 
   * @example
   * IMAGE
   */
  targetType?: string;
  static names(): { [key: string]: string } {
    return {
      appName: 'AppName',
      clusterId: 'ClusterId',
      clusterName: 'ClusterName',
      imageList: 'ImageList',
      namespace: 'Namespace',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      tagList: 'TagList',
      targetName: 'TargetName',
      targetType: 'TargetType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appName: 'string',
      clusterId: 'string',
      clusterName: 'string',
      imageList: { 'type': 'array', 'itemType': 'string' },
      namespace: 'string',
      resourceDirectoryAccountId: 'number',
      tagList: { 'type': 'array', 'itemType': 'string' },
      targetName: 'string',
      targetType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.imageList)) {
      $dara.Model.validateArray(this.imageList);
    }
    if(Array.isArray(this.tagList)) {
      $dara.Model.validateArray(this.tagList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

