// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryDomainListRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * Remark
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * Tag1
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryDomainListRequest extends $dara.Model {
  /**
   * @remarks
   * The auto-renewal status. Valid values:
   * - true: enabled
   * - false: disabled
   */
  autoRenewEnabled?: boolean;
  /**
   * @remarks
   * The name of the domain name registrant.
   * 
   * @example
   * Guangzhou Jinye Renewable Resources Recycling Co., Ltd
   */
  ccompany?: string;
  /**
   * @remarks
   * Filters domain names by DNS server name.
   * 
   * @example
   * dns1.hichina.com
   */
  dns?: string;
  /**
   * @remarks
   * <props="china">The ID of the domain name group. You can call the [QueryDomainGroupList](https://help.aliyun.com/document_detail/69362.html) operation to query the ID.
   * <props="intl">The ID of the domain name group.
   * 
   * @example
   * 123456
   */
  domainGroupId?: string;
  /**
   * @remarks
   * The domain name. You can search for the domain name in the domain name list.
   * 
   * @example
   * test.com
   */
  domainName?: string;
  /**
   * @remarks
   * The end time for querying the expiration date of domain names. The time is calculated as the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970. Currently, only daily queries are supported.
   * 
   * @example
   * 1522080000000
   */
  endExpirationDate?: number;
  /**
   * @remarks
   * The end time for querying the registration date of domain names. The time is calculated as the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970. Currently, only daily queries are supported.
   * 
   * @example
   * 1522080000000
   */
  endRegistrationDate?: number;
  /**
   * @remarks
   * The language of the error message returned by the API operation. Valid values:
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
   * The sort order of the business content, such as the registration time and expiration time. Valid values:
   * - **ASC**: ascending order
   * - **DESC**: descending order
   * > If you do not specify this parameter, the default value is **DESC**.
   * 
   * @example
   * ASC
   */
  orderByType?: string;
  /**
   * @remarks
   * The sort field. Valid values:
   * - **RegistrationDate**: sorts by registration time
   * - **ExpirationDate**: sorts by expiration time
   * 
   * > If you do not specify this parameter, the default sort field is the creation time.
   * 
   * @example
   * RegistrationDate
   */
  orderKeyType?: string;
  /**
   * @remarks
   * The page number of the domain name list.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNum?: number;
  /**
   * @remarks
   * The number of entries per page in the domain name list.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The domain name type. Valid values:
   * - **New gTLD**: new generic top-level domain
   * - **gTLD**: generic top-level domain
   * - **ccTLD**: country code top-level domain
   * 
   * @example
   * New gTLD
   */
  productDomainType?: string;
  /**
   * @remarks
   * The type of the list query. Valid values:
   * - **1**: urgent renewal list
   * - **2**: urgent redemption list
   * 
   * @example
   * 1
   */
  queryType?: string;
  /**
   * @remarks
   * Filters domain names by domain name registrar.
   * 
   * @example
   * aliyun
   */
  registrar?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-aek2indvyxgpfti
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The start time for querying the expiration date of domain names. The time is calculated as the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970. Currently, only daily queries are supported.
   * 
   * @example
   * 1522080000000
   */
  startExpirationDate?: number;
  /**
   * @remarks
   * The start time for querying the registration date of domain names. The time is calculated as the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970. Currently, only daily queries are supported.
   * 
   * @example
   * 1522080000000
   */
  startRegistrationDate?: number;
  /**
   * @remarks
   * The list of tags.
   */
  tag?: QueryDomainListRequestTag[];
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
      autoRenewEnabled: 'AutoRenewEnabled',
      ccompany: 'Ccompany',
      dns: 'Dns',
      domainGroupId: 'DomainGroupId',
      domainName: 'DomainName',
      endExpirationDate: 'EndExpirationDate',
      endRegistrationDate: 'EndRegistrationDate',
      lang: 'Lang',
      orderByType: 'OrderByType',
      orderKeyType: 'OrderKeyType',
      pageNum: 'PageNum',
      pageSize: 'PageSize',
      productDomainType: 'ProductDomainType',
      queryType: 'QueryType',
      registrar: 'Registrar',
      resourceGroupId: 'ResourceGroupId',
      startExpirationDate: 'StartExpirationDate',
      startRegistrationDate: 'StartRegistrationDate',
      tag: 'Tag',
      userClientIp: 'UserClientIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoRenewEnabled: 'boolean',
      ccompany: 'string',
      dns: 'string',
      domainGroupId: 'string',
      domainName: 'string',
      endExpirationDate: 'number',
      endRegistrationDate: 'number',
      lang: 'string',
      orderByType: 'string',
      orderKeyType: 'string',
      pageNum: 'number',
      pageSize: 'number',
      productDomainType: 'string',
      queryType: 'string',
      registrar: 'string',
      resourceGroupId: 'string',
      startExpirationDate: 'number',
      startRegistrationDate: 'number',
      tag: { 'type': 'array', 'itemType': QueryDomainListRequestTag },
      userClientIp: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

