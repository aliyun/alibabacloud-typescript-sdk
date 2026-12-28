// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCredentialsRequest extends $dara.Model {
  /**
   * @remarks
   * Filters credentials by type. Valid values: apiKey and mcpHeader.
   * 
   * @example
   * apiKey
   */
  credentialType?: string;
  /**
   * @remarks
   * The maximum number of records to return per page. Valid values: 1 to 100. If this parameter is not specified, 10 records are returned by default.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * Filters credentials by name.
   * 
   * @example
   * credentialxxx
   */
  name?: string;
  /**
   * @remarks
   * The filter condition for fuzzy matching by credential name.
   * 
   * @example
   * model
   */
  nameLike?: string;
  /**
   * @remarks
   * The cursor for querying the next page. Do not specify this parameter in the first call. In subsequent calls, specify the nextToken value returned in the previous response.
   * 
   * @example
   * 10
   */
  nextToken?: string;
  /**
   * @remarks
   * The number of records to skip during a paging query. For example, a value of 10 indicates that the first 10 records are skipped and the response starts from the 11th record.
   * 
   * @example
   * 10
   */
  skip?: number;
  static names(): { [key: string]: string } {
    return {
      credentialType: 'credentialType',
      maxResults: 'maxResults',
      name: 'name',
      nameLike: 'nameLike',
      nextToken: 'nextToken',
      skip: 'skip',
    };
  }

  static types(): { [key: string]: any } {
    return {
      credentialType: 'string',
      maxResults: 'number',
      name: 'string',
      nameLike: 'string',
      nextToken: 'string',
      skip: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

