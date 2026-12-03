// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDrSitePairsRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the current page in a paged query. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page in a paged query. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The list of site pair IDs. Separate multiple IDs with commas (,). JSON array strings enclosed in square brackets are also supported.
   * 
   * @example
   * s-0007l1j3pd3vpljjlpv3,s-000es8qawka2wsqqsw2a
   */
  sitePairIds?: string;
  /**
   * @remarks
   * Filters site pairs by disaster recovery type. Separate multiple values with commas (,). JSON array strings are also supported. Valid values:
   * - zone2zone: cross-zone disaster recovery
   * - cloud2cloud: cross-region disaster recovery
   * - cross2cloud: cross-cloud disaster recovery
   * - onpremise2cloud: on-premises to Alibaba Cloud
   * 
   * @example
   * zone2zone
   */
  sitePairType?: string;
  /**
   * @remarks
   * Specifies whether to return statistics information. Valid values:
   * - true: returns statistics information such as the number of protection groups
   * - false: does not return statistics information
   */
  statistics?: boolean;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      sitePairIds: 'SitePairIds',
      sitePairType: 'SitePairType',
      statistics: 'Statistics',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      sitePairIds: 'string',
      sitePairType: 'string',
      statistics: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

