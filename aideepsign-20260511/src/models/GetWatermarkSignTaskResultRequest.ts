// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetWatermarkSignTaskResultRequest extends $dara.Model {
  /**
   * @remarks
   * The idempotency token.
   * 
   * @example
   * 123xxx321
   */
  clientToken?: string;
  /**
   * @remarks
   * The ID of the combined task returned by the CreateWatermarkSignTask operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 047b8305-9572-4eed-b7fb-8588b989b6e5
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

