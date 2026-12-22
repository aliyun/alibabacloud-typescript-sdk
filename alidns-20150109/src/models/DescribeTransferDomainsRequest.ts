// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTransferDomainsRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name. Specify a domain name to query its transfer records.
   * 
   * @example
   * example.top
   */
  domainName?: string;
  /**
   * @remarks
   * The ID of the source account. Specify this parameter to view the list of domain names transferred from the specified account to the current account.
   * 
   * @example
   * 1*******
   */
  fromUserId?: number;
  /**
   * @remarks
   * The language of the request and response. Valid values:
   * - zh: Chinese.
   * - en: English.
   * Default value: zh.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The number of the current page. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The Settings for the number of entries per page during paging in a paged query. Maximum value: 100. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the destination account. Specify this parameter to view the list of domain names transferred from the current account to the specified account.
   * 
   * @example
   * 1*******
   */
  targetUserId?: number;
  /**
   * @remarks
   * The transfer type. Valid values:
   * - IN: domain names transferred to the current account.
   * - OUT: domain names transferred from the current account.
   * 
   * This parameter is required.
   * 
   * @example
   * IN
   */
  transferType?: string;
  static names(): { [key: string]: string } {
    return {
      domainName: 'DomainName',
      fromUserId: 'FromUserId',
      lang: 'Lang',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      targetUserId: 'TargetUserId',
      transferType: 'TransferType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainName: 'string',
      fromUserId: 'number',
      lang: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      targetUserId: 'number',
      transferType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

