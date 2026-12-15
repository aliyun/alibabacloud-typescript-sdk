// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StartResourceScanRequest extends $dara.Model {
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
   * The ARN of the resource to scan.
   * 
   * This parameter is required.
   * 
   * @example
   * acs:oss:oss-cn-hangzhou:1234567890:my-bucket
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

