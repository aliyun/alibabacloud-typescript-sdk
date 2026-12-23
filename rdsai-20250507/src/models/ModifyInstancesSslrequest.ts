// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyInstancesSSLRequest extends $dara.Model {
  /**
   * @remarks
   * The certificate type. Only **custom** is supported, which indicates that a custom certificate is used.
   * > This parameter is required when **SSLEnabled** is set to **1**.
   * 
   * @example
   * custom
   */
  CAType?: string;
  /**
   * @remarks
   * The IDs of the AI application instances. You can specify up to 10 instance IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * [
   *     "ra-supabase-xxx",
   *     "ra-supabase-xxx"
   *   ]
   */
  instanceNames?: string[];
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * Specifies whether to enable or shutdown SSL. Valid values:
   * * **1**: Enable.
   * * **0**: Shutdown.
   * > 
   * > - If the instance has a system domain name, SSL cannot be shutdown to ensure HTTPS services for the system domain name. If a custom certificate is currently in use, setting SSLEnabled to 0 triggers an automatic switchover to the system certificate (CAType changes to system, and the certificate content is no longer returned). If the system certificate is already in use, it remains unchanged. SSL is shutdown only when SSLEnabled is set to 0 for instances without a system domain name.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  SSLEnabled?: number;
  /**
   * @remarks
   * The content of the custom certificate.
   * 
   * > This parameter is required when **CAType** is set to **custom**.
   * 
   * @example
   * -----BEGIN CERTIFICATE-----MIID*****QqEP-----END CERTIFICATE-----
   */
  serverCert?: string;
  /**
   * @remarks
   * The private key of the certificate.
   * 
   * > This parameter is required when **CAType** is set to **custom**.
   * 
   * @example
   * -----BEGIN PRIVATE KEY-----MIIE****ihfg==-----END PRIVATE KEY-----
   */
  serverKey?: string;
  static names(): { [key: string]: string } {
    return {
      CAType: 'CAType',
      instanceNames: 'InstanceNames',
      regionId: 'RegionId',
      SSLEnabled: 'SSLEnabled',
      serverCert: 'ServerCert',
      serverKey: 'ServerKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      CAType: 'string',
      instanceNames: { 'type': 'array', 'itemType': 'string' },
      regionId: 'string',
      SSLEnabled: 'number',
      serverCert: 'string',
      serverKey: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instanceNames)) {
      $dara.Model.validateArray(this.instanceNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

