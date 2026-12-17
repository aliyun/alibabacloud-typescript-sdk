// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeZoneRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The keyword for the hostname record. The keyword is case-insensitive. You can set SearchMode to switch between fuzzy match and exact match. The default search mode is exact match.
   * 
   * @example
   * test
   */
  keyword?: string;
  /**
   * @remarks
   * The language of the response. Valid values:
   * 
   * - zh: Chinese
   * 
   * - en: English
   * 
   * Default value: en.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * Settings for paging in a paged query: the page number. The starting value is 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * Settings for paging in a paged query: the data volume per page. Maximum value: 100. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The search mode. Valid values:
   * 
   * - **LIKE**: fuzzy match
   * - **EXACT**: exact match (default)
   * 
   * This parameter takes effect only on the Keyword field.
   * 
   * @example
   * EXACT
   */
  searchMode?: string;
  /**
   * @remarks
   * The tag. Valid values:
   * 
   * - ecs: Queries the ECS hostname records synchronized to the current zone.
   * - Empty: Queries the DNS records of the current zone.
   * 
   * @example
   * ecs
   */
  tag?: string;
  /**
   * @remarks
   * The IP address of the client.
   * 
   * @example
   * 127.0.XX.XX
   */
  userClientIp?: string;
  /**
   * @remarks
   * The zone ID, which is the unique identifier of the zone.
   * 
   * This parameter is required.
   * 
   * @example
   * a96d70eb4ab8ef01503dc5486914****
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      keyword: 'Keyword',
      lang: 'Lang',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      searchMode: 'SearchMode',
      tag: 'Tag',
      userClientIp: 'UserClientIp',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyword: 'string',
      lang: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      searchMode: 'string',
      tag: 'string',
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

