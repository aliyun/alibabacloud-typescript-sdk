// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddRecursionRecordRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can generate the value on your client, but you must ensure that it is unique among different requests. The token can only contain ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * 6447728c8578e66aacf062d2df4446dc
   */
  clientToken?: string;
  /**
   * @remarks
   * The priority of the MX record. A smaller value indicates a higher priority. Valid values: 1 to 99.
   * 
   * @example
   * 1
   */
  priority?: number;
  /**
   * @remarks
   * The DNS resolution line. Default value: **default**. For more information, see:
   * 
   * <props="china">[DNS resolution lines](https://help.aliyun.com/document_detail/29807.html)
   * 
   * <props="intl">[DNS resolution lines](https://www.alibabacloud.com/help/zh/doc-detail/29807.htm)
   * 
   * @example
   * default
   */
  requestSource?: string;
  /**
   * @remarks
   * The host record. The host record is the prefix of the domain name. Common values include www, @, * (wildcard DNS resolution), and mail (commonly used for email).
   * 
   * For example, to resolve @.example.com, set the host record to "@" instead of leaving it empty.
   * 
   * @example
   * www
   */
  rr?: string;
  /**
   * @remarks
   * The time-to-live (TTL) of the DNS record in the local cache. Valid values: 5, 30, 60, 3600 (1 hour), 43200 (12 hours), and 86400 (24 hours). Unit: seconds. Default value: 60.
   * 
   * @example
   * 60
   */
  ttl?: number;
  /**
   * @remarks
   * The type of the DNS record. Valid values:
   * - A: IPv4 record. Maps a domain name to an IPv4 address.
   * - AAAA: IPv6 record. Maps a domain name to an IPv6 address.
   * - CNAME: Canonical name record. Points a domain name to another domain name.
   * - MX: Mail exchange record. Points a domain name to a mail server address.
   * - TXT: Text record. Stores arbitrary human-readable text.
   * - SRV: Service record. Identifies a server that provides a specific service and is commonly used in directory management for Microsoft systems.
   * - NS: Name server record. Delegates a subdomain to another DNS service provider for resolution.
   * - CAA: Certification Authority Authorization record. Restricts the certificate authorities that can issue certificates for a domain name.
   * - URL: URL forwarding record. Redirects a domain name to another existing website.
   * - SVCB: Service binding record. Discloses supported protocols and service parameters through DNS records for service discovery.
   * - HTTPS: HTTPS record. Specifies secure HTTPS connection protocols and the optimal service site address for HTTPS services.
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
   * 192.168.0.1
   */
  userClientIp?: string;
  /**
   * @remarks
   * The value of the DNS record. Specify the value based on the DNS record type.
   * 
   * @example
   * 1.1.1.1
   */
  value?: string;
  /**
   * @remarks
   * The weight of the DNS record. Valid values: integers from 1 to 100. Default value: 1. You can set different weights for addresses to return them based on the weight ratio in DNS queries.
   * 
   * @example
   * 2
   */
  weight?: number;
  /**
   * @remarks
   * The zone ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 173671468000011
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      priority: 'Priority',
      requestSource: 'RequestSource',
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
      priority: 'number',
      requestSource: 'string',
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

