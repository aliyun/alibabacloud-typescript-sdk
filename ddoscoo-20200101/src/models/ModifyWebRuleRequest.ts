// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyWebRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name of the website service.
   * 
   * > The domain name must have forwarding rules configured. You can call [DescribeDomains](https://help.aliyun.com/document_detail/91724.html) to query all domain names that have forwarding rules configured.
   * 
   * This parameter is required.
   * 
   * @example
   * www.aliyun.com
   */
  domain?: string;
  /**
   * @remarks
   * The advanced HTTPS settings. These settings take effect only when the website protocol type supports HTTPS (**ProxyType** includes **https**). The value is a JSON struct converted to a string. The JSON struct contains the following fields:
   * 
   * - **Http2https**: Integer | Optional | Specifies whether to enable the force redirect feature for HTTPS. Valid values: **0** (disable) and **1** (enable). Default value: **0**.
   * 
   *     This setting applies when your website supports both HTTP and HTTPS. After you enable this setting, all HTTP requests are forcibly redirected to HTTPS, and the default redirect port is 443.
   * 
   * - **Https2http**: Integer | Optional | Specifies whether to enable back-to-origin over HTTP. Valid values: **0** (disable) and **1** (enable). Default value: **0**.
   * 
   *     This setting applies when your website does not support back-to-origin over HTTPS. After you enable this setting, all HTTPS requests are forwarded to the origin server over HTTP (WebSocket requests are forwarded over WebSocket), and the default back-to-origin port is 80.
   * 
   * - **Http2**: Integer | Optional | Specifies whether to enable HTTP/2. Valid values: **0** (disable) and **1** (enable). Default value: **0**.
   * 
   *     After you enable this setting, the protocol version is HTTP/2.
   * 
   * @example
   * {"Http2":1,"Http2https":1,"Https2http":1}
   */
  httpsExt?: string;
  /**
   * @remarks
   * The IDs of the Anti-DDoS Pro or Anti-DDoS Premium instances to associate. You can associate up to 100 instances.
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The protocol information of the forwarding rules for the website service. The value is a JSON array converted to a string. Each element in the JSON array is a JSON struct that contains the following fields:
   * 
   * - **ProxyType**: String | Required | The protocol type of the website. Valid values: **http**, **https**, **websocket**, and **websockets**.
   * - **ProxyPorts**: Array | Required | The port numbers corresponding to the protocol.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"ProxyType":"https","ProxyPorts":[443]}]
   */
  proxyTypes?: string;
  /**
   * @remarks
   * The list of origin server addresses.
   * 
   * This parameter is required.
   */
  realServers?: string[];
  /**
   * @remarks
   * The ID of the resource group to which the Anti-DDoS Pro or Anti-DDoS Premium instance belongs in Resource Management. Default value: empty, which indicates the default resource group.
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
   * 
   * - **0**: IP address of the origin server.
   * - **1**: Domain name of the origin server. This value is typically used when another proxy service, such as WAF, is deployed between the origin server and the Anti-DDoS Pro or Anti-DDoS Premium instance. It specifies the redirect address of the proxy service, such as the CNAME address of WAF.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  rsType?: number;
  static names(): { [key: string]: string } {
    return {
      domain: 'Domain',
      httpsExt: 'HttpsExt',
      instanceIds: 'InstanceIds',
      proxyTypes: 'ProxyTypes',
      realServers: 'RealServers',
      resourceGroupId: 'ResourceGroupId',
      rsType: 'RsType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: 'string',
      httpsExt: 'string',
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      proxyTypes: 'string',
      realServers: { 'type': 'array', 'itemType': 'string' },
      resourceGroupId: 'string',
      rsType: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    if(Array.isArray(this.realServers)) {
      $dara.Model.validateArray(this.realServers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

