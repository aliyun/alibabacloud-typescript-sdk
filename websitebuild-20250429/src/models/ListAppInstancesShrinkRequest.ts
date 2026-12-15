// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAppInstancesShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The application type. Valid values:
   * - PC_WebSite: Web application.
   * - Mini_Program: Mini program.
   * If this parameter is not specified or left empty, no filtering by type is performed. Historical missing, NULL, or empty types are compatible with PC_WebSite.
   * 
   * @example
   * PC_WebSite
   */
  applicationType?: string;
  /**
   * @remarks
   * The business ID.
   * 
   * @example
   * WS20250731233102000001
   */
  bizId?: string;
  /**
   * @remarks
   * The list of business IDs for the application instances.
   */
  bizIdsShrink?: string;
  /**
   * @remarks
   * The bound domain name. This parameter is used only in CONTENT_CREATION mode for exact matching of the full bound domain name and is mutually exclusive with Query. It does not include the protocol, port, or path.
   * 
   * @example
   * www.example.com
   */
  domain?: string;
  /**
   * @remarks
   * The start time of the expiration period.
   * 
   * @example
   * 2025-12-18T14:30:00Z
   */
  endTimeBegin?: string;
  /**
   * @remarks
   * The end time of the expiration period.
   * 
   * @example
   * 2025-12-31T14:30:00Z
   */
  endTimeEnd?: string;
  /**
   * @remarks
   * The extended information.
   * 
   * @example
   * {}
   */
  extend?: string;
  /**
   * @remarks
   * The maximum number of results per query.
   * 
   * Valid values: 10 to 100. Default value: 20.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next query. This parameter is empty if no next query exists.
   * 
   * @example
   * AAAAARbaCuN6hiD08qrLdwJ9Fh3BFw8paIJ7ylB6A7Qn9JjM
   */
  nextToken?: string;
  /**
   * @remarks
   * The sort field.
   * 
   * @example
   * gmtCreated
   */
  orderColumn?: string;
  /**
   * @remarks
   * The sort order. Valid values: ASC and DESC.
   * 
   * @example
   * DOWNGRADE
   */
  orderType?: string;
  /**
   * @remarks
   * The page number. Default value: 1.
   * 
   * @example
   * 0
   */
  pageNum?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The query parameter.
   * 
   * @example
   * {\"RequestId\":\"\"}
   */
  query?: string;
  /**
   * @remarks
   * The query mode. CONTENT_CREATION indicates a lightweight query for the content creation site selector, which queries only published sites and does not load aggregated information such as profiles, services, or AI staff.
   * 
   * @example
   * CONTENT_CREATION
   */
  queryMode?: string;
  /**
   * @remarks
   * The status range.
   */
  statusListShrink?: string;
  static names(): { [key: string]: string } {
    return {
      applicationType: 'ApplicationType',
      bizId: 'BizId',
      bizIdsShrink: 'BizIds',
      domain: 'Domain',
      endTimeBegin: 'EndTimeBegin',
      endTimeEnd: 'EndTimeEnd',
      extend: 'Extend',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      orderColumn: 'OrderColumn',
      orderType: 'OrderType',
      pageNum: 'PageNum',
      pageSize: 'PageSize',
      query: 'Query',
      queryMode: 'QueryMode',
      statusListShrink: 'StatusList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationType: 'string',
      bizId: 'string',
      bizIdsShrink: 'string',
      domain: 'string',
      endTimeBegin: 'string',
      endTimeEnd: 'string',
      extend: 'string',
      maxResults: 'number',
      nextToken: 'string',
      orderColumn: 'string',
      orderType: 'string',
      pageNum: 'number',
      pageSize: 'number',
      query: 'string',
      queryMode: 'string',
      statusListShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

