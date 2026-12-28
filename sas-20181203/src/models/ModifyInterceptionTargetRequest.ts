// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyInterceptionTargetRequest extends $dara.Model {
  /**
   * @remarks
   * The application name.
   * >You can call the [DescribeContainerTags](~~DescribeContainerTags~~) operation to obtain this parameter.
   * 
   * @example
   * yasintt-daemonst
   */
  appName?: string;
  /**
   * @remarks
   * The list of images.
   * >You can call the [DescribeContainerTags](~~DescribeContainerTags~~) operation to obtain this parameter.
   */
  imageList?: string[];
  /**
   * @remarks
   * The namespace.
   * >You can call the [DescribeContainerTags](~~DescribeContainerTags~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * demo4
   */
  namespace?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The list of tags.
   * >You can call the [DescribeContainerTags](~~DescribeContainerTags~~) operation to obtain this parameter.
   */
  tagList?: string[];
  /**
   * @remarks
   * The ID of the network object.
   * >You can call the [ListInterceptionTargetPage](~~ListInterceptionTargetPage~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 400913
   */
  targetId?: number;
  /**
   * @remarks
   * The name.
   * 
   * This parameter is required.
   * 
   * @example
   * test001
   */
  targetName?: string;
  /**
   * @remarks
   * The target type. Valid values:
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
      imageList: 'ImageList',
      namespace: 'Namespace',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      tagList: 'TagList',
      targetId: 'TargetId',
      targetName: 'TargetName',
      targetType: 'TargetType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appName: 'string',
      imageList: { 'type': 'array', 'itemType': 'string' },
      namespace: 'string',
      resourceDirectoryAccountId: 'number',
      tagList: { 'type': 'array', 'itemType': 'string' },
      targetId: 'number',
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

