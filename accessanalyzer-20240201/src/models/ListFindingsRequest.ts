// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListFindingsRequestFilter extends $dara.Model {
  /**
   * @remarks
   * The field name of the filter condition.
   * 
   * @example
   * ResourceType
   */
  key?: string;
  /**
   * @remarks
   * The match type of the filter condition.
   * 
   * @example
   * Equals
   */
  matchType?: string;
  /**
   * @remarks
   * The list of values for the filter condition.
   */
  values?: string[];
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      matchType: 'MatchType',
      values: 'Values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      matchType: 'string',
      values: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.values)) {
      $dara.Model.validateArray(this.values);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListFindingsRequest extends $dara.Model {
  /**
   * @remarks
   * The analyzer name.
   * 
   * This parameter is required.
   * 
   * @example
   * MyAnalyzer
   */
  analyzerName?: string;
  /**
   * @remarks
   * The list of filter conditions.
   */
  filter?: ListFindingsRequestFilter[];
  /**
   * @remarks
   * The maximum number of findings to return in a single request. Default value: 100.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Leave this parameter empty for the first request. For subsequent requests, use the NextToken value returned in the previous response.
   * 
   * @example
   * eyJpbmRleCI6IjIifQ==
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      analyzerName: 'AnalyzerName',
      filter: 'Filter',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzerName: 'string',
      filter: { 'type': 'array', 'itemType': ListFindingsRequestFilter },
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.filter)) {
      $dara.Model.validateArray(this.filter);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

