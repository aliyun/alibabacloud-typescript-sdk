// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLivyServerRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to refresh the access token of the Livy server. If you set this parameter to true, a new token is generated. If this parameter is omitted or set to false, the server is directly queried.
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  refreshToken?: boolean;
  static names(): { [key: string]: string } {
    return {
      refreshToken: 'refresh_token',
    };
  }

  static types(): { [key: string]: any } {
    return {
      refreshToken: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

