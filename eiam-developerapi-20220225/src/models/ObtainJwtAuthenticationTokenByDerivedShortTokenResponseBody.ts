// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ObtainJwtAuthenticationTokenByDerivedShortTokenResponseBodyJwtContent extends $dara.Model {
  /**
   * @remarks
   * The derived short token of the JWT.
   * 
   * @example
   * sk-Nx2vzxxxxxxxxxxxxxxxxx
   */
  derivedShortToken?: string;
  /**
   * @remarks
   * The JWT content.
   * 
   * @example
   * eyJhbGciOixxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  jwtValue?: string;
  static names(): { [key: string]: string } {
    return {
      derivedShortToken: 'derivedShortToken',
      jwtValue: 'jwtValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      derivedShortToken: 'string',
      jwtValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ObtainJwtAuthenticationTokenByDerivedShortTokenResponseBody extends $dara.Model {
  /**
   * @remarks
   * The authentication token ID.
   * 
   * @example
   * atntkn_01kqflm0sxxx8nmdc1cb5dskxxxxx
   */
  authenticationTokenId?: string;
  /**
   * @remarks
   * The authentication token type.
   * > Fixed value: `jwt`, which indicates a JWT authentication token.
   * 
   * @example
   * jwt
   */
  authenticationTokenType?: string;
  /**
   * @remarks
   * The consumer ID of the authentication token.
   * 
   * @example
   * test_jwt_subject
   */
  consumerId?: string;
  /**
   * @remarks
   * The consumer type of the authentication token. Valid values:
   * 
   * - application: application
   * - custom: custom type
   * 
   * @example
   * custom
   */
  consumerType?: string;
  /**
   * @remarks
   * The creation time of the authentication token. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1649830225000
   */
  createTime?: number;
  /**
   * @remarks
   * The creator ID of the authentication token.
   * 
   * @example
   * app_ngtkgrrxxxxktg5eao6z4xxxxx
   */
  creatorId?: string;
  /**
   * @remarks
   * The creator type of the authentication token. Valid values:
   * 
   * - application: application
   * 
   * @example
   * application
   */
  creatorType?: string;
  /**
   * @remarks
   * The credential provider ID.
   * 
   * @example
   * atp_01kr2cmj5gxxx4fvmls2e93dxxxxx
   */
  credentialProviderId?: string;
  /**
   * @remarks
   * The expiration time of the authentication token. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1772693568000
   */
  expirationTime?: number;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * idaas_ue2jvisn35ea5lmthk267xxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The content of the JWT authentication token.
   */
  jwtContent?: ObtainJwtAuthenticationTokenByDerivedShortTokenResponseBodyJwtContent;
  /**
   * @remarks
   * Indicates whether the authentication token is revoked.
   * 
   * @example
   * false
   */
  revoked?: boolean;
  /**
   * @remarks
   * The update time of the authentication token. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1649830225000
   */
  updateTime?: number;
  static names(): { [key: string]: string } {
    return {
      authenticationTokenId: 'authenticationTokenId',
      authenticationTokenType: 'authenticationTokenType',
      consumerId: 'consumerId',
      consumerType: 'consumerType',
      createTime: 'createTime',
      creatorId: 'creatorId',
      creatorType: 'creatorType',
      credentialProviderId: 'credentialProviderId',
      expirationTime: 'expirationTime',
      instanceId: 'instanceId',
      jwtContent: 'jwtContent',
      revoked: 'revoked',
      updateTime: 'updateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authenticationTokenId: 'string',
      authenticationTokenType: 'string',
      consumerId: 'string',
      consumerType: 'string',
      createTime: 'number',
      creatorId: 'string',
      creatorType: 'string',
      credentialProviderId: 'string',
      expirationTime: 'number',
      instanceId: 'string',
      jwtContent: ObtainJwtAuthenticationTokenByDerivedShortTokenResponseBodyJwtContent,
      revoked: 'boolean',
      updateTime: 'number',
    };
  }

  validate() {
    if(this.jwtContent && typeof (this.jwtContent as any).validate === 'function') {
      (this.jwtContent as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

