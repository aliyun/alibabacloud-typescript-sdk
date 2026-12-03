// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAuthTokenRequest extends $dara.Model {
  /**
   * @remarks
   * The business type. Valid values:
   * - 0: Local phone number verification.
   * - 1: One-click logon.
   * > Due to business process optimization, the number of calls to the client authentication API operation is reduced. This parameter is **required**.
   * 
   * @example
   * 0
   */
  bizType?: number;
  /**
   * @example
   * 5
   */
  cmApiCode?: number;
  /**
   * @example
   * 8
   */
  ctApiCode?: number;
  /**
   * @example
   * 10
   */
  cuApiCode?: number;
  /**
   * @remarks
   * The origin URL of the request. Specify the origin URL that you entered when creating the authentication scheme in the console. The format is **protocol + // + domain name**.
   * 
   * This parameter is required.
   * 
   * @example
   * https://www.aliyundoc.com
   */
  origin?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The scheme code.
   * 
   * > Due to scheme upgrades, this parameter is **required**. Create an authentication scheme in the console and specify the scheme code. For more information, see [Manage authentication schemes](https://help.aliyun.com/document_detail/615129.html).
   * 
   * @example
   * FC10000010643****
   */
  sceneCode?: string;
  /**
   * @remarks
   * The URL of the requested page. Specify the page URL that you entered when creating the authentication scheme in the console. The format is **protocol + // + domain name + /**.
   * 
   * > For testing purposes, you can temporarily specify a public IP address. Use a domain name when the service goes live.
   * 
   * This parameter is required.
   * 
   * @example
   * https://www.aliyundoc.com/
   */
  url?: string;
  version?: string;
  static names(): { [key: string]: string } {
    return {
      bizType: 'BizType',
      cmApiCode: 'CmApiCode',
      ctApiCode: 'CtApiCode',
      cuApiCode: 'CuApiCode',
      origin: 'Origin',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      sceneCode: 'SceneCode',
      url: 'Url',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizType: 'number',
      cmApiCode: 'number',
      ctApiCode: 'number',
      cuApiCode: 'number',
      origin: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      sceneCode: 'string',
      url: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

