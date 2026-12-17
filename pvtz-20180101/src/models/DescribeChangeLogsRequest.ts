// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeChangeLogsRequest extends $dara.Model {
  /**
   * @remarks
   * The end time (UNIX timestamp).
   * 
   * @example
   * 2516779348000
   */
  endTimestamp?: number;
  /**
   * @remarks
   * The log type to retrieve. Valid values:
   * 
   * - **PV_ZONE**: Operation logs for built-in authoritative zones.
   * - **PV_RECORD**: Operation logs for DNS records.
   * - **RESOLVER_RULE**: Operation logs for forwarding rules.
   * - **CUSTOM_LINE**: Operation logs for custom lines.
   * - **RESOLVER_ENDPOINT**: Operation logs for outbound endpoints.
   * - **INBOUND_ENDPOINT**: Operation logs for inbound endpoints.
   * - **CACHE_RESERVE_DOMAIN**: Operation logs for cache-reserved domain names.
   * 
   * 
   * > Other values are ignored, and logs of all types are retrieved.
   * 
   * @example
   * PV_ZONE
   */
  entityType?: string;
  /**
   * @remarks
   * The keyword, such as an action or content. Fuzzy match is supported and is case-insensitive.
   * 
   * @example
   * test
   */
  keyword?: string;
  /**
   * @remarks
   * The language of the response. Valid values:
   * 
   * - zh: Chinese.
   * 
   * - en: English.
   * 
   * Default value: en.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The page number for a paged query. The starting value is 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page for a paged query. Maximum value: 100. Default value: 20.
   * 
   * @example
   * 100
   */
  pageSize?: number;
  /**
   * @remarks
   * The start time (UNIX timestamp).
   * 
   * @example
   * 1516779348000
   */
  startTimestamp?: number;
  /**
   * @remarks
   * The IP address of the user.
   * 
   * @example
   * 192.0.XX.XX
   */
  userClientIp?: string;
  /**
   * @remarks
   * The zone ID. 
   * - If ZoneId is not empty, the change logs of DNS records for the specified zone are retrieved.<br>
   * - If ZoneId is empty, the operation logs for all zones and the change logs of DNS records for all zones under the current account are retrieved.
   * 
   * @example
   * df2d03865266bd9842306db586d3****
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      endTimestamp: 'EndTimestamp',
      entityType: 'EntityType',
      keyword: 'Keyword',
      lang: 'Lang',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      startTimestamp: 'StartTimestamp',
      userClientIp: 'UserClientIp',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTimestamp: 'number',
      entityType: 'string',
      keyword: 'string',
      lang: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      startTimestamp: 'number',
      userClientIp: 'string',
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

