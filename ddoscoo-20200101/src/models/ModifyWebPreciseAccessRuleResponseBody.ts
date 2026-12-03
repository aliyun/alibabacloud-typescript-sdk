// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyWebPreciseAccessRuleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique ID of the request. You can use this ID to locate and troubleshoot issues.
   * 
   * @example
   * F908E959-ADA8-4D7B-8A05-FF2F67F50964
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

