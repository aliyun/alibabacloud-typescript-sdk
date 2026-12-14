// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAuthenticationTokensRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the authentication token consumer.
   * 
   * This parameter is required.
   * 
   * @example
   * app_ngtkgrrxxxxktg5eao6z4xxxxx
   */
  consumerId?: string;
  /**
   * @remarks
   * The identifier of the credential provider.
   * 
   * This parameter is required.
   * 
   * @example
   * test_example_identifier
   */
  credentialProviderIdentifier?: string;
  /**
   * @remarks
   * Specifies whether the authentication token is expired.
   * 
   * @example
   * false
   */
  expired?: boolean;
  /**
   * @remarks
   * The maximum number of records to return for the current paging in the paged query.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The paging token for the paged query. This token specifies the starting position index for the next page.
   * 
   * @example
   * NTxxxxxexample
   */
  nextToken?: string;
  /**
   * @remarks
   * Specifies whether the authentication token is revoked.
   * 
   * @example
   * false
   */
  revoked?: boolean;
  static names(): { [key: string]: string } {
    return {
      consumerId: 'consumerId',
      credentialProviderIdentifier: 'credentialProviderIdentifier',
      expired: 'expired',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      revoked: 'revoked',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consumerId: 'string',
      credentialProviderIdentifier: 'string',
      expired: 'boolean',
      maxResults: 'number',
      nextToken: 'string',
      revoked: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

