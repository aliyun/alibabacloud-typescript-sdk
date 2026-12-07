// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePropertyScaDetailRequestSearchCriteriaList extends $dara.Model {
  /**
   * @remarks
   * The name of the search condition.
   * 
   * @example
   * Name
   */
  name?: string;
  /**
   * @remarks
   * The filter value of the search condition.
   * 
   * @example
   * test
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePropertyScaDetailRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the type of asset fingerprint to query. Default value: **sca**. Valid values:
   * 
   * - **sca**: Middleware.
   * - **sca_database**: Database.
   * - **sca_web**: Web service.
   * 
   * > If you do not specify this parameter, the default value **sca** is used, which indicates that middleware asset fingerprints are queried.
   * 
   * @example
   * sca
   */
  biz?: string;
  /**
   * @remarks
   * Specifies the type of the middleware, database, or web service to query. Valid values:  
   * - **system_service**: System service.
   * - **software_library**: Software library.
   * - **docker_component**: Docker component.
   * - **database**: Database.
   * - **web_container**: Web container.
   * - **jar**: JAR package.
   * - **web_framework**: Web framework.
   * 
   * @example
   * system_service
   */
  bizType?: string;
  /**
   * @remarks
   * Specifies the page number of the returned results to display. Default value: **1**, which indicates that the first page is displayed.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies the language type for requests and responses. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The name of the middleware, database, or web service.
   * > This parameter is deprecated. Ignore this parameter.
   * 
   * @example
   * 1
   * 
   * @deprecated
   */
  name?: number;
  /**
   * @remarks
   * The token that marks the position from which to start reading. If you leave this parameter empty, the reading starts from the beginning.
   * 
   * > You do not need to specify this parameter for the first call. The response to the first call includes the NextToken for the second call. The response to each subsequent call includes the NextToken for the next call.
   * 
   * @example
   * AAAAAV3MpHK1AP0pfERHZN5pu6k+AtdhNE3kgQEK36GujZ5on+tWdc+4WoaoMP/kUNxxxx
   */
  nextToken?: string;
  /**
   * @remarks
   * The number of asset fingerprint entries to return on each page in a paging query. Default value: **10**, which indicates that 10 asset fingerprint entries are returned on each page.
   * > Do not leave PageSize empty.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The process ID.
   * 
   * @example
   * 756
   */
  pid?: string;
  /**
   * @remarks
   * The listening port of the process.
   * 
   * @example
   * 68
   */
  port?: string;
  /**
   * @remarks
   * The end time of the timestamp query for process startup, in seconds.
   * 
   * @example
   * 1641110965
   */
  processStartedEnd?: number;
  /**
   * @remarks
   * The start time of the timestamp query for process startup, in seconds.
   * 
   * @example
   * 1641024565
   */
  processStartedStart?: number;
  /**
   * @remarks
   * The search condition, which is the server name or IP address.
   * > Fuzzy search is supported.
   * 
   * @example
   * 192.168
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud account of the member accounts in the resource folder.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 1234567890123456
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The name of the asset fingerprint to query.
   * 
   * @example
   * openssl
   */
  scaName?: string;
  /**
   * @remarks
   * The process name.
   * 
   * @example
   * open
   */
  scaNamePattern?: string;
  /**
   * @remarks
   * The version of the middleware, database, or web service.
   * 
   * @example
   * 1.0.2k
   */
  scaVersion?: string;
  /**
   * @remarks
   * The search condition list.
   */
  searchCriteriaList?: DescribePropertyScaDetailRequestSearchCriteriaList[];
  /**
   * @remarks
   * Specifies the content to query. You must enter different query content based on the value of **SearchItem**:
   * - If **SearchItem** is set to **name**, you must enter the name of the asset fingerprint.
   * - If **SearchItem** is set to **type**, you must select the type of the asset fingerprint to query. Valid values:   
   *     - **system_service**: System service.
   *     - **software_library**: Software library.
   *     - **docker_component**: Docker component.
   *     - **database**: Database.
   *     - **web_container**: Web container.
   *     - **jar**: JAR package.
   *     - **web_framework**: Web framework.  
   * 
   * > You must use **SearchItem** and **SearchInfo** together. By specifying both parameters (specifying only one is invalid), you can view all data of asset fingerprints with a specific name or type.
   * 
   * @example
   * openssl
   */
  searchInfo?: string;
  /**
   * @remarks
   * Specifies the content of the sub-search condition. You must enter different query content based on the value of **SearchItemSub**:
   * - If **SearchItemSub** is set to **port**, you must enter the port.
   * - If **SearchItemSub** is set to **pid**, you must enter the process ID.
   * - If **SearchItemSub** is set to **version**, you must enter the version of the middleware, database, or web service.
   * - If **SearchItemSub** is set to **user**, you must enter the username.
   * 
   * > Sub-search conditions help you search for specific data lists of middleware, databases, or web services.
   * 
   * @example
   * 1.0.2k
   */
  searchInfoSub?: string;
  /**
   * @remarks
   * Specifies the type of the search condition. Valid values:
   * - **name**: The name of the middleware, database, or web service.
   * - **type**: The type of the middleware, database, or web service.
   * 
   * > You must use **SearchItem** and **SearchInfo** together. By specifying both parameters (specifying only one is invalid), you can view all data of asset fingerprints with a specific name or type.
   * 
   * @example
   * name
   */
  searchItem?: string;
  /**
   * @remarks
   * Specifies the type of the sub-search condition. Valid values:
   * - **port**: Port.
   * - **pid**: Process ID.
   * - **version**: Version.
   * - **user**: User.
   * 
   * @example
   * version
   */
  searchItemSub?: string;
  /**
   * @remarks
   * Specifies whether to use the NextToken method to pull asset list data. If you use this parameter, TotalCount is not returned. Valid values:
   * 
   * - **true**: Use the NextToken method.
   * - **false**: Do not use the NextToken method.
   * 
   * @example
   * true
   */
  useNextToken?: boolean;
  /**
   * @remarks
   * The user that runs the process.
   * 
   * @example
   * root
   */
  user?: string;
  /**
   * @remarks
   * The UUID of the server where the middleware, database, or web service resides.
   * 
   * @example
   * uuid-02ebabe7-1c19-ab****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      biz: 'Biz',
      bizType: 'BizType',
      currentPage: 'CurrentPage',
      lang: 'Lang',
      name: 'Name',
      nextToken: 'NextToken',
      pageSize: 'PageSize',
      pid: 'Pid',
      port: 'Port',
      processStartedEnd: 'ProcessStartedEnd',
      processStartedStart: 'ProcessStartedStart',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      scaName: 'ScaName',
      scaNamePattern: 'ScaNamePattern',
      scaVersion: 'ScaVersion',
      searchCriteriaList: 'SearchCriteriaList',
      searchInfo: 'SearchInfo',
      searchInfoSub: 'SearchInfoSub',
      searchItem: 'SearchItem',
      searchItemSub: 'SearchItemSub',
      useNextToken: 'UseNextToken',
      user: 'User',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      biz: 'string',
      bizType: 'string',
      currentPage: 'number',
      lang: 'string',
      name: 'number',
      nextToken: 'string',
      pageSize: 'number',
      pid: 'string',
      port: 'string',
      processStartedEnd: 'number',
      processStartedStart: 'number',
      remark: 'string',
      resourceDirectoryAccountId: 'number',
      scaName: 'string',
      scaNamePattern: 'string',
      scaVersion: 'string',
      searchCriteriaList: { 'type': 'array', 'itemType': DescribePropertyScaDetailRequestSearchCriteriaList },
      searchInfo: 'string',
      searchInfoSub: 'string',
      searchItem: 'string',
      searchItemSub: 'string',
      useNextToken: 'boolean',
      user: 'string',
      uuid: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.searchCriteriaList)) {
      $dara.Model.validateArray(this.searchCriteriaList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

