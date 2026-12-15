// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAnalyzedResourceRequest extends $dara.Model {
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
   * The resource ARN.
   * 
   * This parameter is required.
   * 
   * @example
   * acs:ram::1944809621972557:role/testrole
   */
  resourceArn?: string;
  static names(): { [key: string]: string } {
    return {
      analyzerName: 'AnalyzerName',
      resourceArn: 'ResourceArn',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzerName: 'string',
      resourceArn: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

