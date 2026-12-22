// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SearchRecursionRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The sorting order. Valid values:
   * - **asc**: Ascending order.
   * - **dsc**: Descending order.
   * 
   * @example
   * asc
   */
  direction?: string;
  /**
   * @remarks
   * The status of the DNS record. Valid values:
   * - **enable**: Enabled.
   * - **disable**: Disabled.
   * 
   * @example
   * enable
   */
  enableStatus?: string;
  /**
   * @remarks
   * The maximum number of records to return for this request.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next query.
   * 
   * @example
   * 4698691
   */
  nextToken?: string;
  /**
   * @remarks
   * The sorting method. Valid values: rr, type, value, requestSource, weight, ttl, and enableStatus.
   * 
   * @example
   * rr
   */
  orderBy?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The Settings for the number of entries per page during paging in a paged query. Maximum value: 100. Default value: 20.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageSize?: number;
  /**
   * @remarks
   * The remark.
   * 
   * @example
   * test
   */
  remark?: string;
  /**
   * @remarks
   * The DNS resolution line. Default value: **default**. For more information, see:
   * 
   * <props="china">[DNS resolution lines](https://help.aliyun.com/document_detail/29807.html)
   * 
   * <props="intl">[DNS resolution lines](https://www.alibabacloud.com/help/zh/doc-detail/29807.htm)
   * 
   * @example
   * default
   */
  requestSource?: string;
  /**
   * @remarks
   * The host record.
   * 
   * @example
   * www
   */
  rr?: string;
  /**
   * @remarks
   * The local cache time. Valid values: 5, 30, 60, 3600 (1 hour), 43200 (12 hours), and 86400 (1 day). Unit: seconds. Default value: 60.
   * 
   * @example
   * 60
   */
  ttl?: number;
  /**
   * @remarks
   * The parse record type. Valid values:
   * - A: IPv4 record. Maps a domain name to an IPv4 address.
   * - AAAA: IPv6 record. Maps a domain name to an IPv6 address.
   * - CNAME: Canonical name record. Maps a domain name to another domain name.
   * - MX: Mail exchange record. Maps a domain name to a mail server.
   * - TXT: Text record. An arbitrary readable text DNS record.
   * - SRV: Server resource record. Serves as the identity of a server that uses a specific service, commonly used in folder management of Microsoft systems.
   * 
   * @example
   * A
   */
  type?: string;
  /**
   * @remarks
   * The record value.
   * 
   * @example
   * 1.1.XX.XX
   */
  value?: string;
  /**
   * @remarks
   * The weight of the DNS record. Valid values: 0 to 100.
   * 
   * @example
   * 2
   */
  weight?: number;
  /**
   * @remarks
   * The zone ID of the DNS record.
   * 
   * This parameter is required.
   * 
   * @example
   * 169438909000011
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      direction: 'Direction',
      enableStatus: 'EnableStatus',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      orderBy: 'OrderBy',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      remark: 'Remark',
      requestSource: 'RequestSource',
      rr: 'Rr',
      ttl: 'Ttl',
      type: 'Type',
      value: 'Value',
      weight: 'Weight',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      direction: 'string',
      enableStatus: 'string',
      maxResults: 'number',
      nextToken: 'string',
      orderBy: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      remark: 'string',
      requestSource: 'string',
      rr: 'string',
      ttl: 'number',
      type: 'string',
      value: 'string',
      weight: 'number',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

