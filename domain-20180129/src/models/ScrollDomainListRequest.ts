// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ScrollDomainListRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the domain name group. You can obtain the ID by calling the [QueryDomainGroupList](https://help.aliyun.com/document_detail/69362.html) operation.
   * 
   * @example
   * 123456
   */
  domainGroupId?: number;
  /**
   * @remarks
   * The domain name status. Valid values:
   * - **0**: All.
   * - **1**: Urgent renewal required.
   * - **2**: Urgent redemption required.
   * - **3**: Normal.
   * - **4**: Being transferred out of Alibaba Cloud. 
   * - **5**: Modifying registrant information.
   * - **6**: Real-name verification not performed.
   * - **7**: Real-name verification failed. Perform real-name verification again.
   * - **8**: Under review.
   * 
   * @example
   * 0
   */
  domainStatus?: number;
  /**
   * @remarks
   * The end time of the expiration date range to query. The value is the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * @example
   * 1541520000000
   */
  endExpirationDate?: number;
  /**
   * @remarks
   * The maximum length of the domain names to query.
   * 
   * @example
   * 3
   */
  endLength?: number;
  /**
   * @remarks
   * The end time of the registration date range to query. The value is the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * @example
   * 1541520000000
   */
  endRegistrationDate?: number;
  /**
   * @remarks
   * The excluded keyword.
   * 
   * @example
   * test
   */
  excluded?: string;
  /**
   * @remarks
   * The excluded prefix keyword.
   * 
   * @example
   * false
   */
  excludedPrefix?: boolean;
  /**
   * @remarks
   * The excluded suffix keyword.
   * 
   * @example
   * true
   */
  excludedSuffix?: boolean;
  /**
   * @remarks
   * The domain name composition.
   * 
   * @example
   * 1
   */
  form?: number;
  /**
   * @remarks
   * The keyword.
   * 
   * @example
   * test
   */
  keyWord?: string;
  /**
   * @remarks
   * The prefix keyword.
   * 
   * @example
   * true
   */
  keyWordPrefix?: boolean;
  /**
   * @remarks
   * The suffix keyword.
   * 
   * @example
   * false
   */
  keyWordSuffix?: boolean;
  /**
   * @remarks
   * The language of the error message returned by the API. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * Default value: **en**.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @remarks
   * The domain name type. Valid values:
   * - **New gTLD**
   * - **gTLD**
   * - **ccTLD**
   * - **other**
   * 
   * @example
   * gTLD
   */
  productDomainType?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmw6bpc6n7zai
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The scroll ID used for pagination.
   * 
   * @example
   * test
   */
  scrollId?: string;
  /**
   * @remarks
   * The start time of the expiration date range to query. The value is the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * @example
   * 1541520000000
   */
  startExpirationDate?: number;
  /**
   * @remarks
   * The minimum length of the domain names to query.
   * 
   * @example
   * 0
   */
  startLength?: number;
  /**
   * @remarks
   * The start time of the registration date range to query. The value is the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * @example
   * 1541520000000
   */
  startRegistrationDate?: number;
  /**
   * @remarks
   * The list of suffixes to query. Separate multiple suffixes with commas (,).
   * 
   * @example
   * com
   */
  suffixs?: string;
  /**
   * @remarks
   * The publishing status. Valid values:
   * - **2**: Published with a Buy It Now price.
   * - **3**: Published for online negotiation.
   * - **4**: Published for auction.
   * - **6**: Published for domain push with a price.
   * - **-1**: Not published for domain name trading.
   * 
   * @example
   * -1
   */
  tradeType?: number;
  /**
   * @remarks
   * The IP address of the user. You can set this parameter to **127.0.0.1**.
   * 
   * @example
   * 127.0.0.1
   */
  userClientIp?: string;
  static names(): { [key: string]: string } {
    return {
      domainGroupId: 'DomainGroupId',
      domainStatus: 'DomainStatus',
      endExpirationDate: 'EndExpirationDate',
      endLength: 'EndLength',
      endRegistrationDate: 'EndRegistrationDate',
      excluded: 'Excluded',
      excludedPrefix: 'ExcludedPrefix',
      excludedSuffix: 'ExcludedSuffix',
      form: 'Form',
      keyWord: 'KeyWord',
      keyWordPrefix: 'KeyWordPrefix',
      keyWordSuffix: 'KeyWordSuffix',
      lang: 'Lang',
      pageSize: 'PageSize',
      productDomainType: 'ProductDomainType',
      resourceGroupId: 'ResourceGroupId',
      scrollId: 'ScrollId',
      startExpirationDate: 'StartExpirationDate',
      startLength: 'StartLength',
      startRegistrationDate: 'StartRegistrationDate',
      suffixs: 'Suffixs',
      tradeType: 'TradeType',
      userClientIp: 'UserClientIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainGroupId: 'number',
      domainStatus: 'number',
      endExpirationDate: 'number',
      endLength: 'number',
      endRegistrationDate: 'number',
      excluded: 'string',
      excludedPrefix: 'boolean',
      excludedSuffix: 'boolean',
      form: 'number',
      keyWord: 'string',
      keyWordPrefix: 'boolean',
      keyWordSuffix: 'boolean',
      lang: 'string',
      pageSize: 'number',
      productDomainType: 'string',
      resourceGroupId: 'string',
      scrollId: 'string',
      startExpirationDate: 'number',
      startLength: 'number',
      startRegistrationDate: 'number',
      suffixs: 'string',
      tradeType: 'number',
      userClientIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

