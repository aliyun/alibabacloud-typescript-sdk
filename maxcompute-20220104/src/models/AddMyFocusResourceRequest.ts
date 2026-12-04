// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddMyFocusResourceRequest extends $dara.Model {
  /**
   * @remarks
   * The optional extended information saved with the focus entry. The console saves the region where the resource is located as a JSON string.
   * 
   * @example
   * {"regionId":"cn-hangzhou"}
   */
  resExt?: string;
  /**
   * @remarks
   * The name of the resource to focus on. Use the project name for projects and the quota name for quotas.
   * 
   * @example
   * example_project
   */
  resName?: string;
  /**
   * @remarks
   * The type of the resource to focus on. Use PROJECT for projects.
   * 
   * @example
   * PROJECT
   */
  resType?: string;
  static names(): { [key: string]: string } {
    return {
      resExt: 'resExt',
      resName: 'resName',
      resType: 'resType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resExt: 'string',
      resName: 'string',
      resType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

