// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateNacosSkillScopeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the request, used for troubleshooting.
   * 
   * @example
   * 01A21B08-663F-5E4E-9991-2F66F28D3703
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

