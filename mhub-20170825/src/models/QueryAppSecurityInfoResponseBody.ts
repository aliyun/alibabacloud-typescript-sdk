// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryAppSecurityInfoResponseBodyAppSecurityInfoExtConfig extends $dara.Model {
  /**
   * @remarks
   * The RSA public key used by the remote log service for log encryption.
   * 
   * @example
   * MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCoWtUqVpUj0ked9Gs+nM9cem2TKoW4hARfuUX3L2vH3mMaMLPkWpEhJeKBoxBaE6p5JFICOPfFuVNDrpdyEmzYj62+gI54MLi2efh2iz/Y+MhrhpjD40Yyk8rChwDwVv4HL8S04W4v1kh+dKHmHc8Pns2+aPdsdB4TPjSGjhiwhQIDAQAB
   */
  tlogRsaSecret?: string;
  static names(): { [key: string]: string } {
    return {
      tlogRsaSecret: 'TlogRsaSecret',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tlogRsaSecret: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAppSecurityInfoResponseBodyAppSecurityInfo extends $dara.Model {
  /**
   * @remarks
   * The AppKey of the application, which uniquely identifies the application.
   * 
   * @example
   * 123456
   */
  appKey?: string;
  /**
   * @remarks
   * The AppSecret of the application, which is used for signature authentication in API requests.
   * 
   * @example
   * abc123abc123
   */
  appSecret?: string;
  /**
   * @remarks
   * The extended security configuration information of the application.
   */
  extConfig?: QueryAppSecurityInfoResponseBodyAppSecurityInfoExtConfig;
  static names(): { [key: string]: string } {
    return {
      appKey: 'AppKey',
      appSecret: 'AppSecret',
      extConfig: 'ExtConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appKey: 'string',
      appSecret: 'string',
      extConfig: QueryAppSecurityInfoResponseBodyAppSecurityInfoExtConfig,
    };
  }

  validate() {
    if(this.extConfig && typeof (this.extConfig as any).validate === 'function') {
      (this.extConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAppSecurityInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The security information of the application.
   */
  appSecurityInfo?: QueryAppSecurityInfoResponseBodyAppSecurityInfo;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 126D4DDD-05A5-49B1-B18C-39C4A929BFB2
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      appSecurityInfo: 'AppSecurityInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appSecurityInfo: QueryAppSecurityInfoResponseBodyAppSecurityInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(this.appSecurityInfo && typeof (this.appSecurityInfo as any).validate === 'function') {
      (this.appSecurityInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

