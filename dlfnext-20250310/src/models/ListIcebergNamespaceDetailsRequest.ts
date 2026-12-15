// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIcebergNamespaceDetailsRequest extends $dara.Model {
  /**
   * @remarks
   * The page size.
   * Default value:
   * 	1000
   * Maximum value:
   * 	1000
   * 
   * @example
   * 1000
   */
  maxResults?: number;
  /**
   * @remarks
   * The SQL-style right fuzzy match pattern for databases. The percent sign (%) is supported.
   * 
   * @example
   * namespace%
   */
  namespaceNamePattern?: string;
  /**
   * @remarks
   * The pagination token used to retrieve the next page of results. If no token is provided in the response, pass an empty string ("") or an empty character (\"\").
   * 
   * @example
   * ""
   */
  pageToken?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      namespaceNamePattern: 'namespaceNamePattern',
      pageToken: 'pageToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      namespaceNamePattern: 'string',
      pageToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

