// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePropertySoftwareDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the returned results. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies whether fuzzy match is supported for the software name. Set the value to 1 to enable fuzzy match. Any other value or an empty value disables fuzzy match.
   * 
   * @example
   * 1
   */
  extend?: string;
  /**
   * @remarks
   * The end timestamp of the software update. Unit: milliseconds.
   * 
   * @example
   * 1650012695000
   */
  installTimeEnd?: number;
  /**
   * @remarks
   * The start timestamp of the software update. Unit: milliseconds.
   * 
   * @example
   * 1649321495000
   */
  installTimeStart?: number;
  /**
   * @remarks
   * The name of the software to query.
   * 
   * @example
   * kernel
   */
  name?: string;
  /**
   * @remarks
   * The token that marks the starting position for the current read operation. An empty value indicates that the read operation starts from the beginning.
   * 
   * > You do not need to specify this parameter for the first call. The response will include a NextToken for the second call. Subsequent calls will also return a NextToken for the next call.
   * 
   * @example
   * E17B501887A2D3AA5E8360A6EFA3B***
   */
  nextToken?: string;
  /**
   * @remarks
   * The Settings for paging in a paged query. The number of Asset Fingerprints entries for software assets to return on each page. Default value: **10**, which indicates that 10 Asset Fingerprints entries for software assets are returned on each page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The installation path of the software.
   * 
   * @example
   * /etc/test
   */
  path?: string;
  /**
   * @remarks
   * The name or IP address of the server to query.
   * 
   * @example
   * 192.168.XX.XX
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the member accounts in the Resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The version information of the software.
   * 
   * @example
   * 3.10.0
   */
  softwareVersion?: string;
  /**
   * @remarks
   * Specifies whether to use the NextToken method to retrieve the asset list. If this parameter is used, TotalCount is not returned. Valid values:
   * 
   * - **true**: uses the NextToken method.
   * - **false**: does not use the NextToken method.
   * 
   * @example
   * true
   */
  useNextToken?: boolean;
  /**
   * @remarks
   * The UUID of the server.
   * 
   * @example
   * 50d213b4-3a35-427a-b8a5-****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      extend: 'Extend',
      installTimeEnd: 'InstallTimeEnd',
      installTimeStart: 'InstallTimeStart',
      name: 'Name',
      nextToken: 'NextToken',
      pageSize: 'PageSize',
      path: 'Path',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      softwareVersion: 'SoftwareVersion',
      useNextToken: 'UseNextToken',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      extend: 'string',
      installTimeEnd: 'number',
      installTimeStart: 'number',
      name: 'string',
      nextToken: 'string',
      pageSize: 'number',
      path: 'string',
      remark: 'string',
      resourceDirectoryAccountId: 'number',
      softwareVersion: 'string',
      useNextToken: 'boolean',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

