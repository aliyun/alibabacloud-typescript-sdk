// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetFileDetectResultRequest extends $dara.Model {
  /**
   * @remarks
   * The list of file identifiers. You can specify up to 200 elements.
   * 
   * This parameter is required.
   */
  hashKeyList?: string[];
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source IP address of the request.
   * 
   * @example
   * 183.46.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The type of file to be detected. Valid values:
   * 
   * - **0**: Malicious file detection.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  type?: number;
  static names(): { [key: string]: string } {
    return {
      hashKeyList: 'HashKeyList',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hashKeyList: { 'type': 'array', 'itemType': 'string' },
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
      type: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.hashKeyList)) {
      $dara.Model.validateArray(this.hashKeyList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

