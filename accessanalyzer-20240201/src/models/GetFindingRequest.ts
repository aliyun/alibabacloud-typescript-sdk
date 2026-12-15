// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetFindingRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the analyzer to which the finding belongs.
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
   * da167948-446e-4df8-b8cb-159a3930f148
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

