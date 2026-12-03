// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfigL7UsKeepaliveRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name of the website.
   * > A traffic forwarding rule must be configured for the domain name. You can call the [DescribeDomains](https://help.aliyun.com/document_detail/91724.html) operation to query all domain names.
   * 
   * @example
   * www.aliyun.com
   */
  domain?: string;
  /**
   * @remarks
   * The idle timeout period for the keep-alive connection between the client and Anti-DDoS Proxy.
   * 
   * @example
   * 60
   */
  downstreamKeepalive?: string;
  /**
   * @remarks
   * The back-to-origin keep-alive settings for Anti-DDoS Proxy. The settings are specified as a JSON string. The JSON struct contains the following fields:
   * 
   * - **enabled**: Boolean | Required | Specifies whether to enable the back-to-origin keep-alive feature.
   * - **keepalive_requests**: Integer | Required | The number of requests that can be reused over a keep-alive connection.
   * - **keepalive_timeout**: Integer | Required | The idle timeout period for a keep-alive connection.
   * 
   * This parameter is required.
   * 
   * @example
   * {"enabled": true, "keepalive_requests": 1000,"keepalive_timeout": 30}
   */
  upstreamKeepalive?: string;
  static names(): { [key: string]: string } {
    return {
      domain: 'Domain',
      downstreamKeepalive: 'DownstreamKeepalive',
      upstreamKeepalive: 'UpstreamKeepalive',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: 'string',
      downstreamKeepalive: 'string',
      upstreamKeepalive: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

