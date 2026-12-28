// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteMissionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request. You can use this ID to troubleshoot API call issues.
   * 
   * @example
   * 48B7D2CA-315F-4C2D-A786-9E3AB4CDE5F1
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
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

