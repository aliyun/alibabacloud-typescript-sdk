// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTaskInstanceLogResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request. You can use the ID to locate logs and troubleshoot issues.
   * 
   * @example
   * 22C97E95-F023-56B5-8852-B1A77A17XXXX
   */
  requestId?: string;
  /**
   * @remarks
   * The runtime log of the task instance.
   * 
   * @example
   * This is running log
   */
  taskInstanceLog?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      taskInstanceLog: 'TaskInstanceLog',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      taskInstanceLog: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

