// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAccessTokensResponseBodyAccessTokensAccessToken extends $dara.Model {
  accessTokenId?: string;
  count?: string;
  creationTime?: string;
  description?: string;
  name?: string;
  registeredCount?: string;
  status?: string;
  timeToLiveInDays?: string;
  static names(): { [key: string]: string } {
    return {
      accessTokenId: 'AccessTokenId',
      count: 'Count',
      creationTime: 'CreationTime',
      description: 'Description',
      name: 'Name',
      registeredCount: 'RegisteredCount',
      status: 'Status',
      timeToLiveInDays: 'TimeToLiveInDays',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessTokenId: 'string',
      count: 'string',
      creationTime: 'string',
      description: 'string',
      name: 'string',
      registeredCount: 'string',
      status: 'string',
      timeToLiveInDays: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAccessTokensResponseBodyAccessTokens extends $dara.Model {
  accessToken?: ListAccessTokensResponseBodyAccessTokensAccessToken[];
  static names(): { [key: string]: string } {
    return {
      accessToken: 'AccessToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessToken: { 'type': 'array', 'itemType': ListAccessTokensResponseBodyAccessTokensAccessToken },
    };
  }

  validate() {
    if(Array.isArray(this.accessToken)) {
      $dara.Model.validateArray(this.accessToken);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAccessTokensResponseBody extends $dara.Model {
  accessTokens?: ListAccessTokensResponseBodyAccessTokens;
  /**
   * @remarks
   * The number of entries per page. Valid values:
   * 
   * - 10
   * - 20
   * - 50
   * 
   * Default value: 20.
   * 
   * @example
   * 20
   */
  pageNumber?: number;
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * E2DA3097-79B9-53AE-B0DF-281DC54F****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of migration sources.
   * 
   * @example
   * 2
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      accessTokens: 'AccessTokens',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessTokens: ListAccessTokensResponseBodyAccessTokens,
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.accessTokens && typeof (this.accessTokens as any).validate === 'function') {
      (this.accessTokens as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

