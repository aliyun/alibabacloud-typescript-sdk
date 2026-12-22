// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDomainRecordRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the language in which the system sends requests and receives responses. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The DNS line. Default value: **default**.
   * For more information, see:
   * <props="china">[DNS lines](https://help.aliyun.com/document_detail/29807.html).
   * <props="intl">[DNS lines](https://www.alibabacloud.com/help/zh/doc-detail/29807.htm).
   * 
   * @example
   * default
   */
  line?: string;
  /**
   * @remarks
   * The priority of the MX record. Valid values: `[1,50]`.
   * 
   * This parameter is required when the record type is MX.
   * 
   * @example
   * 1
   */
  priority?: number;
  /**
   * @remarks
   * The host record.
   * When you configure DNS resolution for a root domain name such as example.com, set this parameter to @.
   * 
   * This parameter is required.
   * 
   * @example
   * @
   */
  RR?: string;
  /**
   * @remarks
   * The ID of the DNS record. You can obtain the ID by calling the [DescribeDomainRecords](https://help.aliyun.com/document_detail/2357159.html) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 99*******
   */
  recordId?: string;
  /**
   * @remarks
   * The effective period of the parse. Default value: 600 seconds (10 minutes).
   * For more information, see:
   * <props="china">[TTL definition](https://help.aliyun.com/document_detail/29806.html).
   * <props="intl">[TTL definition](https://www.alibabacloud.com/help/zh/doc-detail/29806.htm).
   * 
   * @example
   * 600
   */
  TTL?: number;
  /**
   * @remarks
   * The type of the DNS record. For more information, see:
   * <props="china">[DNS record types](https://help.aliyun.com/document_detail/29805.html).
   * <props="intl">[DNS record types](https://www.alibabacloud.com/help/zh/doc-detail/29805.htm).
   * 
   * This parameter is required.
   * 
   * @example
   * A
   */
  type?: string;
  /**
   * @remarks
   * The IP address of the client.
   * 
   * @example
   * 192.0.2.1
   */
  userClientIp?: string;
  /**
   * @remarks
   * The value of the DNS record.
   * 
   * This parameter is required.
   * 
   * @example
   * 192.0.2.1
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      line: 'Line',
      priority: 'Priority',
      RR: 'RR',
      recordId: 'RecordId',
      TTL: 'TTL',
      type: 'Type',
      userClientIp: 'UserClientIp',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      line: 'string',
      priority: 'number',
      RR: 'string',
      recordId: 'string',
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

