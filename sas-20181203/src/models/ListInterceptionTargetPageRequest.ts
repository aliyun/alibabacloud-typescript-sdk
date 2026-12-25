// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListInterceptionTargetPageRequest extends $dara.Model {
  /**
   * @remarks
   * The application name of the network object.
   * 
   * @example
   * frontend
   */
  appName?: string;
  /**
   * @remarks
   * Specifies the page number from which to display the query results. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The list of images contained in the network object.
   */
  imageList?: string[];
  /**
   * @remarks
   * The namespace of the network object.
   * 
   * @example
   * default
   */
  namespace?: string;
  /**
   * @remarks
   * Specifies the maximum number of entries to return on each page in a paging query. Default value: 20. If this parameter is left empty, 20 entries are returned by default.
   * > Do not leave this parameter empty.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The list of tags contained in the network object.
   */
  tagList?: string[];
  /**
   * @remarks
   * The name of the network object.
   * 
   * @example
   * source-test-obj-0****
   */
  targetName?: string;
  /**
   * @remarks
   * The object type. Valid values:
   * - IMAGE: Image.
   * 
   * @example
   * IMAGE
   */
  targetType?: string;
  static names(): { [key: string]: string } {
    return {
      appName: 'AppName',
      currentPage: 'CurrentPage',
      imageList: 'ImageList',
      namespace: 'Namespace',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      tagList: 'TagList',
      targetName: 'TargetName',
      targetType: 'TargetType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appName: 'string',
      currentPage: 'number',
      imageList: { 'type': 'array', 'itemType': 'string' },
      namespace: 'string',
      pageSize: 'number',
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

