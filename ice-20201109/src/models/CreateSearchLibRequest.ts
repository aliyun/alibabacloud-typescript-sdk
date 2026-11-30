// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSearchLibRequest extends $dara.Model {
  /**
   * @remarks
   * The configuration of the search library. The value is a JSON string that contains the following field:
   * - faceGroupIds: the IDs of self-registered face libraries. The face libraries are created by calling CreateRecognitionLib. You can specify up to three self-registered face libraries. Separate multiple IDs with commas (,).
   * 
   * @example
   * {"faceGroupIds":"xxx1,xxx2,xx3"}
   */
  searchLibConfig?: string;
  /**
   * @remarks
   * The name of the search library. It must be a combination of digits and letters. For IP camera (IPC) scenarios, the prefix must be "IPCamera_". For other scenarios, you can customize the name.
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

