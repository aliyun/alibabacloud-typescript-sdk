// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckUserTagsResponseBody extends $dara.Model {
  data?: boolean;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 93214CBA-D297-5420-A4C0-34895CD8B6E4
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: 'boolean',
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

