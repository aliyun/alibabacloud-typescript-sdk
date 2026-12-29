// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTranslatedFileUrlRequest extends $dara.Model {
  /**
   * @remarks
   * The API key that represents the identity of member accounts. You can obtain it from the Ruiyibao console.
   * 
   * @example
   * sk-1***s
   */
  APIKey?: string;
  /**
   * @remarks
   * The task ID.
   * - The TaskId is returned after the SubmitTranslationTask task is submitted.
   * 
   * This parameter is required.
   * 
   * @example
   * f9c35b0453b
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

