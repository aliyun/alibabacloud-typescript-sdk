// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlterSearchLibRequest extends $dara.Model {
  /**
   * @remarks
   * The search library configuration in JSON string format. The configuration includes the following fields:
   * - faceGroupIds: the IDs of the self-registered face libraries created by calling CreateRecognitionLib. You can specify up to three self-registered face libraries, separated by commas (,).
   * 
   * @example
   * {"faceGroupIds":"xxx1,xxx2,xx3"}
   */
  searchLibConfig?: string;
  /**
   * @remarks
   * The search library.
   * 
   * This parameter is required.
   * 
   * @example
   * test1
   */
  searchLibName?: string;
  static names(): { [key: string]: string } {
    return {
      searchLibConfig: 'SearchLibConfig',
      searchLibName: 'SearchLibName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      searchLibConfig: 'string',
      searchLibName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

