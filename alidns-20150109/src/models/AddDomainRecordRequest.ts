// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddDomainRecordRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name. <props="china">You can call the [DescribeDomains](https://www.alibabacloud.com/help/en/dns/api-alidns-2015-01-09-describedomains) operation to query domain names.
   * <props="intl">You can call the [DescribeDomains](https://www.alibabacloud.com/help/zh/dns/api-alidns-2015-01-09-describedomains?spm=a2c63.p38356.help-menu-search-29697.d_0) operation to query domain names.
   * 
   * This parameter is required.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * Specifies the language of the request and response. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * Default value: **zh**.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The DNS line. Default value: **default**. For more information, see:
   * 
   * <props="china">[DNS lines](https://help.aliyun.com/document_detail/29807.html)
   * 
   * <props="intl">[DNS lines](https://www.alibabacloud.com/help/zh/doc-detail/29807.htm)
   * 
   * @example
   * default
   */
  line?: string;
  /**
   * @remarks
   * The priority of the MX record. Valid values: `[1,50]`.
   * 
   * This parameter is required when the record type is MX. A lower value indicates a higher priority.
   * 
   * @example
   * 1
   */
  priority?: number;
  /**
   * @remarks
   * The host record.
   * 
   * To resolve example.com, set the host record to "@" instead of leaving it empty.
   * 
   * This parameter is required.
   * 
   * @example
   * www
   */
  RR?: string;
  /**
   * @remarks
   * The effective period of the parse. Default value: 600 seconds (10 minutes). For more information, see:
   * 
   * <props="china">[TTL definition](https://help.aliyun.com/document_detail/29806.html)
   * 
   * <props="intl">[TTL definition](https://www.alibabacloud.com/help/zh/doc-detail/29806.htm)
   * 
   * @example
   * 600
   */
  TTL?: number;
  /**
   * @remarks
   * The DNS record type. For more information, see:
   * 
   * 
   * <props="china">[DNS record types](https://help.aliyun.com/document_detail/29805.html)
   * 
   * 
   * <props="intl">[DNS record types](https://www.alibabacloud.com/help/zh/doc-detail/29805.htm)
   * 
   * This parameter is required.
   * 
   * @example
   * A
   */
  type?: string;
  /**
   * @remarks
   * The client IP address.
   * 
   * @example
   * 192.0.2.1
   */
  userClientIp?: string;
  /**
   * @remarks
   * The record value.
   * 
   * This parameter is required.
   * 
   * @example
   * 192.168.0.1
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      domainName: 'DomainName',
      lang: 'Lang',
      line: 'Line',
      priority: 'Priority',
      RR: 'RR',
      TTL: 'TTL',
      type: 'Type',
      userClientIp: 'UserClientIp',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainName: 'string',
      lang: 'string',
      line: 'string',
      priority: 'number',
      RR: 'string',
      TTL: 'number',
      type: 'string',
      userClientIp: 'string',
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

