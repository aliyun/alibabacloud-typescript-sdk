// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateWebRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The protection ID to be associated. This parameter applies to scenarios where other cloud services, such as Object Storage Service (OSS), are integrated with Anti-DDoS Pro and Anti-DDoS Premium.
   * 
   * > This parameter is in internal testing. Do not use it for now.
   * 
   * Example: If your OSS service is integrated with Anti-DDoS Pro and Anti-DDoS Premium, Anti-DDoS Pro and Anti-DDoS Premium allocates an IP resource pool to the OSS production account. Each IP resource corresponds to a unique protection ID. A protection ID is a CNAME address that is parsed to the corresponding IP Address of Anti-DDoS Proxy instance by default. Protection IDs, which are CNAME addresses, can be parsed to reuse the same IP address for flexible scheduling.
   * 
   * > You cannot specify both **InstanceIds** and **DefenseId** at the same time.
   * 
   * @example
   * testid
   */
  defenseId?: string;
  /**
   * @remarks
   * The domain name of the website that you want to add to Anti-DDoS Pro and Anti-DDoS Premium for protection.
   * 
   * This parameter is required.
   * 
   * @example
   * example.aliyundoc.com
   */
  domain?: string;
  /**
   * @remarks
   * The advanced HTTPS settings. These settings take effect only when the website protocol type supports HTTPS, which means **ProxyType** includes **https**. The value is a string that represents a JSON struct. The JSON struct contains the following fields:
   * 
   * - **Http2https**: Integer | Optional | Specifies whether to enable the forcible redirect feature for HTTPS. Valid values: **0** (disabled) and **1** (enabled). Default value: **0**.
   * 
   *     This setting applies when your website supports both HTTP and HTTPS. After you enable this setting, all HTTP requests are forcibly redirected to HTTPS requests, and the default redirect port is 443.
   * 
   * - **Https2http**: Integer | Optional | Specifies whether to enable the HTTP back-to-origin feature. Valid values: **0** (disabled) and **1** (enabled). Default value: **0**.
   * 
   *     This setting applies when your website does not support HTTPS back-to-origin. After you enable this setting, all HTTPS requests are forwarded to the origin server over HTTP (WebSocket requests are forwarded over WebSocket), and the default back-to-origin port is 80.
   * 
   * - **Http2**: Integer | Optional | Specifies whether to enable HTTP/2. Valid values: **0** (disabled) and **1** (enabled). Default value: **0**.
   * 
   *     After you enable this setting, the protocol version is HTTP/2.
   * 
   * @example
   * {"Http2":1,"Http2https":1,"Https2http":1}
   */
  httpsExt?: string;
  /**
   * @remarks
   * The IDs of the Anti-DDoS Pro or Anti-DDoS Premium instances to be associated.
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The ID of the resource group to which the Anti-DDoS Pro or Anti-DDoS Premium instance belongs in Resource Management. Default value: null, which indicates the default resource group.
   * 
   * For more information about resource groups, see [Create a resource group](https://help.aliyun.com/document_detail/94485.html).
   * 
   * @example
   * rg-acfm2pz25js****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The address type of the origin server. Valid values:
   * - **0**: the IP address of the origin server.
   * - **1**: the domain name of the origin server. This value is typically used when other proxy services, such as WAF, are deployed between the origin server and Anti-DDoS Pro or Anti-DDoS Premium. It specifically refers to the redirect address of the proxy service, such as the CNAME address of WAF.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  rsType?: number;
  /**
   * @remarks
   * The detailed configuration of the forwarding rule for website services. The value is a string that represents a JSON array. Each element in the JSON array is a JSON struct that contains the following fields:
   * 
   * - **ProxyRules**: JSON array | Required | The information about the origin server, including the port number and server address. Each element in the array is a JSON struct that contains the following fields:
   *     - **ProxyPort**: Integer | Required | The port number corresponding to the protocol.
   *     - **RealServers**: String array | Required | The server addresses.
   * 
   * - **ProxyType**: String | Required | The protocol type of the website. Valid values: **http**, **https**, **websocket**, and **websockets**.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"ProxyRules":[{"ProxyPort":443,"RealServers":["192.1.XX.XX"]}],"ProxyType":"https"}]
   */
  rules?: string;
  static names(): { [key: string]: string } {
    return {
      defenseId: 'DefenseId',
      domain: 'Domain',
      httpsExt: 'HttpsExt',
      instanceIds: 'InstanceIds',
      resourceGroupId: 'ResourceGroupId',
      rsType: 'RsType',
      rules: 'Rules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defenseId: 'string',
      domain: 'string',
      httpsExt: 'string',
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      resourceGroupId: 'string',
      rsType: 'number',
      rules: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

