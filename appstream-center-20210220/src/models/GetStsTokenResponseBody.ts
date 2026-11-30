// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStsTokenResponseBodyStsTokenModel extends $dara.Model {
  /**
   * @remarks
   * The end user ID.
   * 
   * @example
   * alice
   */
  endUserId?: string;
  /**
   * @remarks
   * The logon token.
   * 
   * @example
   * v185fdd7f6d39fa7861981639366085772e150a390a5bb7b43c4e62440d94fc392b945770e1596cebe90085ce0af4d****
   */
  loginToken?: string;
  /**
   * @remarks
   * The region where the user profile is stored.
   * 
   * @example
   * cn_hangzhou
   */
  profileRegion?: string;
  /**
   * @remarks
   * The logon session ID.
   * 
   * @example
   * be4be09e-cd00-4b4c-add7-11b4d8****
   */
  sessionId?: string;
  /**
   * @remarks
   * The temporary identity credential.
   * 
   * @example
   * sts****
   */
  stsToken?: string;
  /**
   * @remarks
   * The tenant ID (Alibaba Cloud account UID).
   * 
   * @example
   * 105552640689****
   */
  tenantId?: number;
  static names(): { [key: string]: string } {
    return {
      endUserId: 'EndUserId',
      loginToken: 'LoginToken',
      profileRegion: 'ProfileRegion',
      sessionId: 'SessionId',
      stsToken: 'StsToken',
      tenantId: 'TenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endUserId: 'string',
      loginToken: 'string',
      profileRegion: 'string',
      sessionId: 'string',
      stsToken: 'string',
      tenantId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetStsTokenResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * CCF92035-6231-5ABB-930E-1E003C32****
   */
  requestId?: string;
  /**
   * @remarks
   * The details of the temporary identity credential.
   */
  stsTokenModel?: GetStsTokenResponseBodyStsTokenModel;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      stsTokenModel: 'StsTokenModel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      stsTokenModel: GetStsTokenResponseBodyStsTokenModel,
    };
  }

  validate() {
    if(this.stsTokenModel && typeof (this.stsTokenModel as any).validate === 'function') {
      (this.stsTokenModel as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

