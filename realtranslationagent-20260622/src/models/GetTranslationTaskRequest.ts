// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTranslationTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The API key that represents the identity of member accounts. You can obtain the API key from the Ruiyibao console.
   * 
   * @example
   * sk-0123456789ab****0123456789abcdef
   */
  APIKey?: string;
  /**
   * @remarks
   * The ID of the translation task. This ID is returned by the UploadTranslationFile operation.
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

