// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAnalyzersRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of analyzers to return in a single request.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * eyJpbmRleCI6IjIifQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * Filters the results by the scan scope of the analyzer.
   * 
   * @example
   * Account
   */
  scope?: string;
  /**
   * @remarks
   * Filters the results by analyzer type.
   * 
   * @example
   * ExternalAccess
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      scope: 'Scope',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      scope: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

