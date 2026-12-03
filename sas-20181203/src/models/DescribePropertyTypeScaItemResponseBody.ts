// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePropertyTypeScaItemResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of middleware types returned on the current page.
   * 
   * @example
   * 20
   */
  count?: number;
  /**
   * @remarks
   * The current page number for paging in a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The number of middleware types returned per page for paging in a paged query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of middleware types returned.
   * 
   * @example
   * 69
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

export class DescribePropertyTypeScaItemResponseBodyPropertyTypeItems extends $dara.Model {
  /**
   * @remarks
   * The name of the middleware type.
   * 
   * @example
   * Docker Component
   */
  name?: string;
  /**
   * @remarks
   * The type of the middleware. Valid values:  
   * - **system_service**: System service
   * - **software_library**: Software library
   * - **docker_component**: Container component
   * - **database**: Database
   * - **web_container**: Web container
   * - **jar**: JAR package
   * - **web_framework**: Web framework
   * 
   * @example
   * docker_component
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePropertyTypeScaItemResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: DescribePropertyTypeScaItemResponseBodyPageInfo;
  /**
   * @remarks
   * The middleware types.
   */
  propertyTypeItems?: DescribePropertyTypeScaItemResponseBodyPropertyTypeItems[];
  /**
   * @remarks
   * The ID of the request, which is used to locate and troubleshoot issues.
   * 
   * @example
   * B7A839E8-70AE-591D-8D9E-C5419A22****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      pageInfo: 'PageInfo',
      propertyTypeItems: 'PropertyTypeItems',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageInfo: DescribePropertyTypeScaItemResponseBodyPageInfo,
      propertyTypeItems: { 'type': 'array', 'itemType': DescribePropertyTypeScaItemResponseBodyPropertyTypeItems },
      requestId: 'string',
    };
  }

  validate() {
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    if(Array.isArray(this.propertyTypeItems)) {
      $dara.Model.validateArray(this.propertyTypeItems);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

