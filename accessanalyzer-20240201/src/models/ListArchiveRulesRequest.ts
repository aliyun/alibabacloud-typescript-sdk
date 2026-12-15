// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListArchiveRulesRequest extends $dara.Model {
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
   * The maximum number of archive rules to return in a single request.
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
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzerName: 'string',
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

