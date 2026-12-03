// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateFileDeepAnalyzeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * FileNotExist
   */
  code?: string;
  /**
   * @remarks
   * The analysis result.
   * 
   * @example
   * {
   *   "result": 0,
   *   "file_analysis": {
   *     "summary": {
   *       "ai_interpretation": "This file is a JetBrains PhpStorm stub generation tool script and belongs to a legitimate developer tool. The code uses the PhpParser library to parse PHP source code and generate the PhpStormStubsMap.php mapping file. The engine analysis did not find any dangerous function invocations, external input processing, encoding obfuscation, or malicious behavior characteristics, and determined it to be a normal file."
   *     }
   *   }
   * }
   */
  data?: string;
  /**
   * @remarks
   * The stage description.
   * 
   * @example
   * File hash parsed
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * E7F9C0A1-2B3D-4E5F-8A90-123456XXXXXX
   */
  requestId?: string;
  /**
   * @remarks
   * The stage status.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: 'string',
      message: 'string',
      requestId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

