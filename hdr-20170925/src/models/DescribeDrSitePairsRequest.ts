// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDrSitePairsRequest extends $dara.Model {
  /**
   * @remarks
   * The current page number for a paging query. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page for a paging query. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The list of site pair IDs. Separate multiple IDs with commas. JSON array strings starting with a bracket are also supported.
   * 
   * @example
   * s-0007l1j3pd3vpljjlpv3,s-000es8qawka2wsqqsw2a
   */
  sitePairIds?: string;
  /**
   * @remarks
   * Filters site pairs by disaster recovery type. Separate multiple values with commas. JSON array strings are also supported. Valid values:
   * - zone2zone: Cross-zone disaster recovery.
   * - cloud2cloud: Cross-region disaster recovery.
   * - cross2cloud: Cross-cloud disaster recovery.
   * - onpremise2cloud: On-premises to Alibaba Cloud.
   * 
   * @example
   * zone2zone
   */
  sitePairType?: string;
  /**
   * @remarks
   * Specifies whether to return statistics information. Valid values:
   * - true: Returns statistics information such as the number of protection groups.
   * - false: Does not return statistics information.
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

