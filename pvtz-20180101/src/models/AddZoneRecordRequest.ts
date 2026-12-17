// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddZoneRecordRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, but you must ensure that it is unique among different requests. The token can contain a maximum of 64 ASCII characters.
   * 
   * @example
   * 6447728c8578e66aacf062d2df4446dc
   */
  clientToken?: string;
  /**
   * @remarks
   * The language of the response. Valid values:
   * 
   * - zh: Chinese.
   * 
   * - en: English.
   * 
   * Default value: en.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The source of the DNS query. Valid values:
   * 
   * - default: The default DNS line, which is equivalent to a global line. We recommend that you configure the default line as a fallback to ensure that a DNS record is returned when no intelligent line is matched.
   * - Alibaba Cloud line: Indicates that the DNS query originates from Alibaba Cloud, including the public cloud, Finance Cloud, and Gov Cloud.
   * - Custom line: Allows you to customize internal domain name resolution to return specific IP addresses for DNS queries from a specific CIDR block.
   * 
   * > - Only domain names in built-in authoritative accelerated zones support adding DNS query source lines.
   * > - To select the default resolution, enter default. For the Alibaba Cloud line and custom lines, you must enter the specified line code.
   * 
   * Example: aliyun_r_cn-beijing-a.
   * 
   * @example
   * default
   */
  line?: string;
  /**
   * @remarks
   * The priority of the MX record. A smaller value indicates a higher priority. Valid values: **[1,99]**.
   * 
   * @example
   * 5
   */
  priority?: number;
  /**
   * @remarks
   * The remark.
   * 
   * @example
   * en
   */
  remark?: string;
  /**
   * @remarks
   * The hostname record. The hostname record is the prefix of the domain name. Common values include www, @, * (wildcard DNS record), and mail (commonly used for email).
   * 
   * For example, to resolve @.example.com, set the hostname record to @ instead of leaving it empty.
   * 
   * This parameter is required.
   * 
   * @example
   * www
   */
  rr?: string;
  /**
   * @remarks
   * The local cache time-to-live (TTL). Valid values: 5, 30, 60, 3600 (1 hour), 43200 (12 hours), and 86400 (24 hours). Unit: seconds. Default value: 60.
   * 
   * @example
   * 60
   */
  ttl?: number;
  /**
   * @remarks
   * The type of the DNS record. Valid values:
   * 
   * - **A**: Maps the domain name to an IPv4 address in dotted-decimal format.
   * - **AAAA**: Maps the domain name to an IPv6 address.
   * - **CNAME**: Maps the domain name to another domain name.
   * - **TXT**: Specifies a text string up to 255 characters in length. It is typically used for Sender Policy Framework (SPF) records to prevent spam.
   * - **MX**: Maps the domain name to the domain name of a mail server.
   * - **PTR**: Maps an IP address to a domain name.
   * - **SRV**: Records the server that provides a specific service. The format is priority weight port target address, with each item separated by a space.
   * 
   * > Before adding a PTR record, you must configure a reverse resolution zone. For more information, see [Reverse resolution and PTR records](https://help.aliyun.com/document_detail/2592976.html).
   * 
   * This parameter is required.
   * 
   * @example
   * A
   */
  type?: string;
  /**
   * @remarks
   * The IP address of the user.
   * 
   * @example
   * 127.0.XX.XX
   */
  userClientIp?: string;
  /**
   * @remarks
   * The record value. Specify the record value based on the DNS record type.
   * 
   * This parameter is required.
   * 
   * @example
   * 114.55.XX.XX
   */
  value?: string;
  /**
   * @remarks
   * The weight value. The value must be an integer from 1 to 100. Default value: 1. You can set different weight values for each address so that DNS queries return addresses based on the weight ratio.
   * 
   * @example
   * 1
   */
  weight?: number;
  /**
   * @remarks
   * The zone ID, which is the unique identifier of the zone.
   * 
   * This parameter is required.
   * 
   * @example
   * df2d03865266bd9842306db586d3****
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      lang: 'Lang',
      line: 'Line',
      priority: 'Priority',
      remark: 'Remark',
      rr: 'Rr',
      ttl: 'Ttl',
      type: 'Type',
      userClientIp: 'UserClientIp',
      value: 'Value',
      weight: 'Weight',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      lang: 'string',
      line: 'string',
      priority: 'number',
      remark: 'string',
      rr: 'string',
      ttl: 'number',
      type: 'string',
      userClientIp: 'string',
      value: 'string',
      weight: 'number',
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

