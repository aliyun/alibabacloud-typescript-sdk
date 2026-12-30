// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSubtitleUploadCredentialRequest extends $dara.Model {
  /**
   * @remarks
   * The API key that serves as the identity of member accounts. You can obtain it from the Ruiyibao console.
   * 
   * @example
   * sk-2***s
   */
  APIKey?: string;
  /**
   * @remarks
   * The task ID.
   * - TaskId is returned after you submit a SubmitTranslationTask task.
   * 
   * This parameter is required.
   * 
   * @example
   * hNO356bunWkIigoz
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      APIKey: 'APIKey',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      APIKey: 'string',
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

