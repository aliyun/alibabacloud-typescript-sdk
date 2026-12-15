// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAnalyzerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The Alibaba Cloud Resource Name (ARN) of the Analyzer.
   * 
   * @example
   * acs:accessanalyzer:cn-hangzhou:123456789012:analyzer/my-analyzer
   */
  analyzerArn?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * D1936189-2F04-56BE-868F-C06A0417E9EB
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      analyzerArn: 'AnalyzerArn',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzerArn: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

