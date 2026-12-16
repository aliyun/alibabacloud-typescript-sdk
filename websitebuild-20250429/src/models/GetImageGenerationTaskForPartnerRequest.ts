// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetImageGenerationTaskForPartnerRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The task UUID returned by the submit operation. Only tasks created by the current trusted Alibaba Cloud account can be queried. Tasks from other accounts are treated as non-existent. The original site or metering parameters cannot be overridden.
   * 
   * This parameter is required.
   * 
   * @example
   * 95495b96-6b2c-4ab6-a0a9-0f318d8c7dd7
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

