// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteCustomProxyServerRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the office network where the custom proxy is located.
   * 
   * @example
   * cn-hangzhou+dir-363353****
   */
  officeSiteId?: string;
  /**
   * @remarks
   * The region ID of the office network where the custom proxy is located.
   * 
   * @example
   * cn-hangzhou
   */
  officeSiteRegion?: string;
  /**
   * @remarks
   * The ID of the proxy.
   * 
   * @example
   * pxy-0jl0****************
   */
  proxyId?: string;
  static names(): { [key: string]: string } {
    return {
      officeSiteId: 'OfficeSiteId',
      officeSiteRegion: 'OfficeSiteRegion',
      proxyId: 'ProxyId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      officeSiteId: 'string',
      officeSiteRegion: 'string',
      proxyId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

