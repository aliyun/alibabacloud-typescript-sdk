// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAssumableCloudAccountRolesHeaders extends $dara.Model {
  commonHeaders?: { [key: string]: string };
  /**
   * @remarks
   * The OAuth 2.0 access token issued by IDaaS. Use Bearer authentication and keep a space between Bearer and the token.
   * 
   * This parameter is required.
   * 
   * @example
   * Bearer xxxxxx
   */
  authorization?: string;
  static names(): { [key: string]: string } {
    return {
      commonHeaders: 'commonHeaders',
      authorization: 'Authorization',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commonHeaders: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      authorization: 'string',
    };
  }

  validate() {
    if(this.commonHeaders) {
      $dara.Model.validateMap(this.commonHeaders);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

