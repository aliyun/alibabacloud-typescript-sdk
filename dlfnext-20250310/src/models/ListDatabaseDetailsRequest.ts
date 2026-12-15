// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDatabaseDetailsRequest extends $dara.Model {
  /**
   * @remarks
   * The SQL-style right fuzzy match pattern for database names. The percent sign (%) wildcard is supported.
   * 
   * @example
   * database%
   */
  databaseNamePattern?: string;
  /**
   * @remarks
   * The number of entries per page. Default value: 1000. Maximum value: 1000.
   * 
   * @example
   * 1000
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token used to obtain the next page of results. If no token is returned in the response, pass an empty string ("").
   * 
   * @example
   * ""
   */
  pageToken?: string;
  /**
   * @remarks
   * The deletion status filter for databases. Valid values: active: normal databases. retained: soft-deleted databases that are still retained in the recycle bin.
   * 
   * @example
   * active
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      databaseNamePattern: 'databaseNamePattern',
      maxResults: 'maxResults',
      pageToken: 'pageToken',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      databaseNamePattern: 'string',
      maxResults: 'number',
      pageToken: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

