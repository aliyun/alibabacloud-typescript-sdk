// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyNisTrafficAnalyzerDataMappingResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the data source mapping involved in this operation.
   * 
   * @example
   * dm-1234567890abcdef****
   */
  mappingId?: string;
  /**
   * @remarks
   * The ID of the request. You can use the ID to troubleshoot issues.
   * 
   * @example
   * 11111111-2222-3333-4444-555555555555
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      mappingId: 'MappingId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mappingId: 'string',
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

