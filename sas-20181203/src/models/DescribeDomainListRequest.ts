// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDomainListRequest extends $dara.Model {
  /**
   * @remarks
   * The number of the page to return. Default value: **1**, which indicates that the query results are displayed starting from the first page.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The type of the domain name to query. Valid values:
   * 
   * - **root**: root domain name
   * - **sub**: subdomain
   * 
   * @example
   * root
   */
  domainType?: string;
  /**
   * @remarks
   * The search keyword for the domain name to query. Fuzzy match is supported.
   * 
   * @example
   * sas
   */
  fuzzyDomain?: string;
  /**
   * @remarks
   * The Settings for paging in a paged query. This parameter specifies the number of domain names to return on each page. Default value: **10**, which indicates that 10 domain names are displayed on each page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 192.122.XX.XX
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      domainType: 'DomainType',
      fuzzyDomain: 'FuzzyDomain',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      domainType: 'string',
      fuzzyDomain: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

