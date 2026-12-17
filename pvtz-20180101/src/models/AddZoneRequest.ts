// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddZoneRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that ensures the idempotence of the request. Generate a token on your client to ensure that the token is unique across different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * 21079fa016944979537637959d09bc
   */
  clientToken?: string;
  /**
   * @remarks
   * The location zone of the built-in authoritative zone. Valid values:
   * 
   * - **NORMAL_ZONE**: Normal zone. DNS query responses are cached. The system queries the built-in authoritative normal zone only when a cache miss occurs. DNS record changes take effect based on the time-to-live (TTL). Custom line resolution and weighted resolution are not supported.
   * - **FAST_ZONE**: Fast zone. Recommended. The system directly responds to DNS queries with the lowest resolution latency. Record changes take effect in real time. Custom line resolution and weighted resolution are supported.
   * 
   * Default value: **NORMAL_ZONE**.
   * 
   * >The built-in authoritative accelerated zone is located before the cache module, and resolution results are not cached. Enable [NSCD for ECS](https://help.aliyun.com/document_detail/2592999.html) to reduce the increase in DNS queries caused by the lack of local cache, thereby avoiding excessive additional costs.                         
   * 
   * ><props="china">Starting April 30, 2025 (UTC+8), when users who newly activate Alibaba Cloud DNS PrivateZone add a zone, the zone is set to an accelerated zone by default.
   * 
   * @example
   * FAST_ZONE
   */
  dnsGroup?: string;
  /**
   * @remarks
   * The language of the response. Valid values:
   * 
   * * **zh**: Chinese.
   * 
   * * **en**: English.
   * 
   * Default value: **en**.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * Specifies whether to enable the recursive proxy for subdomains. Valid values:
   * - **ZONE**: Disabled. When a DNS query is made for a non-existent subdomain under this domain name, NXDOMAIN is directly returned to indicate that the subdomain does not exist.
   * - **RECORD**: Enabled. When a DNS query is made for a non-existent subdomain under this domain name, the system sequentially queries the forwarding and recursive resolution modules, and responds to the DNS query with the final resolution result.
   * 
   * Default value: **ZONE**.
   * 
   * @example
   * ZONE
   */
  proxyPattern?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmykd63gt****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The name of the zone to add.
   * 
   * @example
   * example.com
   */
  zoneName?: string;
  /**
   * @remarks
   * This parameter is not available to users. Do not specify a value for this parameter.
   * 
   * @example
   * BLINK
   */
  zoneTag?: string;
  /**
   * @remarks
   * This parameter is not available to users. Do not specify a value for this parameter.
   * 
   * @example
   * CLOUD_PRODUCT_ZONE
   */
  zoneType?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      dnsGroup: 'DnsGroup',
      lang: 'Lang',
      proxyPattern: 'ProxyPattern',
      resourceGroupId: 'ResourceGroupId',
      zoneName: 'ZoneName',
      zoneTag: 'ZoneTag',
      zoneType: 'ZoneType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      dnsGroup: 'string',
      lang: 'string',
      proxyPattern: 'string',
      resourceGroupId: 'string',
      zoneName: 'string',
      zoneTag: 'string',
      zoneType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

