// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAnalyzerRequest extends $dara.Model {
  /**
   * @remarks
   * The Analyzer name.
   * 
   * This parameter is required.
   * 
   * @example
   * analyzer1
   */
  analyzerName?: string;
  static names(): { [key: string]: string } {
    return {
      analyzerName: 'AnalyzerName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzerName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

