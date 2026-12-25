// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeHybridProxyLinkedClientListRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the proxy cluster. You can view the name in the Security Center console.
   * > **ProxyUuid** and **ClusterName** cannot be empty at the same time. If neither is provided, the API returns an HTTP 400 error with the error code -101.
   * 
   * @example
   * office-proxy
   */
  clusterName?: string;
  /**
   * @remarks
   * The page number of the current page returned during paging for a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The maximum number of entries to return on each page during paging for a paged query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The UUID of the proxy node.
   * > You can call the [DescribeHybridProxyList](~~DescribeHybridProxyList~~) operation to obtain this parameter from the ProxyList[].ProxyUuid field in the response.
   * > **ProxyUuid** and **ClusterName** cannot be empty at the same time. If neither is provided, the API returns an HTTP 400 error with the error code -101.
   * 
   * @example
   * inet-proxy-3bb11fad-37d6-4aee-9c37-b0ad1612XXXX
   */
  proxyUuid?: string;
  /**
   * @remarks
   * The remarks.
   * 
   * @example
   * test
   */
  remark?: string;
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
   * The unique key of the Security Center client. You can query the asset to obtain the UUID of the Security Center client installed on the server.
   * 
   * @example
   * 80d2f7d6-31a9-4d7f-8ff4-7ecc42f89ca****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      clusterName: 'ClusterName',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      proxyUuid: 'ProxyUuid',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterName: 'string',
      currentPage: 'number',
      pageSize: 'number',
      proxyUuid: 'string',
      remark: 'string',
      resourceDirectoryAccountId: 'number',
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

