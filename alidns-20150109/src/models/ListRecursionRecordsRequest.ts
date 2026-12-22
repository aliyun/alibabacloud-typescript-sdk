// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListRecursionRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The enabled status of the DNS record. Valid values:
   * - **enable**: Enabled.
   * - **disable**: Disabled.
   * 
   * @example
   * enable
   */
  enable?: string;
  /**
   * @remarks
   * The maximum number of entries to return for the request.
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
   * The paging Settings for the number of entries per page in a paged query. Maximum value: 100. Default value: 20.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The remark.
   * 
   * @example
   * remark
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
   * The local cache time in seconds. Valid values: 5, 30, 60, 3600 (1 hour), 43200 (12 hours), and 86400 (24 hours). Default value: 60.
   * 
   * @example
   * 60
   */
  ttl?: number;
  /**
   * @remarks
   * The type of the parse record. Valid values:
   * - A: IPv4 record. Maps a domain name to an IPv4 address.
   * - AAAA: IPv6 record. Maps a domain name to an IPv6 address.
   * - CNAME: Canonical name record. Points a domain name to another domain name.
   * - MX: Mail exchange record. Points a domain name to a mail server address.
   * - TXT: Text record. An arbitrary readable text DNS record.
   * - SRV: Server resource record. Used for the identity of a specific service used by a server, commonly used in folder management for Microsoft systems.
   * 
   * @example
   * A
   */
  type?: string;
  /**
   * @remarks
   * The weight of the DNS record. Valid values: 0 to 100.
   * 
   * @example
   * 1
   */
  weight?: number;
  /**
   * @remarks
   * The zone ID of the DNS record.
   * 
   * This parameter is required.
   * 
   * @example
   * 17832322323
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      enable: 'Enable',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      remark: 'Remark',
      requestSource: 'RequestSource',
      rr: 'Rr',
      ttl: 'Ttl',
      type: 'Type',
      weight: 'Weight',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enable: 'string',
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      remark: 'string',
      requestSource: 'string',
      rr: 'string',
      ttl: 'number',
      type: 'string',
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

