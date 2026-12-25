// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListExtensionsResponseBodyPagingInfoExtensionsBindEventList extends $dara.Model {
  /**
   * @remarks
   * The code of the extension point event. You can use this value as the EventCode parameter for ListEnabledExtensionsForProject.
   * 
   * @example
   * commit-file
   */
  eventCode?: string;
  /**
   * @remarks
   * The name of the extension point event.
   * 
   * @example
   * Pre-submission event for a file
   */
  eventName?: string;
  static names(): { [key: string]: string } {
    return {
      eventCode: 'EventCode',
      eventName: 'EventName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventCode: 'string',
      eventName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListExtensionsResponseBodyPagingInfoExtensions extends $dara.Model {
  /**
   * @remarks
   * The list of extension point events bound to the extension.
   */
  bindEventList?: ListExtensionsResponseBodyPagingInfoExtensionsBindEventList[];
  /**
   * @remarks
   * The unique code of the extension. You can use this code to query details or enable and disable the extension in a workspace.
   * 
   * @example
   * a12bc3456789426e9f013ab456789def
   */
  extensionCode?: string;
  /**
   * @remarks
   * The description of the extension.
   * 
   * @example
   * Check whether the code meets team specifications before submitting an SQL file
   */
  extensionDesc?: string;
  /**
   * @remarks
   * The name of the extension.
   * 
   * @example
   * SQL submission specification check
   */
  extensionName?: string;
  /**
   * @remarks
   * The user ID of the extension owner.
   * 
   * @example
   * 21323672****5500
   */
  owner?: string;
  /**
   * @remarks
   * The status of the extension. Valid values:
   * - 0: testing.
   * - 1: online.
   * - 2: disabled.
   * - 3: invalid.
   * - 4: pending approval.
   * - 5: approved.
   * - 6: rejected.
   * To check whether the extension is enabled in a workspace, call the ListEnabledExtensionsForProject operation.
   * 
   * @example
   * 1
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      bindEventList: 'BindEventList',
      extensionCode: 'ExtensionCode',
      extensionDesc: 'ExtensionDesc',
      extensionName: 'ExtensionName',
      owner: 'Owner',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bindEventList: { 'type': 'array', 'itemType': ListExtensionsResponseBodyPagingInfoExtensionsBindEventList },
      extensionCode: 'string',
      extensionDesc: 'string',
      extensionName: 'string',
      owner: 'string',
      status: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.bindEventList)) {
      $dara.Model.validateArray(this.bindEventList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListExtensionsResponseBodyPagingInfo extends $dara.Model {
  /**
   * @remarks
   * The list of custom extensions on the current page. An empty array is returned if the page number exceeds the total number of pages.
   */
  extensions?: ListExtensionsResponseBodyPagingInfoExtensions[];
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The maximum number of records returned per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of custom extensions that meet the query conditions across all pages.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      extensions: 'Extensions',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extensions: { 'type': 'array', 'itemType': ListExtensionsResponseBodyPagingInfoExtensions },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.extensions)) {
      $dara.Model.validateArray(this.extensions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListExtensionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The paginated results of custom extensions.
   */
  pagingInfo?: ListExtensionsResponseBodyPagingInfo;
  /**
   * @remarks
   * The unique identifier of the request. Provide this value when you troubleshoot issues.
   * 
   * @example
   * 4BFA702A-9F6B-4ACF-81B5-0E6EF10EE821
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      pagingInfo: 'PagingInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pagingInfo: ListExtensionsResponseBodyPagingInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(this.pagingInfo && typeof (this.pagingInfo as any).validate === 'function') {
      (this.pagingInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

