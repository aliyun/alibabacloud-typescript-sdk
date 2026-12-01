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
   * The number of entries per page in a paged query. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * format is JSON list String
   * 
   * @example
   * s-0007l1j3pd3vpljjlpv3,s-000es8qawka2wsqqsw2a
   */
  sitePairIds?: string;
  /**
   * @remarks
   * filter by site pair type, split with ,
   * 
   * @example
   * zone2zone
   */
  sitePairType?: string;
  /**
   * @remarks
   * query statistics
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

