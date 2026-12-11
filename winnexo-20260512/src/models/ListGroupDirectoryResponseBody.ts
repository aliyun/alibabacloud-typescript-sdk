// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListGroupDirectoryResponseBodyItemsObjectBindings extends $dara.Model {
  /**
   * @remarks
   * The name of the graph to which the binding belongs.
   * 
   * @example
   * example
   */
  graphName?: string;
  /**
   * @remarks
   * The business ID of the object.
   * 
   * @example
   * example
   */
  objectId?: string;
  /**
   * @remarks
   * The display name of the object.
   * 
   * @example
   * example
   */
  objectName?: string;
  /**
   * @remarks
   * The object type.
   * 
   * @example
   * example
   */
  objectType?: string;
  /**
   * @remarks
   * The display name of the object type.
   * 
   * @example
   * example
   */
  objectTypeName?: string;
  static names(): { [key: string]: string } {
    return {
      graphName: 'graphName',
      objectId: 'objectId',
      objectName: 'objectName',
      objectType: 'objectType',
      objectTypeName: 'objectTypeName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      graphName: 'string',
      objectId: 'string',
      objectName: 'string',
      objectType: 'string',
      objectTypeName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGroupDirectoryResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The name of the user who created the directory or submitted the resource.
   * 
   * @example
   * example
   */
  creatorName?: string;
  /**
   * @remarks
   * The category to which the directory belongs. The output of the service is used, such as normal.
   * 
   * @example
   * example
   */
  directoryKind?: string;
  /**
   * @remarks
   * The directory type. The value is GROUP for physical directories in the workspace. Reference directories retain their original types.
   * 
   * @example
   * example
   */
  directoryType?: string;
  /**
   * @remarks
   * The creation timestamp, in seconds.
   * 
   * @example
   * 1
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The modification timestamp, in seconds.
   * 
   * @example
   * 1
   */
  gmtModified?: number;
  /**
   * @remarks
   * The directoryId of the directory or the sourceId of the resource.
   * 
   * @example
   * source_example
   */
  itemId?: string;
  /**
   * @remarks
   * The content type. Valid values: directory and resource.
   * 
   * @example
   * resource
   */
  itemType?: string;
  /**
   * @remarks
   * The name of the user who last modified the content.
   * 
   * @example
   * example
   */
  modifierName?: string;
  /**
   * @remarks
   * The name of the content.
   * 
   * @example
   * Project resources
   */
  name?: string;
  /**
   * @remarks
   * The list of resource object bindings. This list may be empty if metadata is missing or for referenced resources.
   * 
   * @example
   * []
   */
  objectBindings?: ListGroupDirectoryResponseBodyItemsObjectBindings[];
  /**
   * @remarks
   * Specifies whether the content is a read-only reference. A value of false does not indicate that you have write permissions. Write operations still require the permissions of the creator or storage management administrator.
   * 
   * @example
   * false
   */
  readOnly?: boolean;
  /**
   * @remarks
   * The category to which the resource belongs. The output of the service is used.
   * 
   * @example
   * example
   */
  sourceKind?: string;
  /**
   * @remarks
   * The parsing status of the resource. This parameter has a value only for resource items.
   * 
   * @example
   * READY
   */
  sourceStatus?: string;
  /**
   * @remarks
   * The resource type. This parameter has a value only for resource items. The type display rules of the service are used.
   * 
   * @example
   * example
   */
  sourceType?: string;
  static names(): { [key: string]: string } {
    return {
      creatorName: 'creatorName',
      directoryKind: 'directoryKind',
      directoryType: 'directoryType',
      gmtCreate: 'gmtCreate',
      gmtModified: 'gmtModified',
      itemId: 'itemId',
      itemType: 'itemType',
      modifierName: 'modifierName',
      name: 'name',
      objectBindings: 'objectBindings',
      readOnly: 'readOnly',
      sourceKind: 'sourceKind',
      sourceStatus: 'sourceStatus',
      sourceType: 'sourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      creatorName: 'string',
      directoryKind: 'string',
      directoryType: 'string',
      gmtCreate: 'number',
      gmtModified: 'number',
      itemId: 'string',
      itemType: 'string',
      modifierName: 'string',
      name: 'string',
      objectBindings: { 'type': 'array', 'itemType': ListGroupDirectoryResponseBodyItemsObjectBindings },
      readOnly: 'boolean',
      sourceKind: 'string',
      sourceStatus: 'string',
      sourceType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.objectBindings)) {
      $dara.Model.validateArray(this.objectBindings);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGroupDirectoryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. A value of 200 indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The direct child directories and resources on the current page. The queried directory itself is not included, and the results are not recursively expanded.
   * 
   * @example
   * []
   */
  items?: ListGroupDirectoryResponseBodyItems[];
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * The requested resource does not exist
   */
  message?: string;
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The request tracking ID.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries before pagination after filtering, including matched physical content and referenced content.
   * 
   * @example
   * 10
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      items: 'items',
      message: 'message',
      page: 'page',
      pageSize: 'pageSize',
      requestId: 'requestId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      items: { 'type': 'array', 'itemType': ListGroupDirectoryResponseBodyItems },
      message: 'string',
      page: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

