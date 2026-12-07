// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeUnusualDesktopUserResponseBodyUnusualDesktopUsers extends $dara.Model {
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * cn-shanghai+dir-48*
   */
  officeSiteId?: string;
  /**
   * @remarks
   * The workspace name.
   * 
   * @example
   * WUYING Workspace 01
   */
  officeSiteName?: string;
  /**
   * @remarks
   * The resource ID, which is the cloud desktop ID or cloud desktop pool ID.
   * 
   * @example
   * ecd-65zx70kkumz38p3v*
   */
  resourceId?: string;
  /**
   * @remarks
   * The resource name, which is the cloud desktop name or cloud desktop pool name.
   * 
   * @example
   * user01\"s desktop
   */
  resourceName?: string;
  /**
   * @remarks
   * The resource type. A value of desktop indicates a cloud desktop, and a value of desktopGroup indicates a cloud desktop pool.
   * 
   * @example
   * desktop
   */
  resourceType?: string;
  /**
   * @remarks
   * The name of the unavailable AD domain account.
   * 
   * @example
   * user01
   */
  unusualUser?: string;
  static names(): { [key: string]: string } {
    return {
      officeSiteId: 'OfficeSiteId',
      officeSiteName: 'OfficeSiteName',
      resourceId: 'ResourceId',
      resourceName: 'ResourceName',
      resourceType: 'ResourceType',
      unusualUser: 'UnusualUser',
    };
  }

  static types(): { [key: string]: any } {
    return {
      officeSiteId: 'string',
      officeSiteName: 'string',
      resourceId: 'string',
      resourceName: 'string',
      resourceType: 'string',
      unusualUser: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeUnusualDesktopUserResponseBody extends $dara.Model {
  /**
   * @remarks
   * The token used to start the next query. If this parameter is empty, no more results are available.
   * 
   * @example
   * caeba0bbb2be03f84eb48b699f0a****
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1CBAFFAB-B697-4049-A9B1-67E1FC5F****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of query results.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  /**
   * @remarks
   * The list of resources associated with unavailable AD domain accounts, including the resource ID, name, workspace information, and the names of the unavailable AD domain accounts.
   */
  unusualDesktopUsers?: DescribeUnusualDesktopUserResponseBodyUnusualDesktopUsers[];
  static names(): { [key: string]: string } {
    return {
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
      unusualDesktopUsers: 'UnusualDesktopUsers',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
      unusualDesktopUsers: { 'type': 'array', 'itemType': DescribeUnusualDesktopUserResponseBodyUnusualDesktopUsers },
    };
  }

  validate() {
    if(Array.isArray(this.unusualDesktopUsers)) {
      $dara.Model.validateArray(this.unusualDesktopUsers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

