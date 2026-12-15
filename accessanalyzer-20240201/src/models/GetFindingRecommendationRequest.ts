// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetFindingRecommendationRequest extends $dara.Model {
  /**
   * @remarks
   * The analyzer name.
   * 
   * This parameter is required.
   * 
   * @example
   * analyzer-example
   */
  analyzerName?: string;
  /**
   * @remarks
   * The ID of the finding.
   * 
   * This parameter is required.
   * 
   * @example
   * fffdab46-bf80-4d2e-a9c5-cbcfa091f44a
   */
  findingId?: string;
  /**
   * @remarks
   * The maximum number of governance recommendations to return in a single request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token for the next page of data. If this parameter is empty, the first page is returned.
   * 
   * @example
   * eyJpbmRleCI6IjIifQ==
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      analyzerName: 'AnalyzerName',
      findingId: 'FindingId',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzerName: 'string',
      findingId: 'string',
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

