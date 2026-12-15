// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAnalyzerRequest extends $dara.Model {
  /**
   * @remarks
   * The analyzer name.
   * 
   * This parameter is required.
   * 
   * @example
   * testAnalyzer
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

