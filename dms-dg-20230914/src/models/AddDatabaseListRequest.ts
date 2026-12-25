// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddDatabaseListRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. The client generates the token. The token must be unique across different requests, is case-sensitive, and can be up to 64 ASCII characters in length.
   * 
   * @example
   * ETnLKlblzczshOTUbOCzxxxx
   */
  clientToken?: string;
  /**
   * @remarks
   * The information about the databases to be added.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"host":"127.0.0.1","port":"3306","gatewayId":"dg-xsdasdasdas****"}]
   */
  databaseString?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      databaseString: 'DatabaseString',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      databaseString: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

