// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GenerateFindingRecommendationRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the analyzer.
   * 
   * This parameter is required.
   * 
   * @example
   * MyAnalyzer
   */
  analyzerName?: string;
  /**
   * @remarks
   * The ID of the finding.
   * 
   * This parameter is required.
   * 
   * @example
   * fd0c7370-3cae-4c80-a01d-6a05dfb707e4
   */
  findingId?: string;
  static names(): { [key: string]: string } {
    return {
      analyzerName: 'AnalyzerName',
      findingId: 'FindingId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzerName: 'string',
      findingId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

