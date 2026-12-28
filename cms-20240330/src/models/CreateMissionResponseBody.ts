// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateMissionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The name of the successfully created long-term task, which is consistent with the name in the request body.
   * 
   * @example
   * daily-check
   */
  name?: string;
  /**
   * @remarks
   * The unique identifier of the API request, which can be used to locate the call.
   * 
   * @example
   * 6F93A7B2-51C8-4D6E-9F12-4A76CC92E30B
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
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

