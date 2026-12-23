// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveNisTrafficAnalyzerDataMappingResponseBody extends $dara.Model {
  /**
   * @example
   * 11111111-2222-3333-4444-555555555555
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

