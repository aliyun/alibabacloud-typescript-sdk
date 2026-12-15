// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLogsV2Headers extends $dara.Model {
  commonHeaders?: { [key: string]: string };
  /**
   * @remarks
   * The compression method for the response content. SDK users do not need to specify this parameter because the SDK automatically handles compression and decompression.
   * 
   * - Java, Python, and Go currently support LZ4 and GZIP decompression.
   * 
   * - php, JavaScript, and C# currently support only GZIP decompression.
   * 
   * @example
   * lz4
   */
  acceptEncoding?: string;
  static names(): { [key: string]: string } {
    return {
      commonHeaders: 'commonHeaders',
      acceptEncoding: 'Accept-Encoding',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commonHeaders: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      acceptEncoding: 'string',
    };
  }

  validate() {
    if(this.commonHeaders) {
      $dara.Model.validateMap(this.commonHeaders);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

